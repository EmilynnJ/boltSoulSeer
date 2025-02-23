import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  Menu, X, Home, Book, Video, ShoppingBag, Users, MessageCircle,
  LayoutDashboard, HelpCircle, User, LogOut, Info, Share2, Disc, PalmtreeIcon, Shield,
  Moon, Stars, Sparkles, Settings, Heart, Gift, Zap, ChevronDown
} from 'lucide-react';
import { useAuthStore } from '../store/authStore';
import AuthModal from './Auth/AuthModal';

const Navigation = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);
  const { user, signOut } = useAuthStore();
  const navigate = useNavigate();

  const handleSignOut = async () => {
    try {
      await signOut();
      navigate('/');
    } catch (error) {
      console.error('Error signing out:', error);
    }
  };

  const mainMenuItems = [
    { path: '/', icon: <Home size={20} />, label: 'Home' },
    { path: '/readings', icon: <Moon size={20} />, label: 'Readings' },
    { path: '/readers', icon: <Stars size={20} />, label: 'Readers' },
    { path: '/live-streams', icon: <Sparkles size={20} />, label: 'Live Streams' }
  ];

  const moreMenuItems = [
    { path: '/shop', icon: <ShoppingBag size={20} />, label: 'Shop' },
    { path: '/community', icon: <Users size={20} />, label: 'Community' },
    { path: '/messages', icon: <MessageCircle size={20} />, label: 'Messages' }
  ];

  const communityMenuItems = [
    { path: '/discord', icon: <Disc size={20} />, label: 'Discord' },
    { path: '/patreon', icon: <PalmtreeIcon size={20} />, label: 'Patreon' },
    { path: '/socials', icon: <Share2 size={20} />, label: 'Social Media' }
  ];

  const supportMenuItems = [
    { path: '/about', icon: <Info size={20} />, label: 'About' },
    { path: '/help', icon: <HelpCircle size={20} />, label: 'Help Center' },
    { path: '/policies', icon: <Shield size={20} />, label: 'Policies' }
  ];

  const userMenuItems = user ? [
    { path: '/dashboard', icon: <LayoutDashboard size={20} />, label: 'Dashboard' },
    { path: '/favorites', icon: <Heart size={20} />, label: 'Favorites' },
    { path: '/gifts', icon: <Gift size={20} />, label: 'Gifts' },
    { path: '/settings', icon: <Settings size={20} />, label: 'Settings' }
  ] : [];

  const DropdownMenu = ({ label, items }: { label: string; items: any[] }) => {
    return (
      <div className="relative group">
        <button className="nav-link flex items-center gap-2 px-3 py-2 rounded-lg hover:bg-white/5 transition-all duration-200">
          {label}
          <ChevronDown size={16} className="group-hover:rotate-180 transition-transform duration-200" />
        </button>
        <div className="absolute top-full left-0 w-48 py-2 bg-black/95 backdrop-blur-sm rounded-lg shadow-xl opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 z-50">
          {items.map((item) => (
            <Link
              key={item.path}
              to={item.path}
              className="flex items-center gap-3 px-4 py-2 hover:bg-white/5 transition-colors"
            >
              {item.icon}
              <span>{item.label}</span>
            </Link>
          ))}
        </div>
      </div>
    );
  };

  return (
    <>
      <nav className="nav-bg fixed w-full z-50">
        <div className="mystical-glow"></div>
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex justify-between h-16">
            <div className="flex items-center">
              <Link to="/" className="logo-container group relative">
                <div className="absolute inset-0 bg-gradient-radial from-pink-500/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                <img 
                  src="/logo.png"
                  alt="SoulSeer"
                  className="h-12 w-auto object-contain filter drop-shadow-glow"
                />
              </Link>
            </div>

            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center">
              <div className="flex items-center space-x-1">
                {mainMenuItems.map((item) => (
                  <Link
                    key={item.path}
                    to={item.path}
                    className="nav-link flex items-center gap-2 px-3 py-2 rounded-lg hover:bg-white/5 transition-all duration-200"
                  >
                    {item.icon}
                    <span>{item.label}</span>
                  </Link>
                ))}
                
                <DropdownMenu label="More" items={moreMenuItems} />
                <DropdownMenu label="Community" items={communityMenuItems} />
                <DropdownMenu label="Support" items={supportMenuItems} />
              </div>
              
              <div className="flex items-center gap-2 ml-2 border-l border-white/10 pl-4">
                {user ? (
                  <>
                    <DropdownMenu label="Account" items={userMenuItems} />
                    <button
                      onClick={handleSignOut}
                      className="nav-link flex items-center gap-2 px-3 py-2 rounded-lg hover:bg-white/5"
                    >
                      <LogOut size={20} />
                      <span>Sign Out</span>
                    </button>
                  </>
                ) : (
                  <>
                    <Link
                      to="/apply"
                      className="nav-link flex items-center gap-2 px-3 py-2 rounded-lg hover:bg-white/5"
                    >
                      <Stars size={20} />
                      <span>Apply as Reader</span>
                    </Link>
                    <button
                      onClick={() => setIsAuthModalOpen(true)}
                      className="btn-primary"
                    >
                      Sign In
                    </button>
                  </>
                )}
              </div>
            </div>

            {/* Mobile menu button */}
            <div className="md:hidden flex items-center">
              <button
                onClick={() => setIsOpen(!isOpen)}
                className="text-white hover:text-pink-500 p-2 rounded-lg transition-colors duration-200"
                aria-label="Toggle menu"
              >
                {isOpen ? <X size={24} /> : <Menu size={24} />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isOpen && (
          <div className="md:hidden bg-black/95 backdrop-blur-lg max-h-[calc(100vh-4rem)] overflow-y-auto">
            <div className="px-2 py-3 space-y-1">
              {/* Main Menu */}
              <div className="space-y-1 pb-2">
                {[...mainMenuItems, ...moreMenuItems].map((item) => (
                  <Link
                    key={item.path}
                    to={item.path}
                    className="nav-link flex items-center gap-3 px-4 py-3 rounded-lg hover:bg-white/5 transition-all duration-200"
                    onClick={() => setIsOpen(false)}
                  >
                    {item.icon}
                    <span className="text-base">{item.label}</span>
                  </Link>
                ))}
              </div>

              <div className="border-t border-white/10 my-2"></div>

              {/* Community Menu */}
              <div className="space-y-1 pb-2">
                {communityMenuItems.map((item) => (
                  <Link
                    key={item.path}
                    to={item.path}
                    className="nav-link flex items-center gap-3 px-4 py-3 rounded-lg hover:bg-white/5 transition-all duration-200"
                    onClick={() => setIsOpen(false)}
                  >
                    {item.icon}
                    <span className="text-base">{item.label}</span>
                  </Link>
                ))}
              </div>

              <div className="border-t border-white/10 my-2"></div>

              {/* Support Menu */}
              <div className="space-y-1 pb-2">
                {supportMenuItems.map((item) => (
                  <Link
                    key={item.path}
                    to={item.path}
                    className="nav-link flex items-center gap-3 px-4 py-3 rounded-lg hover:bg-white/5 transition-all duration-200"
                    onClick={() => setIsOpen(false)}
                  >
                    {item.icon}
                    <span className="text-base">{item.label}</span>
                  </Link>
                ))}
              </div>

              {user ? (
                <>
                  <div className="border-t border-white/10 my-2"></div>
                  <div className="space-y-1 pb-2">
                    {userMenuItems.map((item) => (
                      <Link
                        key={item.path}
                        to={item.path}
                        className="nav-link flex items-center gap-3 px-4 py-3 rounded-lg hover:bg-white/5 transition-all duration-200"
                        onClick={() => setIsOpen(false)}
                      >
                        {item.icon}
                        <span className="text-base">{item.label}</span>
                      </Link>
                    ))}
                    <button
                      onClick={() => {
                        handleSignOut();
                        setIsOpen(false);
                      }}
                      className="nav-link w-full flex items-center gap-3 px-4 py-3 rounded-lg hover:bg-white/5 text-left"
                    >
                      <LogOut size={20} />
                      <span className="text-base">Sign Out</span>
                    </button>
                  </div>
                </>
              ) : (
                <>
                  <div className="border-t border-white/10 my-2"></div>
                  <div className="space-y-2 p-4">
                    <Link
                      to="/apply"
                      className="nav-link w-full flex items-center gap-3 px-4 py-3 rounded-lg hover:bg-white/5 text-left"
                      onClick={() => setIsOpen(false)}
                    >
                      <Stars size={20} />
                      <span className="text-base">Apply as Reader</span>
                    </Link>
                    <button
                      onClick={() => {
                        setIsAuthModalOpen(true);
                        setIsOpen(false);
                      }}
                      className="w-full btn-primary py-3"
                    >
                      Sign In
                    </button>
                  </div>
                </>
              )}
            </div>
          </div>
        )}
      </nav>

      <AuthModal
        isOpen={isAuthModalOpen}
        onClose={() => setIsAuthModalOpen(false)}
      />
    </>
  );
};

export default Navigation;