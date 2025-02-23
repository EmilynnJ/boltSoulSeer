import { supabase } from './supabase';

export interface ThemeConfig {
  colors: {
    primary: string;
    secondary: string;
    accent: string;
    background: string;
    text: string;
  };
  fonts: {
    heading: string;
    body: string;
  };
  effects: {
    enableGlow: boolean;
    enableAnimations: boolean;
    backgroundStyle: 'nebula' | 'stars' | 'minimal';
  };
}

export interface ContentConfig {
  home: {
    title: string;
    subtitle: string;
    ctaText: string;
    features: Array<{
      title: string;
      description: string;
    }>;
  };
  about: {
    title: string;
    content: string;
    founderMessage: string;
  };
  readings: {
    title: string;
    description: string;
    types: Array<{
      name: string;
      description: string;
      price: number;
    }>;
  };
  // Add more sections as needed
}

export const defaultTheme: ThemeConfig = {
  colors: {
    primary: '#ff69b4',
    secondary: '#e660a3',
    accent: '#cc5692',
    background: '#000000',
    text: '#ffffff'
  },
  fonts: {
    heading: 'Alex Brush',
    body: 'Playfair Display'
  },
  effects: {
    enableGlow: true,
    enableAnimations: true,
    backgroundStyle: 'nebula'
  }
};

export const useConfig = () => {
  const loadConfig = async () => {
    const { data: theme } = await supabase
      .from('config')
      .select('*')
      .eq('type', 'theme')
      .single();

    const { data: content } = await supabase
      .from('config')
      .select('*')
      .eq('type', 'content')
      .single();

    return {
      theme: theme?.settings as ThemeConfig || defaultTheme,
      content: content?.settings as ContentConfig
    };
  };

  const updateTheme = async (theme: Partial<ThemeConfig>) => {
    const { error } = await supabase
      .from('config')
      .upsert({
        type: 'theme',
        settings: theme,
        updated_at: new Date()
      });

    if (error) throw error;
  };

  const updateContent = async (content: Partial<ContentConfig>) => {
    const { error } = await supabase
      .from('config')
      .upsert({
        type: 'content',
        settings: content,
        updated_at: new Date()
      });

    if (error) throw error;
  };

  return {
    loadConfig,
    updateTheme,
    updateContent
  };
};