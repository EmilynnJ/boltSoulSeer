import React from 'react';
import { Play, Users, Gift, Crown } from 'lucide-react';

interface Stream {
  id: number;
  reader: string;
  title: string;
  viewers: number;
  image: string;
  featured: boolean;
  gifts: number;
}

const streams: Stream[] = [
  {
    id: 1,
    reader: "Mystic Luna",
    title: "Love & Relationship Readings 💕",
    viewers: 234,
    image: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=800&h=450",
    featured: true,
    gifts: 1250
  },
  {
    id: 2,
    reader: "Celestial Sarah",
    title: "Career Path Guidance 🌟",
    viewers: 156,
    image: "https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?auto=format&fit=crop&w=800&h=450",
    featured: false,
    gifts: 850
  },
  {
    id: 3,
    reader: "Aura Alice",
    title: "Spiritual Healing Session 🔮",
    viewers: 189,
    image: "https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=800&h=450",
    featured: false,
    gifts: 975
  }
];

const StreamCard = ({ stream }: { stream: Stream }) => {
  return (
    <div className="relative group">
      <div className="relative overflow-hidden rounded-lg">
        <img 
          src={stream.image} 
          alt={stream.title}
          className="w-full h-48 object-cover transform group-hover:scale-105 transition-transform duration-300"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent" />
        
        {stream.featured && (
          <div className="absolute top-2 left-2 flex items-center gap-1 bg-pink-600 px-2 py-1 rounded-full">
            <Crown size={14} className="text-yellow-400" />
            <span className="text-sm">Featured</span>
          </div>
        )}
        
        <div className="absolute top-2 right-2 flex items-center gap-2">
          <div className="flex items-center gap-1 bg-black/60 px-2 py-1 rounded-full">
            <Users size={14} />
            <span className="text-sm">{stream.viewers}</span>
          </div>
          <div className="flex items-center gap-1 bg-black/60 px-2 py-1 rounded-full">
            <Gift size={14} className="text-pink-500" />
            <span className="text-sm">{stream.gifts}</span>
          </div>
        </div>

        <button className="absolute inset-0 m-auto w-12 h-12 bg-pink-600 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
          <Play size={24} className="ml-1" />
        </button>
      </div>

      <div className="p-4">
        <h3 className="text-xl mb-1">{stream.reader}</h3>
        <p className="text-white/80">{stream.title}</p>
      </div>
    </div>
  );
};

const LiveStreams = () => {
  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-5xl text-center mb-12">Live Streams</h1>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {streams.map(stream => (
          <StreamCard key={stream.id} stream={stream} />
        ))}
      </div>

      <div className="mt-12 bg-black/60 backdrop-blur-sm rounded-lg p-8">
        <h2 className="text-3xl mb-6">Upcoming Streams</h2>
        <div className="space-y-4">
          {[1, 2, 3].map(i => (
            <div key={i} className="flex items-center gap-4 p-4 bg-black/40 rounded-lg">
              <div className="w-24 h-24 rounded-lg overflow-hidden">
                <img
                  src={`https://images.unsplash.com/photo-${i === 1 ? '1544005313-94ddf0286df2' : i === 2 ? '1531746020798-e6953c6e8e04' : '1517841905240-472988babdf9'}?auto=format&fit=crop&w=150&h=150`}
                  alt={`Upcoming Stream ${i}`}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="flex-1">
                <h3 className="text-xl mb-1">Mystic Reader {i}</h3>
                <p className="text-white/60 text-sm mb-2">Starting in {i * 2} hours</p>
                <p className="text-white/80">
                  {i === 1 ? 'Twin Flame Connections' : i === 2 ? 'Money & Abundance' : 'Past Life Reading'}
                </p>
              </div>
              <button className="btn-primary">Remind Me</button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default LiveStreams;