import { create } from 'zustand';
import { CommunicationState, ReadingSession } from '../types/communication';
import { connectToRoom, disconnectFromRoom } from '../lib/twilio';
import { createAgoraClient, createLocalTracks, joinChannel, leaveChannel } from '../lib/agora';
import { supabase } from '../lib/supabase';

interface CommunicationStore extends CommunicationState {
  startReading: (readerId: string, type: 'chat' | 'voice' | 'video') => Promise<void>;
  endReading: () => Promise<void>;
  connectToTwilio: (token: string, roomName: string) => Promise<void>;
  disconnectFromTwilio: () => void;
  connectToAgora: (channelName: string, uid: string) => Promise<void>;
  disconnectFromAgora: () => Promise<void>;
}

export const useCommunicationStore = create<CommunicationStore>((set, get) => ({
  twilioRoom: null,
  agoraClient: null,
  localTracks: { audio: null, video: null },
  activeSession: null,
  isConnecting: false,
  error: null,

  startReading: async (readerId: string, type) => {
    try {
      // Check user balance
      const { data: balance } = await supabase
        .from('user_balances')
        .select('balance')
        .eq('user_id', supabase.auth.user()?.id)
        .single();

      if (!balance || balance.balance < 5) {
        throw new Error('Insufficient balance. Minimum $5 required to start a reading.');
      }

      const session: ReadingSession = {
        id: crypto.randomUUID(),
        clientId: supabase.auth.user()?.id!,
        readerId,
        type,
        status: 'pending',
        startTime: new Date(),
        duration: 0,
        cost: 0,
        roomName: `reading_${crypto.randomUUID()}`
      };

      const { error } = await supabase
        .from('reading_sessions')
        .insert([session]);

      if (error) throw error;

      set({ activeSession: session });
    } catch (error) {
      set({ error: error.message });
    }
  },

  endReading: async () => {
    const { activeSession, twilioRoom, agoraClient } = get();
    if (!activeSession) return;

    try {
      const endTime = new Date();
      const duration = (endTime.getTime() - activeSession.startTime!.getTime()) / 1000 / 60; // in minutes
      const cost = duration * 3.99; // $3.99 per minute

      const { error } = await supabase
        .from('reading_sessions')
        .update({
          status: 'completed',
          endTime,
          duration,
          cost
        })
        .eq('id', activeSession.id);

      if (error) throw error;

      // Update user balance
      await supabase.rpc('deduct_balance', {
        user_id: activeSession.clientId,
        amount: cost
      });

      // Disconnect from communication services
      if (twilioRoom) get().disconnectFromTwilio();
      if (agoraClient) get().disconnectFromAgora();

      set({ activeSession: null });
    } catch (error) {
      set({ error: error.message });
    }
  },

  connectToTwilio: async (token, roomName) => {
    try {
      set({ isConnecting: true });
      const room = await connectToRoom(token, roomName);
      set({ twilioRoom: room, isConnecting: false });
    } catch (error) {
      set({ error: error.message, isConnecting: false });
    }
  },

  disconnectFromTwilio: () => {
    const { twilioRoom } = get();
    if (twilioRoom) {
      disconnectFromRoom(twilioRoom);
      set({ twilioRoom: null });
    }
  },

  connectToAgora: async (channelName, uid) => {
    try {
      set({ isConnecting: true });
      const client = createAgoraClient();
      const [audioTrack, videoTrack] = await createLocalTracks();
      await joinChannel(client, channelName, uid);
      
      set({
        agoraClient: client,
        localTracks: { audio: audioTrack, video: videoTrack },
        isConnecting: false
      });
    } catch (error) {
      set({ error: error.message, isConnecting: false });
    }
  },

  disconnectFromAgora: async () => {
    const { agoraClient, localTracks } = get();
    if (agoraClient) {
      localTracks.audio?.close();
      localTracks.video?.close();
      await leaveChannel(agoraClient);
      set({
        agoraClient: null,
        localTracks: { audio: null, video: null }
      });
    }
  }
}));