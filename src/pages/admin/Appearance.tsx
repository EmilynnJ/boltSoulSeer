import React, { useState } from 'react';
import { useConfigStore } from '../../store/configStore';
import { Eye, Palette, Type, Sparkles } from 'lucide-react';

const Appearance = () => {
  const { theme, updateTheme } = useConfigStore();
  const [localTheme, setLocalTheme] = useState(theme);

  const handleSave = async () => {
    await updateTheme(localTheme);
  };

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-5xl text-center mb-12">Appearance Settings</h1>

      <div className="max-w-4xl mx-auto">
        <div className="bg-black/60 backdrop-blur-sm rounded-lg p-8 space-y-8">
          {/* Colors */}
          <div>
            <div className="flex items-center gap-4 mb-6">
              <Palette size={24} className="text-pink-500" />
              <h2 className="text-2xl">Colors</h2>
            </div>
            
            <div className="grid md:grid-cols-2 gap-6">
              {Object.entries(localTheme.colors).map(([key, value]) => (
                <div key={key}>
                  <label className="block text-white/80 mb-2 capitalize">
                    {key} Color
                  </label>
                  <div className="flex gap-4">
                    <input
                      type="color"
                      value={value}
                      onChange={(e) => setLocalTheme({
                        ...localTheme,
                        colors: { ...localTheme.colors, [key]: e.target.value }
                      })}
                      className="w-12 h-12 rounded cursor-pointer"
                    />
                    <input
                      type="text"
                      value={value}
                      onChange={(e) => setLocalTheme({
                        ...localTheme,
                        colors: { ...localTheme.colors, [key]: e.target.value }
                      })}
                      className="flex-1 p-3 rounded-lg bg-black/40 border border-pink-500/30 text-white"
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Fonts */}
          <div>
            <div className="flex items-center gap-4 mb-6">
              <Type size={24} className="text-pink-500" />
              <h2 className="text-2xl">Typography</h2>
            </div>
            
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <label className="block text-white/80 mb-2">Heading Font</label>
                <select
                  value={localTheme.fonts.heading}
                  onChange={(e) => setLocalTheme({
                    ...localTheme,
                    fonts: { ...localTheme.fonts, heading: e.target.value }
                  })}
                  className="w-full p-3 rounded-lg bg-black/40 border border-pink-500/30 text-white"
                >
                  <option value="Alex Brush">Alex Brush</option>
                  <option value="Playfair Display">Playfair Display</option>
                  {/* Add more font options */}
                </select>
              </div>
              
              <div>
                <label className="block text-white/80 mb-2">Body Font</label>
                <select
                  value={localTheme.fonts.body}
                  onChange={(e) => setLocalTheme({
                    ...localTheme,
                    fonts: { ...localTheme.fonts, body: e.target.value }
                  })}
                  className="w-full p-3 rounded-lg bg-black/40 border border-pink-500/30 text-white"
                >
                  <option value="Playfair Display">Playfair Display</option>
                  <option value="system-ui">System UI</option>
                  {/* Add more font options */}
                </select>
              </div>
            </div>
          </div>

          {/* Effects */}
          <div>
            <div className="flex items-center gap-4 mb-6">
              <Sparkles size={24} className="text-pink-500" />
              <h2 className="text-2xl">Effects</h2>
            </div>
            
            <div className="space-y-4">
              <div className="flex items-center gap-4">
                <input
                  type="checkbox"
                  id="enableGlow"
                  checked={localTheme.effects.enableGlow}
                  onChange={(e) => setLocalTheme({
                    ...localTheme,
                    effects: { ...localTheme.effects, enableGlow: e.target.checked }
                  })}
                  className="w-5 h-5 rounded"
                />
                <label htmlFor="enableGlow" className="text-white/80">
                  Enable Glow Effects
                </label>
              </div>

              <div className="flex items-center gap-4">
                <input
                  type="checkbox"
                  id="enableAnimations"
                  checked={localTheme.effects.enableAnimations}
                  onChange={(e) => setLocalTheme({
                    ...localTheme,
                    effects: { ...localTheme.effects, enableAnimations: e.target.checked }
                  })}
                  className="w-5 h-5 rounded"
                />
                <label htmlFor="enableAnimations" className="text-white/80">
                  Enable Animations
                </label>
              </div>

              <div>
                <label className="block text-white/80 mb-2">Background Style</label>
                <select
                  value={localTheme.effects.backgroundStyle}
                  onChange={(e) => setLocalTheme({
                    ...localTheme,
                    effects: { ...localTheme.effects, backgroundStyle: e.target.value as any }
                  })}
                  className="w-full p-3 rounded-lg bg-black/40 border border-pink-500/30 text-white"
                >
                  <option value="nebula">Mystical Nebula</option>
                  <option value="stars">Starry Night</option>
                  <option value="minimal">Minimal</option>
                </select>
              </div>
            </div>
          </div>

          {/* Preview */}
          <div>
            <div className="flex items-center gap-4 mb-6">
              <Eye size={24} className="text-pink-500" />
              <h2 className="text-2xl">Preview</h2>
            </div>
            
            <div className="bg-black/40 rounded-lg p-6">
              <h3 className="text-3xl mb-4" style={{ fontFamily: localTheme.fonts.heading, color: localTheme.colors.primary }}>
                Sample Heading
              </h3>
              <p className="mb-4" style={{ fontFamily: localTheme.fonts.body, color: localTheme.colors.text }}>
                This is how your content will look with the current theme settings.
              </p>
              <button
                className="px-6 py-2 rounded-lg"
                style={{
                  backgroundColor: localTheme.colors.secondary,
                  color: localTheme.colors.text
                }}
              >
                Sample Button
              </button>
            </div>
          </div>

          <div className="flex justify-end gap-4">
            <button
              onClick={() => setLocalTheme(theme)}
              className="px-6 py-2 bg-black/40 rounded-lg hover:bg-black/60"
            >
              Reset
            </button>
            <button
              onClick={handleSave}
              className="btn-primary"
            >
              Save Changes
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Appearance;