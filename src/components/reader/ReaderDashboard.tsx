import React, { useState, useEffect } from 'react';
import { supabase } from '../../lib/supabase';
import { useCommunicationStore } from '../../store/communicationStore';
import { Calendar, Clock, DollarSign, Users, MessageSquare, Video, Phone } from 'lucide-react';

interface UpcomingReading {
  id: string;
  clientName: string;
  type: 'chat' | 'voice' | 'video';
  scheduledTime: string;
  duration: number;
}

const ReaderDashboard = () => {
  const [upcomingReadings, setUpcomingReadings] = useState<UpcomingReading[]>([]);
  const [isAvailable, setIsAvailable] = useState(false);
  const { connectToTwilio, connectToAgora } = useCommunicationStore();

  useEffect(() => {
    loadUpcomingReadings();
  }, []);

  const loadUpcomingReadings = async () => {
    const { data, error } = await supabase
      .from('reading_sessions')
      .select(`
        id,
        client:client_id(email),
        type,
        start_time,
        duration
      `)
      .eq('reader_id', supabase.auth.user()?.id)
      .eq('status', 'pending')
      .order('start_time', { ascending: true });

    if (error) {
      console.error('Error loading readings:', error);
      return;
    }

    setUpcomingReadings(data.map(reading => ({
      id: reading.id,
      clientName: reading.client.email.split('@')[0],
      type: reading.type,
      scheduledTime: new Date(reading.start_time).toLocaleString(),
      duration: reading.duration
    })));
  };

  const toggleAvailability = async () => {
    const newStatus = !isAvailable;
    const { error } = await supabase
      .from('user_profiles')
      .update({ status: newStatus ? 'online' : 'offline' })
      .eq('id', supabase.auth.user()?.id);

    if (error) {
      console.error('Error updating status:', error);
      return;
    }

    setIsAvailable(newStatus);
  };

  const startReading = async (reading: UpcomingReading) => {
    try {
      // Update reading status
      const { error } = await supabase
        .from('reading_sessions')
        .update({ status: 'active', start_time: new Date().toISOString() })
        .eq('id', reading.id);

      if (error) throw error;

      // Initialize communication based on reading type
      if (reading.type === 'chat') {
        // Handle chat initialization
      } else if (reading.type === 'voice' || reading.type === 'video') {
        const response = await fetch('/api/twilio-token', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            identity: supabase.auth.user()?.id,
            roomName: reading.id
          })
        });
        const { token } = await response.json();
        await connectToTwilio(token, reading.id);
      }
    } catch (error) {
      console.error('Error starting reading:', error);
    }
  };

  return (
    <div className="space-y-8">
      <div className="flex justify-between items-center">
        <h2 className="text-3xl">Reader Dashboard</h2>
        <button
          onClick={toggleAvailability}
          className={`px-6 py-2 rounded-lg ${
            isAvailable
              ? 'bg-green-500 hover:bg-green-600'
              : 'bg-gray-500 hover:bg-gray-600'
          }`}
        >
          {isAvailable ? 'Available' : 'Unavailable'}
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="bg-black/60 backdrop-blur-sm p-6 rounded-lg">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-xl">Today's Earnings</h3>
            <DollarSign className="text-pink-500" size={24} />
          </div>
          <p className="text-3xl font-bold">$179.55</p>
        </div>

        <div className="bg-black/60 backdrop-blur-sm p-6 rounded-lg">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-xl">Reading Minutes</h3>
            <Clock className="text-pink-500" size={24} />
          </div>
          <p className="text-3xl font-bold">45</p>
        </div>

        <div className="bg-black/60 backdrop-blur-sm p-6 rounded-lg">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-xl">Clients Today</h3>
            <Users className="text-pink-500" size={24} />
          </div>
          <p className="text-3xl font-bold">3</p>
        </div>

        <div className="bg-black/60 backdrop-blur-sm p-6 rounded-lg">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-xl">Upcoming</h3>
            <Calendar className="text-pink-500" size={24} />
          </div>
          <p className="text-3xl font-bold">{upcomingReadings.length}</p>
        </div>
      </div>

      <div className="bg-black/60 backdrop-blur-sm rounded-lg p-6">
        <h3 className="text-2xl mb-6">Upcoming Readings</h3>
        <div className="space-y-4">
          {upcomingReadings.map(reading => (
            <div key={reading.id} className="flex items-center justify-between p-4 bg-black/40 rounded-lg">
              <div>
                <p className="font-semibold mb-1">{reading.clientName}</p>
                <p className="text-white/60 text-sm">{reading.scheduledTime}</p>
              </div>
              <div className="flex items-center gap-4">
                {reading.type === 'chat' && <MessageSquare size={20} />}
                {reading.type === 'voice' && <Phone size={20} />}
                {reading.type === 'video' && <Video size={20} />}
                <button
                  onClick={() => startReading(reading)}
                  className="btn-primary"
                >
                  Start Reading
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ReaderDashboard;