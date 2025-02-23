import { Room } from 'twilio-video';
import { IAgoraRTCClient, ICameraVideoTrack, IMicrophoneAudioTrack } from 'agora-rtc-sdk-ng';

export interface ReadingSession {
  id: string;
  clientId: string;
  readerId: string;
  type: 'chat' | 'voice' | 'video';
  status: 'pending' | 'active' | 'completed' | 'cancelled';
  startTime?: Date;
  endTime?: Date;
  duration: number;
  cost: number;
  roomName?: string;
}

export interface UserBalance {
  userId: string;
  balance: number;
  lastUpdated: Date;
}

export interface CommunicationState {
  twilioRoom: Room | null;
  agoraClient: IAgoraRTCClient | null;
  localTracks: {
    audio: IMicrophoneAudioTrack | null;
    video: ICameraVideoTrack | null;
  };
  activeSession: ReadingSession | null;
  isConnecting: boolean;
  error: string | null;
}