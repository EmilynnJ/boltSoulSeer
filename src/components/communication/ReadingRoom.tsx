import React, { useEffect, useRef, useState } from 'react';
import { useParams } from 'react-router-dom';
import { useCommunicationStore } from '../../store/communicationStore';
import { Timer, Video, Mic, MicOff, VideoOff, PhoneOff, DollarSign } from 'lucide-react';
import { useAuthStore } from '../../store/authStore';

interface ReadingRoomProps {
  type: 'voice' | 'video';
}

const ReadingRoom: React.FC<ReadingRoomProps> = ({ type }) => {
  const { readerId } = useParams<{ readerId: string }>();
  const { user } = useAuthStore();
  const localVideoRef = useRef<HTMLDivElement>(null);
  const remoteVideoRef = useRef<HTMLDivElement>(null);
  const [duration, setDuration] = useState(0);
  const [cost, setCost] = useState(0);
  const RATE_PER_MINUTE = 3.99;

  const {
    activeSession,
    startReading,
    endReading,
    connectToTwilio,
    error,
    isConnecting
  } = useCommunicationStore();

  useEffect(() => {
    if (readerId && !activeSession && user) {
      startReading(readerId, type);
    }
  }, [readerId, type, user]);

  useEffect(() => {
    let timer: NodeJS.Timer;
    if (activeSession?.status === 'active') {
      timer = setInterval(() => {
        setDuration(prev => {
          const newDuration = prev + 1;
          setCost(Number(((newDuration / 60) * RATE_PER_MINUTE).toFixed(2)));
          return newDuration;
        });
      }, 1000);
    }
    return () => clearInterval(timer);
  }, [activeSession?.status]);

  useEffect(() => {
    if (activeSession?.roomName && user) {
      fetch('/api/twilio-token', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          identity: user.id,
          roomName: activeSession.roomName
        })
      })
        .then(res => res.json())
        .then(({ token }) => connectToTwilio(token, activeSession.roomName!, user.id))
        .catch(console.error);
    }
  }, [activeSession?.roomName, user]);

  const formatDuration = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  if (error) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-black/60 backdrop-blur-sm">
        <div className="text-center p-8 rounded-lg bg-red-500/20 border border-red-500">
          <p className="text-xl text-red-500">{error}</p>
          <button
            onClick={() => window.history.back()}
            className="mt-4 px-6 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600"
          >
            Go Back
          </button>
        </div>
      </div>
    );
  }

  if (isConnecting) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-black/60 backdrop-blur-sm">
        <div className="text-center">
          <div className="animate-spin rounded-full h-16 w-16 border-t-2 border-b-2 border-pink-500 mx-auto"></div>
          <p className="mt-4 text-xl">Connecting to your reading...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-black/60 backdrop-blur-sm p-8">
      <div className="max-w-6xl mx-auto">
        <div className="flex justify-between items-center mb-8">
          <div className="flex items-center gap-4">
            <Timer className="text-pink-500" size={24} />
            <span className="text-2xl">{formatDuration(duration)}</span>
          </div>
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2 bg-black/40 px-4 py-2 rounded-lg">
              <DollarSign size={20} className="text-pink-500" />
              <span>${cost.toFixed(2)}</span>
            </div>
            <button className="p-4 rounded-full bg-black/40 hover:bg-pink-600/20">
              <Mic size={24} />
            </button>
            {type === 'video' && (
              <button className="p-4 rounded-full bg-black/40 hover:bg-pink-600/20">
                <Video size={24} />
              </button>
            )}
            <button
              onClick={endReading}
              className="p-4 rounded-full bg-red-500 hover:bg-red-600"
            >
              <PhoneOff size={24} />
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div ref={localVideoRef} className="aspect-video bg-black/40 rounded-lg overflow-hidden">
            {/* Local video will be attached here */}
          </div>
          <div ref={remoteVideoRef} className="aspect-video bg-black/40 rounded-lg overflow-hidden">
            {/* Remote video will be attached here */}
          </div>
        </div>
      </div>
    </div>
  );
};