import { connect, ConnectOptions, Room } from 'twilio-video';
import { supabase } from './supabase';

let billingInterval: NodeJS.Timer | null = null;
const RATE_PER_MINUTE = 3.99; // $3.99 per minute

export const connectToRoom = async (
  token: string,
  roomName: string,
  userId: string,
  options: Partial<ConnectOptions> = {}
): Promise<Room> => {
  try {
    // Check initial balance
    const { data: balance } = await supabase
      .from('user_balances')
      .select('balance')
      .eq('user_id', userId)
      .single();

    if (!balance || balance.balance < RATE_PER_MINUTE) {
      throw new Error(`Insufficient balance. Minimum $${RATE_PER_MINUTE} required.`);
    }

    const room = await connect(token, {
      name: roomName,
      audio: true,
      video: true,
      ...options,
    });

    // Start billing timer
    startBilling(userId, room);

    // Set up event handlers
    room.on('disconnected', () => stopBilling());
    room.on('participantDisconnected', () => stopBilling());

    return room;
  } catch (error) {
    console.error('Error connecting to Twilio room:', error);
    throw error;
  }
};

const startBilling = (userId: string, room: Room) => {
  if (billingInterval) {
    clearInterval(billingInterval);
  }

  // Check and deduct balance every minute
  billingInterval = setInterval(async () => {
    try {
      // Check current balance
      const { data: balance } = await supabase
        .from('user_balances')
        .select('balance')
        .eq('user_id', userId)
        .single();

      if (!balance || balance.balance < RATE_PER_MINUTE) {
        // Insufficient funds - end the call
        room.disconnect();
        stopBilling();
        return;
      }

      // Deduct balance
      await supabase.rpc('deduct_balance', {
        user_id: userId,
        amount: RATE_PER_MINUTE
      });

    } catch (error) {
      console.error('Billing error:', error);
      room.disconnect();
      stopBilling();
    }
  }, 60000); // Run every minute
};

const stopBilling = () => {
  if (billingInterval) {
    clearInterval(billingInterval);
    billingInterval = null;
  }
};

export const disconnectFromRoom = (room: Room) => {
  stopBilling();
  room.disconnect();
};