import React, { useState } from 'react';
import { ShoppingCart, Star, Filter, Search } from 'lucide-react';

interface Product {
  id: number;
  name: string;
  description: string;
  price: number;
  image: string;
  category: string;
  rating: number;
  seller: string;
  digital: boolean;
}

const products: Product[] = [
  {
    id: 1,
    name: "Crystal Healing Guide",
    description: "Comprehensive digital guide to crystal healing and chakra balancing.",
    price: 29.99,
    image: "https://images.unsplash.com/photo-1515377905703-c4788e51af15?auto=format&fit=crop&w=600&h=400",
    category: "Digital Products",
    rating: 4.8,
    seller: "Mystic Luna",
    digital: true
  },
  {
    id: 2,
    name: "Tarot Reading Course",
    description: "Learn to read tarot cards with confidence. Video course + materials.",
    price: 199.99,
    image: "https://images.unsplash.com/photo-1590779033100-9f60a05a013d?auto=format&fit=crop&w=600&h=400",
    category: "Courses",
    rating: 4.9,
    seller: "Celestial Sarah",
    digital: true
  },
  {
    id: 3,
    name: "Amethyst Crystal Set",
    description: "Hand-selected amethyst crystals for spiritual protection.",
    price: 49.99,
    image: "https://images.unsplash.com/photo-1596937098209-35d0a2a94798?auto=format&fit=crop&w=600&h=400",
    category: "Physical Products",
    rating: 4.7,
    seller: "Aura Alice",
    digital: false
  },
  {
    id: 4,
    name: "Meditation Bundle",
    description: "Collection of guided meditations and ambient sounds.",
    price: 39.99,
    image: "https://images.unsplash.com/photo-1528319725582-ddc096101511?auto=format&fit=crop&w=600&h=400",
    category: "Digital Products",
    rating: 4.6,
    seller: "Mystic Luna",
    digital: true
  },
  {
    id: 5,
    name: "Astrology Birth Chart Analysis",
    description: "Detailed personal birth chart analysis document.",
    price: 79.99,
    image: "https://images.unsplash.com/photo-1515942661900-94b3d1972591?auto=format&fit=crop&w=600&h=400",
    category: "Services",
    rating: 4.9,
    seller: "Celestial Sarah",
    digital: true
  },
  {
    id: 6,
    name: "Sacred Smudge Kit",
    description: "Complete smudging kit with sage, palo santo, and abalone shell.",
    price: 45.99,
    image: "https://images.unsplash.com/photo-1602177614900-6330acd11b16?auto=format&fit=crop&w=600&h=400",
    category: "Physical Products",
    rating: 4.8,
    seller: "Aura Alice",
    digital: false
  }
];

const categories = ["All", "Digital Products", "Physical Products", "Courses", "Services"];

const ProductCard = ({ product }: { product: Product }) => {
  return (
    <div className="product-card group">
      <div className="relative overflow-hidden">
        <img 
          src={product.image} 
          alt={product.name}
          className="product-image"
        />
        <div className="absolute top-4 right-4">
          <span className="category-badge">
            {product.digital ? '📱 Digital' : '📦 Physical'}
          </span>
        </div>
      </div>
      
      <div className="p-6">
        <div className="flex justify-between items-start mb-2">
          <h3 className="text-2xl">{product.name}</h3>
          <div className="flex items-center gap-1">
            <Star className="text-yellow-500" size={16} />
            <span className="text-white/80">{product.rating}</span>
          </div>
        </div>
        
        <p className="text-white/60 text-sm mb-4">{product.description}</p>
        
        <div className="flex items-center justify-between">
          <div>
            <p className="text-xl font-semibold">${product.price}</p>
            <p className="text-white/60 text-sm">By {product.seller}</p>
          </div>
          <button className="btn-primary flex items-center gap-2">
            <ShoppingCart size={18} />
            Add to Cart
          </button>
        </div>
      </div>
    </div>
  );
};

const Shop = () => {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [searchTerm, setSearchTerm] = useState("");

  const filteredProducts = products.filter(product => {
    const matchesCategory = selectedCategory === "All" || product.category === selectedCategory;
    const matchesSearch = product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         product.description.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-5xl text-center mb-12">Spiritual Shop</h1>

      <div className="flex flex-col md:flex-row gap-6 mb-8">
        <div className="flex-1 relative">
          <input
            type="text"
            placeholder="Search products..."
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

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
        {filteredProducts.map(product => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </div>
  );
};

export default Shop;