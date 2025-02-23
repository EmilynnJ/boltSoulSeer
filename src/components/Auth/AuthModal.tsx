import React, { useState } from 'react';
import { X, Mail, Lock, Eye, EyeOff } from 'lucide-react';
import { useAuthStore } from '../../store/authStore';
import { Link } from 'react-router-dom';
import { supabase } from '../../lib/supabase';

interface AuthModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const AuthModal: React.FC<AuthModalProps> = ({ isOpen, onClose }) => {
  const [isLogin, setIsLogin] = useState(true);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [resetPassword, setResetPassword] = useState(false);
  const [resetSent, setResetSent] = useState(false);
  const { signIn, signUp } = useAuthStore();

  if (!isOpen) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      if (resetPassword) {
        const { error } = await supabase.auth.resetPasswordForEmail(email, {
          redirectTo: `${window.location.origin}/reset-password`,
        });
        if (error) throw error;
        setResetSent(true);
      } else {
        if (isLogin) {
          await signIn(email, password);
        } else {
          await signUp(email, password, 'client');
        }
        onClose();
        // Clear form
        setEmail('');
        setPassword('');
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An error occurred');
    } finally {
      setLoading(false);
    }
  };

  const renderResetPassword = () => (
    <>
      <div className="text-center mb-8">
        <h2 className="text-4xl mb-2">Reset Password</h2>
        <p className="text-white/60">
          {resetSent 
            ? 'Check your email for password reset instructions'
            : 'Enter your email to receive password reset instructions'
          }
        </p>
      </div>

      {!resetSent && (
        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label className="block text-white/80 mb-2">Email</label>
            <div className="relative">
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full p-3 pl-10 rounded-lg bg-black/40 border border-pink-500/30 text-white placeholder-white/50 focus:outline-none focus:border-pink-500"
                placeholder="Enter your email"
                required
              />
              <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 text-white/50" size={18} />
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full btn-primary py-3 relative"
          >
            {loading ? (
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="w-6 h-6 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
              </div>
            ) : (
              'Send Reset Instructions'
            )}
          </button>
        </form>
      )}

      <button
        onClick={() => {
          setResetPassword(false);
          setResetSent(false);
        }}
        className="text-pink-500 hover:text-pink-400 mt-4 block w-full text-center"
      >
        Back to Sign In
      </button>
    </>
  );

  const renderAuthForm = () => (
    <>
      <div className="text-center mb-8">
        <h2 className="text-4xl mb-2">
          {isLogin ? 'Welcome Back' : 'Join SoulSeer'}
        </h2>
        <p className="text-white/60">
          {isLogin 
            ? 'Sign in to continue your spiritual journey'
            : 'Create an account to begin your spiritual journey'
          }
        </p>
      </div>

      {error && (
        <div className="bg-red-500/20 border border-red-500 text-red-500 p-4 rounded-lg mb-6">
          {error}
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-6">
        <div>
          <label className="block text-white/80 mb-2">Email</label>
          <div className="relative">
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full p-3 pl-10 rounded-lg bg-black/40 border border-pink-500/30 text-white placeholder-white/50 focus:outline-none focus:border-pink-500"
              placeholder="Enter your email"
              required
            />
            <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 text-white/50" size={18} />
          </div>
        </div>

        <div>
          <label className="block text-white/80 mb-2">Password</label>
          <div className="relative">
            <input
              type={showPassword ? 'text' : 'password'}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full p-3 pl-10 pr-10 rounded-lg bg-black/40 border border-pink-500/30 text-white placeholder-white/50 focus:outline-none focus:border-pink-500"
              placeholder="Enter your password"
              required
            />
            <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 text-white/50" size={18} />
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute right-3 top-1/2 transform -translate-y-1/2 text-white/50 hover:text-white"
            >
              {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
            </button>
          </div>
          {isLogin && (
            <button
              type="button"
              onClick={() => setResetPassword(true)}
              className="text-pink-500 hover:text-pink-400 text-sm mt-2"
            >
              Forgot password?
            </button>
          )}
        </div>

        <button
          type="submit"
          disabled={loading}
          className="w-full btn-primary py-3 relative"
        >
          {loading ? (
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="w-6 h-6 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
            </div>
          ) : (
            isLogin ? 'Sign In' : 'Create Account'
          )}
        </button>
      </form>

      <div className="text-center mt-6">
        <p className="text-white/60">
          {isLogin ? "Don't have an account? " : 'Already have an account? '}
          <button
            onClick={() => setIsLogin(!isLogin)}
            className="text-pink-500 hover:text-pink-400"
          >
            {isLogin ? 'Sign Up' : 'Sign In'}
          </button>
        </p>
        {!isLogin && (
          <p className="text-white/60 text-sm mt-4">
            Interested in becoming a reader?{' '}
            <Link to="/apply" className="text-pink-500 hover:text-pink-400" onClick={onClose}>
              Apply here
            </Link>
          </p>
        )}
      </div>
    </>
  );

  return (
    <div className="fixed inset-0 z-[9999] flex items-center justify-center">
      <div 
        className="fixed inset-0 bg-black/50 backdrop-blur-sm" 
        onClick={onClose}
      />
      <div className="relative w-full max-w-md mx-4">
        <div className="relative bg-black/80 rounded-lg p-8">
          <button
            onClick={onClose}
            className="absolute top-4 right-4 text-white/60 hover:text-white transition-colors"
          >
            <X size={24} />
          </button>

          {resetPassword ? renderResetPassword() : renderAuthForm()}
        </div>
      </div>
    </div>
  );
};

export default AuthModal;