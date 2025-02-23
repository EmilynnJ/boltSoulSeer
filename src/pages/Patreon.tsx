import React from 'react';
import { PalmtreeIcon as PatreonIcon, Star, Gem, Crown } from 'lucide-react';

interface Tier {
  icon: React.ElementType;
  name: string;
  price: number;
  color: string;
  benefits: string[];
}

const tiers: Tier[] = [
  {
    icon: Star,
    name: "Seeker",
    price: 5,
    color: "text-yellow-500",
    benefits: [
      "Early access to blog posts",
      "Monthly group meditation",
      "Exclusive Discord role",
      "5% off readings"
    ]
  },
  {
    icon: Gem,
    name: "Mystic",
    price: 15,
    color: "text-purple-500",
    benefits: [
      "All Seeker benefits",
      "Monthly personal reading (15 min)",
      "Access to recorded workshops",
      "15% off readings",
      "Priority booking"
    ]
  },
  {
    icon: Crown,
    name: "Oracle",
    price: 30,
    color: "text-pink-500",
    benefits: [
      "All Mystic benefits",
      "Monthly personal reading (30 min)",
      "1-on-1 spiritual coaching",
      "30% off readings",
      "VIP Discord access",
      "Custom birth chart analysis"
    ]
  }
];

const PatreonTier = ({ tier }: { tier: Tier }) => {
  const Icon = tier.icon;
  
  return (
    <div className="bg-black/60 backdrop-blur-sm rounded-lg p-8 flex flex-col">
      <div className="text-center mb-6">
        <Icon size={40} className={`mx-auto mb-4 ${tier.color}`} />
        <h3 className="text-2xl mb-2">{tier.name}</h3>
        <p className="text-3xl font-bold">${tier.price}<span className="text-lg text-white/60">/month</span></p>
      </div>

      <ul className="flex-1 space-y-4 mb-8">
        {tier.benefits.map((benefit, index) => (
          <li key={index} className="flex items-center gap-2">
            <Star size={16} className={tier.color} />
            <span>{benefit}</span>
          </li>
        ))}
      </ul>

      <button disabled className="w-full btn-primary opacity-50 cursor-not-allowed">
        Coming Soon
      </button>
    </div>
  );
};

const Patreon = () => {
  return (
    <div className="container mx-auto px-4 py-8">
      <div className="text-center mb-12">
        <div className="inline-block bg-[#FF424D]/20 p-4 rounded-full mb-6">
          <PatreonIcon size={48} className="text-[#FF424D]" />
        </div>
        <h1 className="text-5xl mb-4">Support Our Mission</h1>
        <p className="text-xl text-white/80">Coming Soon</p>
      </div>

      <div className="max-w-4xl mx-auto">
        <div className="bg-black/60 backdrop-blur-sm rounded-lg p-8 mb-12">
          <p className="text-lg text-white/90 text-center">
            Join our Patreon community to support our mission of making spiritual guidance accessible and ethical. Enjoy exclusive benefits while helping us grow and improve our platform.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {tiers.map((tier) => (
            <PatreonTier key={tier.name} tier={tier} />
          ))}
        </div>

        <div className="text-center mt-12">
          <p className="text-white/60">
            Sign up for our newsletter to be notified when our Patreon launches!
          </p>
        </div>
      </div>
    </div>
  );
};

export default Patreon;