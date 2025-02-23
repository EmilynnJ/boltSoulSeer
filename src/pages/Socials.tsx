import React from 'react';
import { Link } from 'react-router-dom';
import { Instagram, Facebook, Twitter, Youtube, Disc, PalmtreeIcon } from 'lucide-react';

const SocialLink = ({ icon: Icon, label, url, followers }: {
  icon: React.ElementType;
  label: string;
  url: string;
  followers: string;
}) => (
  <a
    href={url}
    target="_blank"
    rel="noopener noreferrer"
    className="bg-black/60 backdrop-blur-sm rounded-lg p-6 flex items-center gap-6 hover:bg-black/40 transition-colors"
  >
    <Icon size={40} className="text-pink-500" />
    <div className="flex-1">
      <h3 className="text-xl mb-1">{label}</h3>
      <p className="text-white/60">{followers} followers</p>
    </div>
  </a>
);

const Socials = () => {
  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-5xl text-center mb-12">Connect With Us</h1>

      <div className="max-w-3xl mx-auto space-y-6">
        <SocialLink
          icon={Instagram}
          label="Instagram"
          url="https://instagram.com/soulseer"
          followers="50K+"
        />
        <SocialLink
          icon={Facebook}
          label="Facebook"
          url="https://facebook.com/soulseer"
          followers="35K+"
        />
        <SocialLink
          icon={Twitter}
          label="Twitter"
          url="https://twitter.com/soulseer"
          followers="25K+"
        />
        <SocialLink
          icon={Youtube}
          label="YouTube"
          url="https://youtube.com/soulseer"
          followers="20K+"
        />

        <div className="pt-8">
          <h2 className="text-3xl text-center mb-8">Coming Soon</h2>
          <div className="grid md:grid-cols-2 gap-6">
            <Link to="/discord" className="bg-[#5865F2]/20 backdrop-blur-sm rounded-lg p-6 flex items-center gap-6 hover:bg-[#5865F2]/30 transition-colors">
              <Disc size={40} className="text-[#5865F2]" />
              <div>
                <h3 className="text-xl mb-1">Discord</h3>
                <p className="text-white/60">Join our community</p>
              </div>
            </Link>
            <Link to="/patreon" className="bg-[#FF424D]/20 backdrop-blur-sm rounded-lg p-6 flex items-center gap-6 hover:bg-[#FF424D]/30 transition-colors">
              <PalmtreeIcon size={40} className="text-[#FF424D]" />
              <div>
                <h3 className="text-xl mb-1">Patreon</h3>
                <p className="text-white/60">Support our mission</p>
              </div>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Socials;