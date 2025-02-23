import React from 'react';
import { Link } from 'react-router-dom';
import { Star, Video, ShoppingBag, Book } from 'lucide-react';

const Home: React.FC = () => {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <div className="container mx-auto px-4 py-8 md:py-16">
        <div className="text-center max-w-3xl mx-auto mb-8 md:mb-12">
          <h1 className="text-4xl md:text-7xl mb-4 md:mb-6">SoulSeer</h1>
          <p className="text-xl md:text-3xl text-white/90 mb-8 md:mb-12">A Community of Gifted Psychics</p>
          
          <div className="grid grid-cols-2 md:grid-cols-2 gap-4 md:gap-6 max-w-2xl mx-auto">
            <Link to="/readers" className="card group hover:bg-black/50 transition-colors p-4 md:p-6">
              <Star size={32} className="text-pink-500 mb-3 md:mb-4 mx-auto" />
              <h3 className="text-lg md:text-2xl mb-1 md:mb-2">Meet Readers</h3>
              <p className="text-sm md:text-base text-white/80">Connect with psychics</p>
            </Link>

            <Link to="/live-streams" className="card group hover:bg-black/50 transition-colors p-4 md:p-6">
              <Video size={32} className="text-pink-500 mb-3 md:mb-4 mx-auto" />
              <h3 className="text-lg md:text-2xl mb-1 md:mb-2">Live Streams</h3>
              <p className="text-sm md:text-base text-white/80">Join live sessions</p>
            </Link>

            <Link to="/shop" className="card group hover:bg-black/50 transition-colors p-4 md:p-6">
              <ShoppingBag size={32} className="text-pink-500 mb-3 md:mb-4 mx-auto" />
              <h3 className="text-lg md:text-2xl mb-1 md:mb-2">Shop</h3>
              <p className="text-sm md:text-base text-white/80">Spiritual products</p>
            </Link>

            <Link to="/readings" className="card group hover:bg-black/50 transition-colors p-4 md:p-6">
              <Book size={32} className="text-pink-500 mb-3 md:mb-4 mx-auto" />
              <h3 className="text-lg md:text-2xl mb-1 md:mb-2">Get Reading</h3>
              <p className="text-sm md:text-base text-white/80">Personal guidance</p>
            </Link>
          </div>
        </div>
      </div>

      {/* Online Readers */}
      <div className="container mx-auto px-4 py-8 md:py-16 bg-black/40">
        <h2 className="text-3xl md:text-4xl text-center mb-8">Online Now</h2>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3 md:gap-6 max-w-5xl mx-auto">
          {[1, 2, 3, 4].map((i) => (
            <Link to={`/readers/${i}`} key={i} className="card group p-3 md:p-4 hover:bg-black/50">
              <div className="relative mb-3">
                <img
                  src={`https://images.unsplash.com/photo-${i === 1 ? '1544005313-94ddf0286df2' : i === 2 ? '1531746020798-e6953c6e8e04' : i === 3 ? '1517841905240-472988babdf9' : '1544005313-94ddf0286df2'}?auto=format&fit=crop&w=150&h=150`}
                  alt={`Online Reader ${i}`}
                  className="w-16 h-16 md:w-20 md:h-20 rounded-full mx-auto object-cover ring-2 ring-pink-500/30"
                />
                <div className="absolute top-0 right-1/4 bg-green-500 w-2.5 h-2.5 md:w-3 md:h-3 rounded-full border-2 border-black"></div>
              </div>
              
              <h3 className="text-base md:text-lg mb-1 truncate">Mystic Reader {i}</h3>
              
              <div className="flex items-center justify-center gap-1 mb-1">
                <Star className="text-yellow-500" size={12} />
                <span className="text-white/80 text-xs">4.{9-i}</span>
              </div>
              
              <p className="text-white/60 text-xs mb-2 truncate">Love & relationships</p>
              
              <div className="flex justify-center items-center gap-2 text-xs md:text-sm">
                <span className="text-pink-500">$3.99/min</span>
                <span className="text-white/40">•</span>
                <span className="text-white/60">Online</span>
              </div>
            </Link>
          ))}
        </div>
      </div>

      {/* CTA Section */}
      <div className="container mx-auto px-4 py-8 md:py-16">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl mb-4 md:mb-6">Start Your Journey</h2>
          <p className="text-lg md:text-xl text-white/90 mb-6 md:mb-8">
            Join our community of seekers and gifted readers. Get guidance when you need it.
          </p>
          <Link to="/readings" className="btn-primary inline-flex items-center gap-2 text-sm md:text-base">
            <Star size={18} />
            <span>Book Your First Reading</span>
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Home;