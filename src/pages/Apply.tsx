import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { HelpingHand, Star, Shield, DollarSign, Users, CheckCircle } from 'lucide-react';

const Apply = () => {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    experience: '',
    specialties: [],
    about: '',
    availability: '',
    references: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle form submission
    setStep(4); // Show success message
  };

  const benefits = [
    {
      icon: DollarSign,
      title: "Competitive Earnings",
      description: "Keep 80% of your reading fees with transparent payment processing"
    },
    {
      icon: Users,
      title: "Growing Community",
      description: "Join a supportive community of gifted readers and spiritual practitioners"
    },
    {
      icon: Shield,
      title: "Platform Support",
      description: "Get technical support, marketing tools, and professional development resources"
    }
  ];

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-5xl text-center mb-12">Become a Reader</h1>

      <div className="max-w-4xl mx-auto">
        <div className="bg-black/60 backdrop-blur-sm rounded-lg p-8 mb-12">
          <div className="flex items-center justify-center gap-4 mb-6">
            <HelpingHand size={40} className="text-pink-500" />
            <h2 className="text-3xl">Join Our Community</h2>
          </div>
          <p className="text-lg text-white/90 text-center">
            Share your gift with those seeking guidance while growing your practice on a platform that values authenticity and ethical practices.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6 mb-12">
          {benefits.map((benefit, index) => {
            const Icon = benefit.icon;
            return (
              <div key={index} className="bg-black/60 backdrop-blur-sm rounded-lg p-6">
                <Icon size={32} className="text-pink-500 mb-4" />
                <h3 className="text-xl mb-2">{benefit.title}</h3>
                <p className="text-white/80">{benefit.description}</p>
              </div>
            );
          })}
        </div>

        <div className="bg-black/60 backdrop-blur-sm rounded-lg p-8">
          {step < 4 ? (
            <>
              <div className="flex justify-between mb-8">
                {[1, 2, 3].map((s) => (
                  <div
                    key={s}
                    className={`flex items-center justify-center w-8 h-8 rounded-full ${
                      s <= step ? 'bg-pink-600' : 'bg-black/40'
                    }`}
                  >
                    {s}
                  </div>
                ))}
              </div>

              <form onSubmit={handleSubmit}>
                {step === 1 && (
                  <div className="space-y-6">
                    <div>
                      <label className="block text-white/80 mb-2">Full Name</label>
                      <input
                        type="text"
                        className="w-full p-3 rounded-lg bg-black/40 border border-pink-500/30 text-white focus:outline-none focus:border-pink-500"
                        value={formData.name}
                        onChange={(e) => setFormData({...formData, name: e.target.value})}
                        required
                      />
                    </div>
                    <div>
                      <label className="block text-white/80 mb-2">Email</label>
                      <input
                        type="email"
                        className="w-full p-3 rounded-lg bg-black/40 border border-pink-500/30 text-white focus:outline-none focus:border-pink-500"
                        value={formData.email}
                        onChange={(e) => setFormData({...formData, email: e.target.value})}
                        required
                      />
                    </div>
                    <div>
                      <label className="block text-white/80 mb-2">Phone</label>
                      <input
                        type="tel"
                        className="w-full p-3 rounded-lg bg-black/40 border border-pink-500/30 text-white focus:outline-none focus:border-pink-500"
                        value={formData.phone}
                        onChange={(e) => setFormData({...formData, phone: e.target.value})}
                        required
                      />
                    </div>
                  </div>
                )}

                {step === 2 && (
                  <div className="space-y-6">
                    <div>
                      <label className="block text-white/80 mb-2">Years of Experience</label>
                      <input
                        type="number"
                        className="w-full p-3 rounded-lg bg-black/40 border border-pink-500/30 text-white focus:outline-none focus:border-pink-500"
                        value={formData.experience}
                        onChange={(e) => setFormData({...formData, experience: e.target.value})}
                        required
                      />
                    </div>
                    <div>
                      <label className="block text-white/80 mb-2">Specialties</label>
                      <textarea
                        className="w-full p-3 rounded-lg bg-black/40 border border-pink-500/30 text-white focus:outline-none focus:border-pink-500"
                        rows={4}
                        placeholder="List your areas of expertise"
                        value={formData.specialties}
                        onChange={(e) => setFormData({...formData, specialties: e.target.value})}
                        required
                      />
                    </div>
                  </div>
                )}

                {step === 3 && (
                  <div className="space-y-6">
                    <div>
                      <label className="block text-white/80 mb-2">About You</label>
                      <textarea
                        className="w-full p-3 rounded-lg bg-black/40 border border-pink-500/30 text-white focus:outline-none focus:border-pink-500"
                        rows={6}
                        placeholder="Tell us about your journey and approach"
                        value={formData.about}
                        onChange={(e) => setFormData({...formData, about: e.target.value})}
                        required
                      />
                    </div>
                    <div>
                      <label className="block text-white/80 mb-2">Availability</label>
                      <input
                        type="text"
                        className="w-full p-3 rounded-lg bg-black/40 border border-pink-500/30 text-white focus:outline-none focus:border-pink-500"
                        placeholder="e.g., Weekdays 9AM-5PM EST"
                        value={formData.availability}
                        onChange={(e) => setFormData({...formData, availability: e.target.value})}
                        required
                      />
                    </div>
                    <div>
                      <label className="block text-white/80 mb-2">Professional References</label>
                      <textarea
                        className="w-full p-3 rounded-lg bg-black/40 border border-pink-500/30 text-white focus:outline-none focus:border-pink-500"
                        rows={4}
                        placeholder="List any professional references or certifications"
                        value={formData.references}
                        onChange={(e) => setFormData({...formData, references: e.target.value})}
                      />
                    </div>
                  </div>
                )}

                <div className="flex justify-between mt-8">
                  {step > 1 && (
                    <button
                      type="button"
                      onClick={() => setStep(step - 1)}
                      className="px-6 py-2 bg-black/40 rounded-lg hover:bg-black/60"
                    >
                      Back
                    </button>
                  )}
                  <button
                    type={step === 3 ? 'submit' : 'button'}
                    onClick={() => step < 3 && setStep(step + 1)}
                    className="btn-primary"
                  >
                    {step === 3 ? 'Submit Application' : 'Next'}
                  </button>
                </div>
              </form>
            </>
          ) : (
            <div className="text-center">
              <CheckCircle size={64} className="text-pink-500 mx-auto mb-6" />
              <h3 className="text-2xl mb-4">Application Submitted!</h3>
              <p className="text-white/80 mb-6">
                Thank you for applying to join our community. We'll review your application and get back to you within 2-3 business days.
              </p>
              <Link to="/" className="btn-primary inline-block">
                Return Home
              </Link>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Apply;