import React from 'react';
import { HelpCircle, Book, MessageSquare, Shield, Mail } from 'lucide-react';

const Help = () => {
  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-5xl text-center mb-12">Help Center</h1>

      <div className="max-w-4xl mx-auto">
        <div className="bg-black/60 backdrop-blur-sm rounded-lg p-8 mb-12">
          <p className="text-lg text-white/90 text-center">
            Welcome to our Help Center. Find answers to common questions and get support when you need it.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          <div className="bg-black/60 backdrop-blur-sm rounded-lg p-6">
            <div className="flex items-center gap-4 mb-4">
              <Book size={24} className="text-pink-500" />
              <h3 className="text-2xl">Getting Started</h3>
            </div>
            <ul className="space-y-3">
              <li className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 bg-pink-500 rounded-full"></span>
                <span>How to book a reading</span>
              </li>
              <li className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 bg-pink-500 rounded-full"></span>
                <span>Creating an account</span>
              </li>
              <li className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 bg-pink-500 rounded-full"></span>
                <span>Payment methods</span>
              </li>
            </ul>
          </div>

          <div className="bg-black/60 backdrop-blur-sm rounded-lg p-6">
            <div className="flex items-center gap-4 mb-4">
              <MessageSquare size={24} className="text-pink-500" />
              <h3 className="text-2xl">Reading Sessions</h3>
            </div>
            <ul className="space-y-3">
              <li className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 bg-pink-500 rounded-full"></span>
                <span>Types of readings</span>
              </li>
              <li className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 bg-pink-500 rounded-full"></span>
                <span>Preparing for your reading</span>
              </li>
              <li className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 bg-pink-500 rounded-full"></span>
                <span>Technical requirements</span>
              </li>
            </ul>
          </div>

          <div className="bg-black/60 backdrop-blur-sm rounded-lg p-6">
            <div className="flex items-center gap-4 mb-4">
              <Shield size={24} className="text-pink-500" />
              <h3 className="text-2xl">Safety & Privacy</h3>
            </div>
            <ul className="space-y-3">
              <li className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 bg-pink-500 rounded-full"></span>
                <span>Privacy policy</span>
              </li>
              <li className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 bg-pink-500 rounded-full"></span>
                <span>Data protection</span>
              </li>
              <li className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 bg-pink-500 rounded-full"></span>
                <span>Reporting issues</span>
              </li>
            </ul>
          </div>

          <div className="bg-black/60 backdrop-blur-sm rounded-lg p-6">
            <div className="flex items-center gap-4 mb-4">
              <Mail size={24} className="text-pink-500" />
              <h3 className="text-2xl">Contact Support</h3>
            </div>
            <p className="text-white/80 mb-4">
              Need additional help? Our support team is here for you 24/7.
            </p>
            <button className="btn-primary w-full">Contact Support</button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Help;