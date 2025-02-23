import React from 'react';
import { Disc, Crown, Users, MessageSquare, Gift } from 'lucide-react';

const DiscordBenefit = ({ icon: Icon, title, description }: {
  icon: React.ElementType;
  title: string;
  description: string;
}) => (
  <div className="bg-black/40 rounded-lg p-6">
    <Icon size={32} className="text-[#5865F2] mb-4" />
    <h3 className="text-xl mb-2">{title}</h3>
    <p className="text-white/80">{description}</p>
  </div>
);

const Discord = () => {
  return (
    <div className="container mx-auto px-4 py-8">
      <div className="text-center mb-12">
        <div className="inline-block bg-[#5865F2]/20 p-4 rounded-full mb-6">
          <Disc size={48} className="text-[#5865F2]" />
        </div>
        <h1 className="text-5xl mb-4">Join Our Discord</h1>
        <p className="text-xl text-white/80">Coming Soon</p>
      </div>

      <div className="max-w-4xl mx-auto">
        <div className="bg-black/60 backdrop-blur-sm rounded-lg p-8 mb-12">
          <p className="text-lg text-white/90 text-center">
            We're building a vibrant community where spiritual seekers and practitioners can connect, share experiences, and grow together. Our Discord server will be launching soon!
          </p>
        </div>

        <h2 className="text-3xl text-center mb-8">Member Benefits</h2>
        <div className="grid md:grid-cols-2 gap-6">
          <DiscordBenefit
            icon={Crown}
            title="Exclusive Content"
            description="Access to private channels with exclusive spiritual content, readings, and guidance."
          />
          <DiscordBenefit
            icon={Users}
            title="Community Support"
            description="Connect with like-minded individuals and share your spiritual journey."
          />
          <DiscordBenefit
            icon={MessageSquare}
            title="Live Discussions"
            description="Participate in scheduled live discussions with our experienced readers."
          />
          <DiscordBenefit
            icon={Gift}
            title="Special Offers"
            description="Get early access to promotions and Discord-exclusive reading discounts."
          />
        </div>

        <div className="text-center mt-12">
          <button disabled className="btn-primary opacity-50 cursor-not-allowed">
            Coming Soon
          </button>
          <p className="mt-4 text-white/60">
            Sign up for our newsletter to be notified when we launch!
          </p>
        </div>
      </div>
    </div>
  );
};

export default Discord;