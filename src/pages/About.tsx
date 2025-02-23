import React from 'react';

const About = () => {
  return (
    <div className="container mx-auto px-4 py-8">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-12">
          <img
            src="/emily-founder.jpg"
            alt="Emily - Founder of SoulSeer"
            className="w-48 h-48 rounded-full object-cover mx-auto mb-4 border-4 border-pink-500/30"
          />
          <h2 className="text-2xl mb-2">Emily</h2>
          <p className="text-white/80">Founder, Developer, & Reader</p>
        </div>

        <div className="bg-black/60 backdrop-blur-sm rounded-lg p-8 space-y-6">
          <h1 className="text-5xl text-center mb-8">About SoulSeer</h1>
          
          <div className="space-y-4 text-lg text-white/90">
            <p>
              At SoulSeer, we are dedicated to providing ethical, compassionate, and judgment-free spiritual guidance. Our mission is twofold: to offer clients genuine, heart-centered readings and to uphold fair, ethical standards for our readers.
            </p>

            <p>
              Founded by psychic medium Emilynn, SoulSeer was created as a response to the corporate greed that dominates many psychic platforms. Unlike other apps, our readers keep the majority of what they earn and play an active role in shaping the platform.
            </p>

            <p>
              SoulSeer is more than just an app—it's a soul tribe. A community of gifted psychics united by our life's calling: to guide, heal, and empower those who seek clarity on their journey.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;