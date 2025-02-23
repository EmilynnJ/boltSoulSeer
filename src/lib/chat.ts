import { supabase } from './supabase';
import { socket } from './socket';

const RATE_PER_MESSAGE = 0.99; // $0.99 per message

export const sendMessage = async (
  userId: string,
  readerId: string,
  content: string
) => {
  try {
    // Check balance
    const { data: balance } = await supabase
      .from('user_balances')
      .select('balance')
      .eq('user_id', userId)
      .single();

    if (!balance || balance.balance < RATE_PER_MESSAGE) {
      throw new Error(`Insufficient balance. Minimum $${RATE_PER_MESSAGE} required.`);
    }

    // Deduct balance
    await supabase.rpc('deduct_balance', {
      user_id: userId,
      amount: RATE_PER_MESSAGE
    });

    // Save message
    const { data: message, error } = await supabase
      .from('chat_messages')
      .insert({
        sender_id: userId,
        receiver_id: readerId,
        content,
        cost: RATE_PER_MESSAGE
      })
      .select()
      .single();

    if (error) throw error;

    // Emit message via socket
    socket.emit('private-message', {
      to: readerId,
      message: message
    });

    return message;
  } catch (error) {
    console.error('Error sending message:', error);
    throw error;
  }
};

export const getMessages = async (userId: string, readerId: string) => {
  try {
    const { data, error } = await supabase
      .from('chat_messages')
      .select('*')
      .or(`sender_id.eq.${userId},receiver_id.eq.${userId}`)
      .or(`sender_id.eq.${readerId},receiver_id.eq.${readerId}`)
      .order('created_at', { ascending: true });

    if (error) throw error;
    return data;
  } catch (error) {
    console.error('Error fetching messages:', error);
    throw error;
  }
};