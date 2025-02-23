import React, { useState } from 'react';
import { Calendar, Clock, DollarSign, Users, TrendingUp, MessageSquare, Star, Settings, Heart } from 'lucide-react';

interface Session {
  id: number;
  client: string;
  type: 'chat' | 'call' | 'video';
  duration: number;
  amount: number;
  date: string;
  rating?: number;
}

const ReaderDashboard = () => {
  const sessions: Session[] = [
    {
      id: 1,
      client: "Sarah M.",
      type: "chat",
      duration: 15,
      amount: 59.85,
      date: "2024-03-15",
      rating: 5
    },
    {
      id: 2,
      client: "John D.",
      type: "video",
      duration: 30,
      amount: 119.70,
      date: "2024-03-14",
      rating: 4.5
    }
  ];

  return (
    <div className="space-y-8">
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
            <h3 className="text-xl">Total Minutes</h3>
            <Clock className="text-pink-500" size={24} />
          </div>
          <p className="text-3xl font-bold">45</p>
        </div>
        <div className="bg-black/60 backdrop-blur-sm p-6 rounded-lg">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-xl">Clients Today</h3>
            <Users className="text-pink-500" size={24} />
          </div>
          <p className="text-3xl font-bold">2</p>
        </div>
        <div className="bg-black/60 backdrop-blur-sm p-6 rounded-lg">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-xl">Rating</h3>
            <Star className="text-pink-500" size={24} />
          </div>
          <p className="text-3xl font-bold">4.8</p>
        </div>
      </div>

      <div className="bg-black/60 backdrop-blur-sm p-6 rounded-lg">
        <h3 className="text-2xl mb-6">Recent Sessions</h3>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="text-left border-b border-white/10">
                <th className="pb-4">Client</th>
                <th className="pb-4">Type</th>
                <th className="pb-4">Duration</th>
                <th className="pb-4">Amount</th>
                <th className="pb-4">Rating</th>
              </tr>
            </thead>
            <tbody>
              {sessions.map(session => (
                <tr key={session.id} className="border-b border-white/5">
                  <td className="py-4">{session.client}</td>
                  <td className="py-4 capitalize">{session.type}</td>
                  <td className="py-4">{session.duration} mins</td>
                  <td className="py-4">${session.amount}</td>
                  <td className="py-4 flex items-center">
                    <Star className="text-yellow-500 mr-1" size={16} />
                    {session.rating}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

const ClientDashboard = () => {
  const sessions: Session[] = [
    {
      id: 1,
      client: "Mystic Luna",
      type: "chat",
      duration: 15,
      amount: 59.85,
      date: "2024-03-15"
    },
    {
      id: 2,
      client: "Celestial Sarah",
      type: "video",
      duration: 30,
      amount: 119.70,
      date: "2024-03-14"
    }
  ];

  return (
    <div className="space-y-8">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-black/60 backdrop-blur-sm p-6 rounded-lg">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-xl">Balance</h3>
            <DollarSign className="text-pink-500" size={24} />
          </div>
          <p className="text-3xl font-bold">$150.00</p>
        </div>
        <div className="bg-black/60 backdrop-blur-sm p-6 rounded-lg">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-xl">Total Readings</h3>
            <MessageSquare className="text-pink-500" size={24} />
          </div>
          <p className="text-3xl font-bold">8</p>
        </div>
        <div className="bg-black/60 backdrop-blur-sm p-6 rounded-lg">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-xl">Favorite Readers</h3>
            <Heart className="text-pink-500" size={24} />
          </div>
          <p className="text-3xl font-bold">3</p>
        </div>
      </div>

      <div className="bg-black/60 backdrop-blur-sm p-6 rounded-lg">
        <h3 className="text-2xl mb-6">Recent Readings</h3>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="text-left border-b border-white/10">
                <th className="pb-4">Reader</th>
                <th className="pb-4">Type</th>
                <th className="pb-4">Duration</th>
                <th className="pb-4">Amount</th>
                <th className="pb-4">Date</th>
              </tr>
            </thead>
            <tbody>
              {sessions.map(session => (
                <tr key={session.id} className="border-b border-white/5">
                  <td className="py-4">{session.client}</td>
                  <td className="py-4 capitalize">{session.type}</td>
                  <td className="py-4">{session.duration} mins</td>
                  <td className="py-4">${session.amount}</td>
                  <td className="py-4">{session.date}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

const AdminDashboard = () => {
  return (
    <div className="space-y-8">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="bg-black/60 backdrop-blur-sm p-6 rounded-lg">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-xl">Total Revenue</h3>
            <DollarSign className="text-pink-500" size={24} />
          </div>
          <p className="text-3xl font-bold">$15,789.55</p>
        </div>
        <div className="bg-black/60 backdrop-blur-sm p-6 rounded-lg">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-xl">Active Users</h3>
            <Users className="text-pink-500" size={24} />
          </div>
          <p className="text-3xl font-bold">1,234</p>
        </div>
        <div className="bg-black/60 backdrop-blur-sm p-6 rounded-lg">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-xl">Total Sessions</h3>
            <MessageSquare className="text-pink-500" size={24} />
          </div>
          <p className="text-3xl font-bold">3,456</p>
        </div>
        <div className="bg-black/60 backdrop-blur-sm p-6 rounded-lg">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-xl">Growth</h3>
            <TrendingUp className="text-pink-500" size={24} />
          </div>
          <p className="text-3xl font-bold">+24%</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="bg-black/60 backdrop-blur-sm p-6 rounded-lg">
          <h3 className="text-2xl mb-6">Top Readers</h3>
          <div className="space-y-4">
            {[1, 2, 3].map(i => (
              <div key={i} className="flex items-center justify-between p-4 bg-black/40 rounded-lg">
                <div className="flex items-center gap-4">
                  <img
                    src={`https://images.unsplash.com/photo-${i === 1 ? '1544005313-94ddf0286df2' : i === 2 ? '1531746020798-e6953c6e8e04' : '1517841905240-472988babdf9'}?auto=format&fit=crop&w=100&h=100`}
                    alt={`Top Reader ${i}`}
                    className="w-12 h-12 rounded-full object-cover"
                  />
                  <div>
                    <p className="font-semibold">Mystic Reader {i}</p>
                    <p className="text-sm text-white/60">4.{9-i} Rating</p>
                  </div>
                </div>
                <p className="text-pink-500">${(1000 - i * 100).toLocaleString()}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-black/60 backdrop-blur-sm p-6 rounded-lg">
          <h3 className="text-2xl mb-6">Recent Reports</h3>
          <div className="space-y-4">
            {[1, 2, 3].map(i => (
              <div key={i} className="p-4 bg-black/40 rounded-lg">
                <div className="flex justify-between items-start mb-2">
                  <p className="font-semibold">Report #{i}</p>
                  <span className={`px-2 py-1 rounded text-sm ${
                    i === 1 ? 'bg-yellow-500/20 text-yellow-500' :
                    i === 2 ? 'bg-red-500/20 text-red-500' :
                    'bg-green-500/20 text-green-500'
                  }`}>
                    {i === 1 ? 'Pending' : i === 2 ? 'Urgent' : 'Resolved'}
                  </span>
                </div>
                <p className="text-sm text-white/60">
                  {i === 1 ? 'Payment dispute' : i === 2 ? 'Inappropriate behavior' : 'Technical issue'}
                </p>
                <p className="text-xs text-white/40 mt-2">2024-03-{15-i}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

const Dashboard = () => {
  const [userType, setUserType] = useState<'reader' | 'client' | 'admin'>('client');

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-5xl">Dashboard</h1>
        <div className="flex items-center gap-4">
          <select
            value={userType}
            onChange={(e) => setUserType(e.target.value as 'reader' | 'client' | 'admin')}
            className="bg-black/40 border border-pink-500/30 rounded-lg px-4 py-2 text-white focus:outline-none focus:border-pink-500"
          >
            <option value="client">Client View</option>
            <option value="reader">Reader View</option>
            <option value="admin">Admin View</option>
          </select>
          <button className="p-2 hover:bg-black/40 rounded-lg">
            <Settings size={24} />
          </button>
        </div>
      </div>

      {userType === 'reader' && <ReaderDashboard />}
      {userType === 'client' && <ClientDashboard />}
      {userType === 'admin' && <AdminDashboard />}
    </div>
  );
};

export default Dashboard;