import React, { useState } from 'react';
import { MessageSquare, Phone, Video as VideoIcon, Clock, Star, Heart } from 'lucide-react';

interface Reader {
  id: number;
  name: string;
  specialty: string;
  rating: number;
  price: number;
  image: string;
  status: 'online' | 'offline';
  experience: string;
}

const readers: Reader[] = [
  {
    id: 1,
    name: "Mystic Luna",
    specialty: "Love & Relationships",
    rating: 4.9,
    price: 3.99,
    image: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=300&h=300",
    status: "online",
    experience: "15 years"
  },
  {
    id: 2,
    name: "Celestial Sarah",
    specialty: "Career & Success",
    rating: 4.8,
    price: 4.99,
    image: "https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?auto=format&fit=crop&w=300&h=300",
    status: "online",
    experience: "10 years"
  },
  {
    id: 3,
    name: "Aura Alice",
    specialty: "Spiritual Growth",
    rating: 4.7,
    price: 3.49,
    image: "https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=300&h=300",
    status: "offline",
    experience: "8 years"
  }
];

const ReadingTypes = () => {
  return (
    <div className="grid grid-cols-3 gap-4 mb-8">
      <button className="flex items-center justify-center gap-2 bg-pink-600 text-white p-4 rounded-lg hover:bg-pink-700 transition-all">
        <MessageSquare size={24} />
        <span>Chat Reading</span>
      </button>
      <button className="flex items-center justify-center gap-2 bg-pink-600 text-white p-4 rounded-lg hover:bg-pink-700 transition-all">
        <Phone size={24} />
        <span>Voice Call</span>
      </button>
      <button className="flex items-center justify-center gap-2 bg-pink-600 text-white p-4 rounded-lg hover:bg-pink-700 transition-all">
        <VideoIcon size={24} />
        <span>Video Call</span>
      </button>
    </div>
  );
};

const ReaderCard = ({ reader }: { reader: Reader }) => {
  return (
    <div className="bg-black/60 backdrop-blur-sm rounded-lg p-6 relative">
      <div className={`absolute top-4 right-4 px-3 py-1 rounded-full text-sm ${
        reader.status === 'online' ? 'bg-green-500' : 'bg-gray-500'
      }`}>
        {reader.status}
      </div>
      <img
        src={reader.image}
        alt={reader.name}
        className="w-32 h-32 rounded-full mx-auto mb-4 object-cover"
      />
      <h3 className="text-2xl mb-2 text-center">{reader.name}</h3>
      <div className="flex items-center justify-center gap-2 mb-2">
        <Star className="text-yellow-500" size={16} />
        <span>{reader.rating}</span>
      </div>
      <p className="text-white/80 text-center mb-2">{reader.specialty}</p>
      <p className="text-white/60 text-center mb-4">{reader.experience} experience</p>
      <div className="flex justify-between items-center mb-4">
        <span className="text-pink-500 text-lg">${reader.price}/min</span>
        <button className="text-pink-500 hover:text-pink-400">
          <Heart size={24} />
        </button>
      </div>
      <div className="grid grid-cols-3 gap-2">
        <button className="flex items-center justify-center p-2 bg-pink-600 rounded hover:bg-pink-700">
          <MessageSquare size={16} />
        </button>
        <button className="flex items-center justify-center p-2 bg-pink-600 rounded hover:bg-pink-700">
          <Phone size={16} />
        </button>
        <button className="flex items-center justify-center p-2 bg-pink-600 rounded hover:bg-pink-700">
          <VideoIcon size={16} />
        </button>
      </div>
    </div>
  );
};

const Readings = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedSpecialty, setSelectedSpecialty] = useState('all');

  const specialties = ['all', 'Love & Relationships', 'Career & Success', 'Spiritual Growth'];

  const filteredReaders = readers.filter(reader => {
    const matchesSearch = reader.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         reader.specialty.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesSpecialty = selectedSpecialty === 'all' || reader.specialty === selectedSpecialty;
    return matchesSearch && matchesSpecialty;
  });

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-5xl text-center mb-8">Start Your Reading</h1>
      <ReadingTypes />
      
      <div className="mb-8">
        <input
          type="text"
          placeholder="Search readers by name or specialty..."
          className="w-full p-4 rounded-lg bg-black/40 border border-pink-500/30 text-white placeholder-white/50 focus:outline-none focus:border-pink-500"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
      </div>

      <div className="flex gap-4 mb-8 overflow-x-auto pb-2">
        {specialties.map(specialty => (
          <button
            key={specialty}
            className={`px-4 py-2 rounded-full whitespace-nowrap ${
              selectedSpecialty === specialty
                ? 'bg-pink-600 text-white'
                : 'bg-black/40 text-white/70 hover:bg-pink-600/30'
            }`}
            onClick={() => setSelectedSpecialty(specialty)}
          >
            {specialty.charAt(0).toUpperCase() + specialty.slice(1)}
          </button>
        ))}
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
        {filteredReaders.map(reader => (
          <ReaderCard key={reader.id} reader={reader} />
        ))}
      </div>
    </div>
  );
};

export default Readings;