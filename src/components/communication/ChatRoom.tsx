import React, { useState, useEffect, useRef } from 'react';
import { useParams } from 'react-router-dom';
import { useAuthStore } from '../../store/authStore';
import { Send, DollarSign, Clock } from 'lucide-react';
import { sendMessage, getMessages } from '../../lib/chat';
import { socket } from '../../lib/socket';

interface Message {
  id: string;
  sender_id: string;
  receiver_id: string;
  content: string;
  created_at: string;
  cost: number;
}

const RATE_PER_MESSAGE = 0.99;

const ChatRoom: React.FC = () => {
  const { readerId } = useParams<{ readerId: string }>();
  const { user } = useAuthStore();
  const [messages, setMessages] = useState<Message[]>([]);
  const [newMessage, setNewMessage] = useState('');
  const [totalCost, setTotalCost] = useState(0);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!user || !readerId) return;

    // Load existing messages
    getMessages(user.id, readerId)
      .then(setMessages)
      .catch(err => setError(err.message));

    // Listen for new messages
    socket.on('private-message', ({ from, message }) => {
      if (from === readerId) {
        setMessages(prev => [...prev, message]);
      }
    });

    return () => {
      socket.off('private-message');
    };
  }, [user, readerId]);

  useEffect(() => {
    // Calculate total cost
    const cost = messages.reduce((total, msg) => 
      msg.sender_id === user?.id ? total + msg.cost : total, 0
    );
    setTotalCost(cost);

    // Scroll to bottom
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, user]);

  const handleSend = async () => {
    if (!user || !readerId || !newMessage.trim()) return;

    try {
      const message = await sendMessage(user.id, readerId, newMessage.trim());
      setMessages(prev => [...prev, message]);
      setNewMessage('');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to send message');
    }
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

  return (
    <div className="min-h-screen bg-black/60 backdrop-blur-sm p-8">
      <div className="max-w-4xl mx-auto">
        <div className="flex justify-between items-center mb-8">
          <div className="flex items-center gap-4">
            <Clock className="text-pink-500" size={24} />
            <span className="text-2xl">Chat Session</span>
          </div>
          <div className="flex items-center gap-2 bg-black/40 px-4 py-2 rounded-lg">
            <DollarSign size={20} className="text-pink-500" />
            <span>${totalCost.toFixed(2)}</span>
          </div>
        </div>

        <div className="bg-black/40 rounded-lg p-6 mb-6 h-[60vh] overflow-y-auto">
          <div className="space-y-4">
            {messages.map((message) => (
              <div
                key={message.id}
                className={`flex ${message.sender_id === user?.id ? 'justify-end' : 'justify-start'}`}
              >
                <div
                  className={`max-w-[70%] p-4 rounded-lg ${
                    message.sender_id === user?.id
                      ? 'bg-pink-600/20'
                      : 'bg-black/40'
                  }`}
                >
                  <p className="mb-2">{message.content}</p>
                  <p className="text-xs text-white/60">
                    {new Date(message.created_at).toLocaleTimeString()}
                  </p>
                </div>
              </div>
            ))}
            <div ref={messagesEndRef} />
          </div>
        </div>

        <div className="flex gap-4">
          <div className="flex-1 relative">
            <input
              type="text"
              value={newMessage}
              onChange={(e) => setNewMessage(e.target.value)}
              placeholder={`Type a message ($${RATE_PER_MESSAGE} per message)...`}
              className="w-full p-4 pr-24 rounded-lg bg-black/40 border border-pink-500/30 text-white placeholder-white/50 focus:outline-none focus:border-pink-500"
              onKeyPress={(e) => e.key === 'Enter' && handleSend()}
            />
            <div className="absolute right-4 top-1/2 transform -translate-y-1/2 text-white/60">
              ${RATE_PER_MESSAGE}
            </div>
          </div>
          <button
            onClick={handleSend}
            disabled={!newMessage.trim()}
            className="btn-primary p-4 aspect-square"
          >
            <Send size={24} />
          </button>
        </div>
      </div>
    </div>
  );
};