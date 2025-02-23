import AgoraRTC, {
  IAgoraRTCClient,
  ICameraVideoTrack,
  IMicrophoneAudioTrack,
} from 'agora-rtc-sdk-ng';

if (!import.meta.env.VITE_AGORA_APP_ID) {
  throw new Error('Missing environment variable: VITE_AGORA_APP_ID');
}

const appId = import.meta.env.VITE_AGORA_APP_ID;

export const createAgoraClient = () => {
  const client = AgoraRTC.createClient({
    mode: 'rtc',
    codec: 'vp8',
  });

  return client;
};

export const createLocalTracks = async (): Promise<[IMicrophoneAudioTrack, ICameraVideoTrack]> => {
  try {
    const [audioTrack, videoTrack] = await AgoraRTC.createMicrophoneAndCameraTracks();
    return [audioTrack, videoTrack];
  } catch (error) {
    console.error('Error creating local tracks:', error);
    throw error;
  }
};

export const joinChannel = async (
  client: IAgoraRTCClient,
  channelName: string,
  uid: string | number,
  token?: string
) => {
  try {
    await client.join(appId, channelName, token || null, uid);
  } catch (error) {
    console.error('Error joining channel:', error);
    throw error;
  }
};

export const leaveChannel = async (client: IAgoraRTCClient) => {
  try {
    await client.leave();
  } catch (error) {
    console.error('Error leaving channel:', error);
    throw error;
  }
};