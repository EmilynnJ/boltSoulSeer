import React, { useState } from 'react';
import { MessageSquare, Heart, Share2, Filter, Search, User } from 'lucide-react';

interface Post {
  id: number;
  author: string;
  authorImage: string;
  content: string;
  likes: number;
  comments: number;
  timestamp: string;
  category: string;
}

const posts: Post[] = [
  {
    id: 1,
    author: "Mystic Luna",
    authorImage: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=150&h=150",
    content: "Just finished an amazing healing session! Remember, your energy is sacred. Take time to protect and nurture it. 🔮✨ #SpiritualHealing #Energy",
    likes: 124,
    comments: 18,
    timestamp: "2 hours ago",
    category: "Healing"
  },
  {
    id: 2,
    author: "Celestial Sarah",
    authorImage: "https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?auto=format&fit=crop&w=150&h=150",
    content: "Mercury retrograde is approaching! Here are some tips to navigate this period:\n\n1. Back up your devices\n2. Double-check communications\n3. Be patient with delays\n4. Focus on reflection rather than new beginnings\n\n#Astrology #MercuryRetrograde",
    likes: 89,
    comments: 32,
    timestamp: "4 hours ago",
    category: "Astrology"
  },
  {
    id: 3,
    author: "Aura Alice",
    authorImage: "https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=150&h=150",
    content: "New blog post: 'Understanding Your Chakras' is now live! Check it out in my profile. Let me know your thoughts! 🌈 #ChakraHealing #Spirituality",
    likes: 156,
    comments: 24,
    timestamp: "6 hours ago",
    category: "Education"
  }
];

const categories = ["All", "Healing", "Astrology", "Tarot", "Meditation", "Education", "Discussion"];

const PostCard = ({ post }: { post: Post }) => {
  const [liked, setLiked] = useState(false);

  return (
    <div className="bg-black/60 backdrop-blur-sm rounded-lg p-6">
      <div className="flex items-center gap-4 mb-4">
        <img
          src={post.authorImage}
          alt={post.author}
          className="w-12 h-12 rounded-full object-cover"
        />
        <div>
          <h3 className="text-xl">{post.author}</h3>
          <p className="text-white/60 text-sm">{post.timestamp}</p>
        </div>
      </div>

      <p className="text-white/90 mb-4 whitespace-pre-line">{post.content}</p>

      <div className="flex items-center gap-6">
        <button
          className={`flex items-center gap-2 ${liked ? 'text-pink-500' : 'text-white/60'} hover:text-pink-500 transition-colors`}
          onClick={() => setLiked(!liked)}
        >
          <Heart size={20} fill={liked ? 'currentColor' : 'none'} />
          <span>{liked ? post.likes + 1 : post.likes}</span>
        </button>
        <button className="flex items-center gap-2 text-white/60 hover:text-pink-500 transition-colors">
          <MessageSquare size={20} />
          <span>{post.comments}</span>
        </button>
        <button className="flex items-center gap-2 text-white/60 hover:text-pink-500 transition-colors">
          <Share2 size={20} />
          <span>Share</span>
        </button>
      </div>
    </div>
  );
};

const Community = () => {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [searchTerm, setSearchTerm] = useState("");

  const filteredPosts = posts.filter(post => {
    const matchesCategory = selectedCategory === "All" || post.category === selectedCategory;
    const matchesSearch = post.content.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         post.author.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-5xl text-center mb-12">Community</h1>

      <div className="flex flex-col md:flex-row gap-6 mb-8">
        <div className="flex-1 relative">
          <input
            type="text"
            placeholder="Search posts..."
            className="w-full p-4 pl-12 rounded-lg bg-black/40 border border-pink-500/30 text-white placeholder-white/50 focus:outline-none focus:border-pink-500"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
          <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-white/50" size={20} />
        </div>
        
        <div className="flex items-center gap-4 overflow-x-auto pb-2">
          <Filter size={20} className="text-pink-500 flex-shrink-0" />
          {categories.map(category => (
            <button
              key={category}
              className={`whitespace-nowrap px-4 py-2 rounded-full ${
                selectedCategory === category
                  ? 'bg-pink-600 text-white'
                  : 'bg-black/40 text-white/70 hover:bg-pink-600/30'
              }`}
              onClick={() => setSelectedCategory(category)}
            >
              {category}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-6">
          <div className="bg-black/60 backdrop-blur-sm rounded-lg p-6">
            <div className="flex items-center gap-4 mb-4">
              <User size={40} className="text-white/60" />
              <input
                type="text"
                placeholder="Share your thoughts..."
                className="w-full p-4 rounded-lg bg-black/40 border border-pink-500/30 text-white placeholder-white/50 focus:outline-none focus:border-pink-500"
              />
            </div>
            <div className="flex justify-end">
              <button className="btn-primary">Post</button>
            </div>
          </div>

          {filteredPosts.map(post => (
            <PostCard key={post.id} post={post} />
          ))}
        </div>

        <div className="space-y-6">
          <div className="bg-black/60 backdrop-blur-sm rounded-lg p-6">
            <h2 className="text-2xl mb-4">Trending Topics</h2>
            <div className="space-y-2">
              {['#SpiritualAwakening', '#TwinFlames', '#Manifestation', '#ChakraHealing', '#Astrology'].map(topic => (
                <div key={topic} className="flex items-center justify-between">
                  <span className="text-pink-500">{topic}</span>
                  <span className="text-white/60">
                    {Math.floor(Math.random() * 1000)} posts
                  </span>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-black/60 backdrop-blur-sm rounded-lg p-6">
            <h2 className="text-2xl mb-4">Active Readers</h2>
            <div className="space-y-4">
              {posts.map(post => (
                <div key={post.id} className="flex items-center gap-3">
                  <img
                    src={post.authorImage}
                    alt={post.author}
                    className="w-10 h-10 rounded-full object-cover"
                  />
                  <div>
                    <p className="font-semibold">{post.author}</p>
                    <p className="text-white/60 text-sm">Online</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Community;