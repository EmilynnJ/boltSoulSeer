import { create } from 'zustand';
import { ThemeConfig, ContentConfig, defaultTheme, useConfig } from '../lib/config';

interface ConfigState {
  theme: ThemeConfig;
  content: ContentConfig | null;
  isLoading: boolean;
  error: string | null;
  loadConfig: () => Promise<void>;
  updateTheme: (theme: Partial<ThemeConfig>) => Promise<void>;
  updateContent: (content: Partial<ContentConfig>) => Promise<void>;
}

export const useConfigStore = create<ConfigState>((set) => {
  const config = useConfig();

  return {
    theme: defaultTheme,
    content: null,
    isLoading: false,
    error: null,

    loadConfig: async () => {
      try {
        set({ isLoading: true, error: null });
        const { theme, content } = await config.loadConfig();
        set({ theme, content, isLoading: false });
      } catch (error) {
        set({ error: 'Failed to load configuration', isLoading: false });
      }
    },

    updateTheme: async (theme: Partial<ThemeConfig>) => {
      try {
        set({ isLoading: true, error: null });
        await config.updateTheme(theme);
        set((state) => ({
          theme: { ...state.theme, ...theme },
          isLoading: false
        }));
      } catch (error) {
        set({ error: 'Failed to update theme', isLoading: false });
      }
    },

    updateContent: async (content: Partial<ContentConfig>) => {
      try {
        set({ isLoading: true, error: null });
        await config.updateContent(content);
        set((state) => ({
          content: state.content ? { ...state.content, ...content } : content,
          isLoading: false
        }));
      } catch (error) {
        set({ error: 'Failed to update content', isLoading: false });
      }
    }
  };
});

// Initialize config on app start
useConfigStore.getState().loadConfig();