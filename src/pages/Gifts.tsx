import React from 'react';
import { Gift, Star, Heart, Send } from 'lucide-react';

interface GiftItem {
  id: number;
  name: string;
  description: string;
  price: number;
  image: string;
  category: string;
}

const gifts: GiftItem[] = [
  {
    id: 1,
    name: "Crystal Heart",
    description: "Send a beautiful crystal heart to show appreciation",
    price: 5,
    image: "https://images.unsplash.com/photo-1596937098209-35d0a2a94798?auto=format&fit=crop&w=300&h=300",
    category: "Appreciation"
  },
  {
    id: 2,
    name: "Mystic Star",
    description: "A magical star to light up someone's day",
    price: 10,
    image: "https://images.unsplash.com/photo-1515377905703-c4788e51af15?auto=format&fit=crop&w=300&h=300",
    category: "Special"
  },
  {
    id: 3,
    name: "Golden Rose",
    description: "A timeless symbol of love and gratitude",
    price: 15,
    image: "https://images.unsplash.com/photo-1596937098209-35d0a2a94798?auto=format&fit=crop&w=300&h=300",
    category: "Premium"
  }
];

const Gifts = () => {
  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-5xl text-center mb-12">Send a Gift</h1>

      <div className="max-w-4xl mx-auto">
        <div className="bg-black/60 backdrop-blur-sm rounded-lg p-8 mb-12">
          <div className="flex items-center justify-center gap-4 mb-6">
            <Gift size={32} className="text-pink-500" />
            <h2 className="text-2xl">Show Your Appreciation</h2>
          </div>
          <p className="text-center text-white/80">
            Send virtual gifts to your favorite readers to show your appreciation for their guidance
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {gifts.map(gift => (
            <div key={gift.id} className="bg-black/60 backdrop-blur-sm rounded-lg overflow-hidden">
              <img
                src={gift.image}
                alt={gift.name}
                className="w-full h-48 object-cover"
              />
              <div className="p-6">
                <div className="flex justify-between items-start mb-2">
                  <div>
                    <h3 className="text-2xl mb-1">{gift.name}</h3>
                    <p className="text-white/60">{gift.description}</p>
                  </div>
                  <span className="text-pink-500 text-xl">${gift.price}</span>
                </div>

                <div className="flex items-center gap-2 mb-4">
                  <span className="px-3 py-1 rounded-full text-sm bg-pink-600/20 text-pink-500">
                    {gift.category}
                  </span>
                </div>

                <button className="w-full btn-primary flex items-center justify-center gap-2">
                  <Send size={18} />
                  Send Gift
                </button>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-12 bg-black/60 backdrop-blur-sm rounded-lg p-8">
          <h2 className="text-2xl mb-6">Recently Gifted</h2>
          <div className="space-y-4">
            {[1, 2, 3].map(i => (
              <div key={i} className="flex items-center gap-4 p-4 bg-black/40 rounded-lg">
                <img
                  src={`https://images.unsplash.com/photo-${i === 1 ? '1544005313-94ddf0286df2' : i === 2 ? '1531746020798-e6953c6e8e04' : '1517841905240-472988babdf9'}?auto=format&fit=crop&w=150&h=150`}
                  alt={`Reader ${i}`}
                  className="w-12 h-12 rounded-full object-cover"
                />
                <div className="flex-1">
                  <p className="font-semibold">Mystic Reader {i}</p>
                  <p className="text-white/60 text-sm">Received Crystal Heart • 2 hours ago</p>
                </div>
                <div className="flex items-center gap-2">
                  <Heart size={16} className="text-pink-500" />
                  <span className="text-white/60">12</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Gifts;