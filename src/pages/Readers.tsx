import React, { useState } from 'react';
import { Star, MessageSquare, Phone, Video, Heart, Search, Filter } from 'lucide-react';
import { Link } from 'react-router-dom';

interface Reader {
  id: number;
  name: string;
  image: string;
  specialty: string;
  experience: string;
  rating: number;
  reviews: number;
  price: number;
  status: 'online' | 'offline' | 'in-session';
  description: string;
  skills: string[];
}

const readers: Reader[] = [
  {
    id: 1,
    name: "Mystic Luna",
    image: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=300&h=300",
    specialty: "Love & Relationships",
    experience: "15+ years",
    rating: 4.9,
    reviews: 1250,
    price: 3.99,
    status: "online",
    description: "Empathic psychic with a focus on love, relationships, and life path guidance. I use tarot and astrology to provide clear, actionable insights.",
    skills: ["Tarot", "Astrology", "Mediumship", "Love Readings"]
  },
  {
    id: 2,
    name: "Celestial Sarah",
    image: "https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?auto=format&fit=crop&w=300&h=300",
    specialty: "Career & Success",
    experience: "10+ years",
    rating: 4.8,
    reviews: 890,
    price: 4.99,
    status: "in-session",
    description: "Career and success specialist combining intuitive guidance with practical advice. Expert in timing and strategic decision-making.",
    skills: ["Career Guidance", "Business Readings", "Chakra Healing", "Energy Work"]
  },
  {
    id: 3,
    name: "Aura Alice",
    image: "https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=300&h=300",
    specialty: "Spiritual Growth",
    experience: "8+ years",
    rating: 4.7,
    reviews: 567,
    price: 3.49,
    status: "offline",
    description: "Spiritual guide and energy healer focused on personal growth and transformation. I help you connect with your higher self and life purpose.",
    skills: ["Energy Healing", "Spiritual Guidance", "Past Lives", "Meditation"]
  }
];

const specialties = ["All", "Love & Relationships", "Career & Success", "Spiritual Growth", "Mediumship", "Energy Healing"];

const ReaderCard = ({ reader }: { reader: Reader }) => {
  const [isLiked, setIsLiked] = useState(false);

  return (
    <div className="bg-black/60 backdrop-blur-sm rounded-lg overflow-hidden">
      <div className="relative">
        <img
          src={reader.image}
          alt={reader.name}
          className="w-full h-64 object-cover"
        />
        <div className="absolute top-4 right-4">
          <button
            onClick={() => setIsLiked(!isLiked)}
            className="p-2 rounded-full bg-black/40 hover:bg-pink-600/20"
          >
            <Heart
              size={20}
              className={isLiked ? 'fill-pink-500 text-pink-500' : 'text-white'}
            />
          </button>
        </div>
        <div className={`absolute top-4 left-4 px-3 py-1 rounded-full text-sm ${
          reader.status === 'online'
            ? 'bg-green-500'
            : reader.status === 'in-session'
            ? 'bg-yellow-500'
            : 'bg-gray-500'
        }`}>
          {reader.status === 'in-session' ? 'In Session' : reader.status}
        </div>
      </div>

      <div className="p-6">
        <div className="flex justify-between items-start mb-2">
          <div>
            <h3 className="text-2xl mb-1">{reader.name}</h3>
            <p className="text-white/60">{reader.specialty}</p>
          </div>
          <div className="text-right">
            <div className="flex items-center gap-1 mb-1">
              <Star className="text-yellow-500" size={16} />
              <span>{reader.rating}</span>
              <span className="text-white/60">({reader.reviews})</span>
            </div>
            <p className="text-pink-500">${reader.price}/min</p>
          </div>
        </div>

        <p className="text-white/80 mb-4">{reader.description}</p>

        <div className="flex flex-wrap gap-2 mb-6">
          {reader.skills.map((skill, index) => (
            <span
              key={index}
              className="px-3 py-1 rounded-full text-sm bg-pink-600/20 text-pink-500"
            >
              {skill}
            </span>
          ))}
        </div>

        <div className="grid grid-cols-3 gap-2">
          <button className="flex items-center justify-center gap-2 p-3 bg-pink-600 rounded-lg hover:bg-pink-700">
            <MessageSquare size={18} />
            <span>Chat</span>
          </button>
          <button className="flex items-center justify-center gap-2 p-3 bg-pink-600 rounded-lg hover:bg-pink-700">
            <Phone size={18} />
            <span>Call</span>
          </button>
          <button className="flex items-center justify-center gap-2 p-3 bg-pink-600 rounded-lg hover:bg-pink-700">
            <Video size={18} />
            <span>Video</span>
          </button>
        </div>
      </div>
    </div>
  );
};

const Readers = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedSpecialty, setSelectedSpecialty] = useState('All');

  const filteredReaders = readers.filter(reader => {
    const matchesSearch = reader.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         reader.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesSpecialty = selectedSpecialty === 'All' || reader.specialty === selectedSpecialty;
    return matchesSearch && matchesSpecialty;
  });

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-5xl text-center mb-12">Our Gifted Readers</h1>

      <div className="flex flex-col md:flex-row gap-6 mb-8">
        <div className="flex-1 relative">
          <input
            type="text"
            placeholder="Search readers by name or specialty..."
            className="w-full p-4 pl-12 rounded-lg bg-black/40 border border-pink-500/30 text-white placeholder-white/50 focus:outline-none focus:border-pink-500"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
          <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-white/50" size={20} />
        </div>
        
        <div className="flex items-center gap-4 overflow-x-auto pb-2">
          <Filter size={20} className="text-pink-500 flex-shrink-0" />
          {specialties.map(specialty => (
            <button
              key={specialty}
              className={`whitespace-nowrap px-4 py-2 rounded-full ${
                selectedSpecialty === specialty
                  ? 'bg-pink-600 text-white'
                  : 'bg-black/40 text-white/70 hover:bg-pink-600/30'
              }`}
              onClick={() => setSelectedSpecialty(specialty)}
            >
              {specialty}
            </button>
          ))}
        </div>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
        {filteredReaders.map(reader => (
          <ReaderCard key={reader.id} reader={reader} />
        ))}
      </div>
    </div>
  );
};

export default Readers;