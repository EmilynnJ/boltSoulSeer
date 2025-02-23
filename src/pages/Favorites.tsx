import React from 'react';
import { Heart, Star, MessageSquare, Phone, Video } from 'lucide-react';

interface FavoriteReader {
  id: number;
  name: string;
  image: string;
  specialty: string;
  rating: number;
  reviews: number;
  status: 'online' | 'offline';
}

const favoriteReaders: FavoriteReader[] = [
  {
    id: 1,
    name: "Mystic Luna",
    image: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=300&h=300",
    specialty: "Love & Relationships",
    rating: 4.9,
    reviews: 1250,
    status: "online"
  },
  {
    id: 2,
    name: "Celestial Sarah",
    image: "https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?auto=format&fit=crop&w=300&h=300",
    specialty: "Career & Success",
    rating: 4.8,
    reviews: 890,
    status: "offline"
  }
];

const Favorites = () => {
  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-5xl text-center mb-12">Favorite Readers</h1>

      <div className="max-w-4xl mx-auto">
        <div className="grid md:grid-cols-2 gap-6">
          {favoriteReaders.map(reader => (
            <div key={reader.id} className="bg-black/60 backdrop-blur-sm rounded-lg overflow-hidden">
              <div className="relative">
                <img
                  src={reader.image}
                  alt={reader.name}
                  className="w-full h-48 object-cover"
                />
                <div className={`absolute top-4 right-4 px-3 py-1 rounded-full text-sm ${
                  reader.status === 'online' ? 'bg-green-500' : 'bg-gray-500'
                }`}>
                  {reader.status}
                </div>
                <button className="absolute top-4 left-4 p-2 rounded-full bg-pink-600">
                  <Heart size={20} className="fill-white" />
                </button>
              </div>

              <div className="p-6">
                <div className="flex justify-between items-start mb-2">
                  <div>
                    <h3 className="text-2xl mb-1">{reader.name}</h3>
                    <p className="text-white/60">{reader.specialty}</p>
                  </div>
                  <div className="flex items-center gap-1">
                    <Star className="text-yellow-500" size={16} />
                    <span>{reader.rating}</span>
                    <span className="text-white/60">({reader.reviews})</span>
                  </div>
                </div>

                <div className="grid grid-cols-3 gap-2 mt-6">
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
          ))}
        </div>

        {favoriteReaders.length === 0 && (
          <div className="text-center py-12">
            <Heart size={48} className="mx-auto mb-4 text-pink-500" />
            <h2 className="text-2xl mb-2">No Favorites Yet</h2>
            <p className="text-white/60">
              Add readers to your favorites to quickly access them here
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Favorites;