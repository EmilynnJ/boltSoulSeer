import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Star, MessageSquare, Phone, Video, Heart } from 'lucide-react';
import type { ReaderCardProps } from '../../types/reader';

const ReaderCard: React.FC<ReaderCardProps> = ({ 
  reader, 
  onSelect, 
  showActions = true,
  className = ''
}) => {
  const [isLiked, setIsLiked] = useState(false);

  const handleClick = () => {
    if (onSelect) {
      onSelect(reader.id);
    }
  };

  return (
    <div className={`bg-black/60 backdrop-blur-sm rounded-lg overflow-hidden ${className}`}>
      <div className="relative">
        <img
          src={reader.imageUrl}
          alt={reader.displayName}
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
            <h3 className="text-2xl mb-1">{reader.displayName}</h3>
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

        {showActions && (
          <div className="grid grid-cols-3 gap-2">
            <Link
              to={`/readings/chat/${reader.id}`}
              className="flex items-center justify-center gap-2 p-3 bg-pink-600 rounded-lg hover:bg-pink-700"
            >
              <MessageSquare size={18} />
              <span>Chat</span>
            </Link>
            <Link
              to={`/readings/call/${reader.id}`}
              className="flex items-center justify-center gap-2 p-3 bg-pink-600 rounded-lg hover:bg-pink-700"
            >
              <Phone size={18} />
              <span>Call</span>
            </Link>
            <Link
              to={`/readings/video/${reader.id}`}
              className="flex items-center justify-center gap-2 p-3 bg-pink-600 rounded-lg hover:bg-pink-700"
            >
              <Video size={18} />
              <span>Video</span>
            </Link>
          </div>
        )}
      </div>
    </div>
  );
};

export default ReaderCard;