import React, { useEffect, useRef } from 'react';
import { useCommunicationStore } from '../../store/communicationStore';
import { Users, Gift, MessageSquare, Heart } from 'lucide-react';

interface LiveStreamProps {
  channelName: string;
  hostId: string;
}

const LiveStream: React.FC<LiveStreamProps> = ({ channelName, hostId }) => {
  const videoRef = useRef<HTMLDivElement>(null);
  const {
    connectToAgora,
    disconnectFromAgora,
    error,
    isConnecting
  } = useCommunicationStore();

  useEffect(() => {
    connectToAgora(channelName, hostId);
    return () => {
      disconnectFromAgora();
    };
  }, [channelName, hostId]);

  if (error) {
    return (
      <div className="text-center p-8">
        <p className="text-red-500">{error}</p>
      </div>
    );
  }

  if (isConnecting) {
    return (
      <div className="text-center p-8">
        <div className="animate-spin rounded-full h-16 w-16 border-t-2 border-b-2 border-pink-500 mx-auto"></div>
        <p className="mt-4">Connecting to stream...</p>
      </div>
    );
  }

  return (
    <div className="bg-black/60 backdrop-blur-sm rounded-lg overflow-hidden">
      <div ref={videoRef} className="aspect-video bg-black">
        {/* Stream will be attached here */}
      </div>
      
      <div className="p-6">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-4">
            <Users size={20} />
            <span>1.2k watching</span>
          </div>
          <button className="flex items-center gap-2 bg-pink-600 px-4 py-2 rounded-lg hover:bg-pink-700">
            <Heart size={20} />
            <span>Follow</span>
          </button>
        </div>

        <div className="flex gap-4 mb-6">
          <button className="flex-1 flex items-center justify-center gap-2 bg-black/40 p-3 rounded-lg hover:bg-pink-600/20">
            <Gift size={20} className="text-pink-500" />
            <span>Send Gift</span>
          </button>
          <button className="flex-1 flex items-center justify-center gap-2 bg-black/40 p-3 rounded-lg hover:bg-pink-600/20">
            <MessageSquare size={20} className="text-pink-500" />
            <span>Chat</span>
          </button>
        </div>

        <div className="bg-black/40 rounded-lg p-4 h-64 overflow-y-auto">
          {/* Chat messages will go here */}
          <div className="space-y-4">
            {[1, 2, 3].map((i) => (
              <div key={i} className="flex items-start gap-2">
                <img
                  src={`https://i.pravatar.cc/32?img=${i}`}
                  alt="User avatar"
                  className="w-8 h-8 rounded-full"
                />
                <div>
                  <span className="font-semibold text-pink-500">User {i}</span>
                  <p className="text-white/80">Amazing reading! Thank you! ✨</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};