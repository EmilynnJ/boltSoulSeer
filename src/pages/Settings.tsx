import React, { useState } from 'react';
import { useAuthStore } from '../store/authStore';
import { Bell, Lock, Eye, Globe, Moon, Palette, Volume2 } from 'lucide-react';

const Settings = () => {
  const { user } = useAuthStore();
  const [notifications, setNotifications] = useState({
    email: true,
    push: true,
    readings: true,
    marketing: false
  });
  const [theme, setTheme] = useState('dark');
  const [language, setLanguage] = useState('en');
  const [volume, setVolume] = useState(80);

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-5xl text-center mb-12">Settings</h1>

      <div className="max-w-2xl mx-auto space-y-8">
        {/* Notifications */}
        <div className="bg-black/60 backdrop-blur-sm rounded-lg p-6">
          <div className="flex items-center gap-4 mb-6">
            <Bell size={24} className="text-pink-500" />
            <h2 className="text-2xl">Notifications</h2>
          </div>
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <label className="text-white/80">Email Notifications</label>
              <input
                type="checkbox"
                checked={notifications.email}
                onChange={(e) => setNotifications({...notifications, email: e.target.checked})}
                className="w-5 h-5 rounded"
              />
            </div>
            <div className="flex items-center justify-between">
              <label className="text-white/80">Push Notifications</label>
              <input
                type="checkbox"
                checked={notifications.push}
                onChange={(e) => setNotifications({...notifications, push: e.target.checked})}
                className="w-5 h-5 rounded"
              />
            </div>
            <div className="flex items-center justify-between">
              <label className="text-white/80">Reading Reminders</label>
              <input
                type="checkbox"
                checked={notifications.readings}
                onChange={(e) => setNotifications({...notifications, readings: e.target.checked})}
                className="w-5 h-5 rounded"
              />
            </div>
            <div className="flex items-center justify-between">
              <label className="text-white/80">Marketing Updates</label>
              <input
                type="checkbox"
                checked={notifications.marketing}
                onChange={(e) => setNotifications({...notifications, marketing: e.target.checked})}
                className="w-5 h-5 rounded"
              />
            </div>
          </div>
        </div>

        {/* Appearance */}
        <div className="bg-black/60 backdrop-blur-sm rounded-lg p-6">
          <div className="flex items-center gap-4 mb-6">
            <Palette size={24} className="text-pink-500" />
            <h2 className="text-2xl">Appearance</h2>
          </div>
          <div className="space-y-4">
            <div>
              <label className="block text-white/80 mb-2">Theme</label>
              <select
                value={theme}
                onChange={(e) => setTheme(e.target.value)}
                className="w-full p-3 rounded-lg bg-black/40 border border-pink-500/30 text-white"
              >
                <option value="dark">Dark</option>
                <option value="light">Light</option>
                <option value="system">System</option>
              </select>
            </div>
          </div>
        </div>

        {/* Language */}
        <div className="bg-black/60 backdrop-blur-sm rounded-lg p-6">
          <div className="flex items-center gap-4 mb-6">
            <Globe size={24} className="text-pink-500" />
            <h2 className="text-2xl">Language</h2>
          </div>
          <div>
            <select
              value={language}
              onChange={(e) => setLanguage(e.target.value)}
              className="w-full p-3 rounded-lg bg-black/40 border border-pink-500/30 text-white"
            >
              <option value="en">English</option>
              <option value="es">Español</option>
              <option value="fr">Français</option>
              <option value="de">Deutsch</option>
            </select>
          </div>
        </div>

        {/* Sound */}
        <div className="bg-black/60 backdrop-blur-sm rounded-lg p-6">
          <div className="flex items-center gap-4 mb-6">
            <Volume2 size={24} className="text-pink-500" />
            <h2 className="text-2xl">Sound</h2>
          </div>
          <div>
            <label className="block text-white/80 mb-2">Volume</label>
            <input
              type="range"
              min="0"
              max="100"
              value={volume}
              onChange={(e) => setVolume(parseInt(e.target.value))}
              className="w-full"
            />
            <div className="text-right text-white/60">{volume}%</div>
          </div>
        </div>

        {/* Privacy */}
        <div className="bg-black/60 backdrop-blur-sm rounded-lg p-6">
          <div className="flex items-center gap-4 mb-6">
            <Lock size={24} className="text-pink-500" />
            <h2 className="text-2xl">Privacy</h2>
          </div>
          <div className="space-y-4">
            <button className="w-full btn-primary">Change Password</button>
            <button className="w-full bg-red-500/20 text-red-500 px-6 py-2.5 rounded-lg hover:bg-red-500/30 transition-colors">
              Delete Account
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Settings;