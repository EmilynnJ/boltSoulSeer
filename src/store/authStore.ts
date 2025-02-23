import { create } from 'zustand';
import { User } from '@supabase/supabase-js';
import { supabase } from '../lib/supabase';

interface AuthState {
  user: User | null;
  loading: boolean;
  error: string | null;
  isAdmin: boolean;
  setUser: (user: User | null) => void;
  signIn: (email: string, password: string) => Promise<void>;
  signUp: (email: string, password: string, userType: 'client' | 'reader') => Promise<void>;
  signOut: () => Promise<void>;
  checkSession: () => Promise<void>;
  checkAdminStatus: (userId: string) => Promise<boolean>;
}

export const useAuthStore = create<AuthState>((set, get) => ({
  user: null,
  loading: false,
  error: null,
  isAdmin: false,

  setUser: (user) => set({ user }),

  signIn: async (email, password) => {
    try {
      set({ loading: true, error: null });
      const { data, error } = await supabase.auth.signInWithPassword({
        email,
        password,
      });
      
      if (error) throw error;
      if (!data.user) throw new Error('No user returned from sign in');
      
      // Check admin status
      const isAdmin = await get().checkAdminStatus(data.user.id);
      
      set({ user: data.user, isAdmin });
    } catch (error) {
      console.error('Sign in error:', error);
      set({ error: error instanceof Error ? error.message : 'Failed to sign in' });
      throw error;
    } finally {
      set({ loading: false });
    }
  },

  signUp: async (email, password, userType) => {
    if (userType === 'reader') {
      throw new Error('Reader registration is by application only. Please apply through the reader application form.');
    }

    try {
      set({ loading: true, error: null });
      const { data, error } = await supabase.auth.signUp({
        email,
        password,
        options: {
          data: {
            user_type: userType,
          },
        }
      });

      if (error) throw error;
      if (!data.user) throw new Error('No user returned from sign up');

      // Check admin status
      const isAdmin = await get().checkAdminStatus(data.user.id);

      set({ user: data.user, isAdmin });
    } catch (error) {
      console.error('Sign up error:', error);
      set({ error: error instanceof Error ? error.message : 'Failed to sign up' });
      throw error;
    } finally {
      set({ loading: false });
    }
  },

  signOut: async () => {
    try {
      set({ loading: true, error: null });
      const { error } = await supabase.auth.signOut();
      if (error) throw error;
      set({ user: null, isAdmin: false });
    } catch (error) {
      console.error('Sign out error:', error);
      set({ error: error instanceof Error ? error.message : 'Failed to sign out' });
      throw error;
    } finally {
      set({ loading: false });
    }
  },

  checkSession: async () => {
    try {
      set({ loading: true });
      const { data: { session }, error } = await supabase.auth.getSession();
      
      if (error) throw error;
      if (session?.user) {
        // Check admin status
        const isAdmin = await get().checkAdminStatus(session.user.id);
        set({ user: session.user, isAdmin });
      }
    } catch (error) {
      console.error('Session check error:', error);
      set({ error: error instanceof Error ? error.message : 'Failed to check session' });
    } finally {
      set({ loading: false });
    }
  },

  checkAdminStatus: async (userId: string) => {
    try {
      const { data, error } = await supabase
        .from('admin_users')
        .select('user_id')
        .eq('user_id', userId)
        .single();

      if (error) throw error;
      return !!data;
    } catch (error) {
      console.error('Admin check error:', error);
      return false;
    }
  }
}));

// Initialize session check
useAuthStore.getState().checkSession();

// Set up auth state change listener
supabase.auth.onAuthStateChange(async (event, session) => {
  if (session?.user) {
    const isAdmin = await useAuthStore.getState().checkAdminStatus(session.user.id);
    useAuthStore.setState({ user: session.user, isAdmin });
  } else {
    useAuthStore.setState({ user: null, isAdmin: false });
  }
});