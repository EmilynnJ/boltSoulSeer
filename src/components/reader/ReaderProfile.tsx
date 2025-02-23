import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { Star, Clock, Award, Users, ArrowLeft } from 'lucide-react';
import { supabase } from '../../lib/supabase';
import type { ReaderProfile as ReaderProfileType } from '../../types/reader';
import ReaderCard from './ReaderCard';

const ReaderProfile: React.FC = () => {
  const { readerId } = useParams<{ readerId: string }>();
  const [reader, setReader] = useState<ReaderProfileType | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchReader = async () => {
      try {
        const { data, error } = await supabase
          .from('user_profiles')
          .select(`
            id,
            display_name,
            bio,
            avatar_url,
            reader_stats (
              rating,
              reviews_count,
              total_readings,
              experience_years
            ),
            reader_specialties (
              specialty,
              price_per_minute
            ),
            reader_skills (
              skill
            )
          `)
          .eq('id', readerId)
          .eq('user_type', 'reader')
          .single();

        if (error) throw error;

        if (data) {
          setReader({
            id: data.id,
            displayName: data.display_name,
            specialty: data.reader_specialties[0]?.specialty || 'General Readings',
            experience: `${data.reader_stats.experience_years}+ years`,
            rating: data.reader_stats.rating,
            reviews: data.reader_stats.reviews_count,
            price: data.reader_specialties[0]?.price_per_minute || 3.99,
            status: 'online',
            description: data.bio,
            skills: data.reader_skills.map(s => s.skill),
            imageUrl: data.avatar_url || `https://api.dicebear.com/7.x/avatars/svg?seed=${data.id}`
          });
        }
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Failed to load reader profile');
      } finally {
        setLoading(false);
      }
    };

    if (readerId) {
      fetchReader();
    }
  }, [readerId]);

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="w-16 h-16 border-4 border-pink-500/30 border-t-pink-500 rounded-full animate-spin"></div>
      </div>
    );
  }

  if (error || !reader) {
    return (
      <div className="container mx-auto px-4 py-8 text-center">
        <p className="text-red-500">{error || 'Reader not found'}</p>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="max-w-4xl mx-auto">
        <button
          onClick={() => window.history.back()}
          className="flex items-center gap-2 text-white/60 hover:text-white mb-8"
        >
          <ArrowLeft size={20} />
          <span>Back to Readers</span>
        </button>

        <div className="grid md:grid-cols-2 gap-8">
          <ReaderCard reader={reader} showActions={false} />

          <div className="space-y-6">
            <div className="bg-black/60 backdrop-blur-sm rounded-lg p-6">
              <h2 className="text-2xl mb-4">Stats & Achievements</h2>
              <div className="grid grid-cols-2 gap-4">
                <div className="p-4 bg-black/40 rounded-lg">
                  <Star className="text-yellow-500 mb-2" size={24} />
                  <p className="text-2xl">{reader.rating}</p>
                  <p className="text-white/60">Rating</p>
                </div>
                <div className="p-4 bg-black/40 rounded-lg">
                  <Users className="text-pink-500 mb-2" size={24} />
                  <p className="text-2xl">{reader.reviews}</p>
                  <p className="text-white/60">Reviews</p>
                </div>
                <div className="p-4 bg-black/40 rounded-lg">
                  <Clock className="text-pink-500 mb-2" size={24} />
                  <p className="text-2xl">{reader.experience}</p>
                  <p className="text-white/60">Experience</p>
                </div>
                <div className="p-4 bg-black/40 rounded-lg">
                  <Award className="text-yellow-500 mb-2" size={24} />
                  <p className="text-2xl">Top 10%</p>
                  <p className="text-white/60">Rank</p>
                </div>
              </div>
            </div>

            <div className="bg-black/60 backdrop-blur-sm rounded-lg p-6">
              <h2 className="text-2xl mb-4">Reading Options</h2>
              <div className="space-y-4">
                <div className="flex justify-between items-center p-4 bg-black/40 rounded-lg">
                  <div>
                    <p className="font-semibold">Chat Reading</p>
                    <p className="text-white/60">Text-based guidance</p>
                  </div>
                  <p className="text-pink-500">${reader.price}/min</p>
                </div>
                <div className="flex justify-between items-center p-4 bg-black/40 rounded-lg">
                  <div>
                    <p className="font-semibold">Voice Call</p>
                    <p className="text-white/60">Audio guidance</p>
                  </div>
                  <p className="text-pink-500">${reader.price}/min</p>
                </div>
                <div className="flex justify-between items-center p-4 bg-black/40 rounded-lg">
                  <div>
                    <p className="font-semibold">Video Call</p>
                    <p className="text-white/60">Face-to-face reading</p>
                  </div>
                  <p className="text-pink-500">${reader.price}/min</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ReaderProfile;