import React, { createContext, useContext, useEffect } from 'react';
import { useConfigStore } from '../store/configStore';

const ThemeContext = createContext(null);

export const ThemeProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { theme } = useConfigStore();

  useEffect(() => {
    // Apply theme to root element
    const root = document.documentElement;
    
    // Apply colors
    root.style.setProperty('--color-primary', theme.colors.primary);
    root.style.setProperty('--color-secondary', theme.colors.secondary);
    root.style.setProperty('--color-accent', theme.colors.accent);
    root.style.setProperty('--color-background', theme.colors.background);
    root.style.setProperty('--color-text', theme.colors.text);

    // Apply fonts
    root.style.setProperty('--font-heading', theme.fonts.heading);
    root.style.setProperty('--font-body', theme.fonts.body);

    // Apply effects
    root.classList.toggle('effects-glow', theme.effects.enableGlow);
    root.classList.toggle('effects-animate', theme.effects.enableAnimations);
    root.setAttribute('data-background', theme.effects.backgroundStyle);
  }, [theme]);

  return (
    <ThemeContext.Provider value={null}>
      {children}
    </ThemeContext.Provider>
  );
};