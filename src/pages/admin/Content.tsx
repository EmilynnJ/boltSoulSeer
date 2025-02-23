import React, { useState } from 'react';
import { useConfigStore } from '../../store/configStore';
import { Edit, Save, RefreshCw } from 'lucide-react';

const Content = () => {
  const { content, updateContent } = useConfigStore();
  const [localContent, setLocalContent] = useState(content);
  const [editingSection, setEditingSection] = useState<string | null>(null);

  const handleSave = async (section: string) => {
    await updateContent({ [section]: localContent[section] });
    setEditingSection(null);
  };

  const sections = [
    {
      id: 'home',
      title: 'Home Page',
      fields: ['title', 'subtitle', 'ctaText']
    },
    {
      id: 'about',
      title: 'About Page',
      fields: ['title', 'content', 'founderMessage']
    },
    {
      id: 'readings',
      title: 'Readings Page',
      fields: ['title', 'description']
    }
  ];

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-5xl text-center mb-12">Content Management</h1>

      <div className="max-w-4xl mx-auto">
        {sections.map((section) => (
          <div key={section.id} className="bg-black/60 backdrop-blur-sm rounded-lg p-8 mb-8">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl">{section.title}</h2>
              <div className="flex gap-2">
                {editingSection === section.id ? (
                  <>
                    <button
                      onClick={() => {
                        setLocalContent(content);
                        setEditingSection(null);
                      }}
                      className="p-2 rounded-lg bg-black/40 hover:bg-black/60"
                    >
                      <RefreshCw size={20} />
                    </button>
                    <button
                      onClick={() => handleSave(section.id)}
                      className="p-2 rounded-lg bg-pink-600 hover:bg-pink-700"
                    >
                      <Save size={20} />
                    </button>
                  </>
                ) : (
                  <button
                    onClick={() => setEditingSection(section.id)}
                    className="p-2 rounded-lg bg-black/40 hover:bg-black/60"
                  >
                    <Edit size={20} />
                  </button>
                )}
              </div>
            </div>

            <div className="space-y-4">
              {section.fields.map((field) => (
                <div key={field}>
                  <label className="block text-white/80 mb-2 capitalize">
                    {field.replace(/([A-Z])/g, ' $1').trim()}
                  </label>
                  {field === 'content' || field === 'founderMessage' ? (
                    <textarea
                      value={localContent[section.id][field]}
                      onChange={(e) => setLocalContent({
                        ...localContent,
                        [section.id]: {
                          ...localContent[section.id],
                          [field]: e.target.value
                        }
                      })}
                      disabled={editingSection !== section.id}
                      rows={6}
                      className="w-full p-3 rounded-lg bg-black/40 border border-pink-500/30 text-white focus:outline-none focus:border-pink-500"
                    />
                  ) : (
                    <input
                      type="text"
                      value={localContent[section.id][field]}
                      onChange={(e) => setLocalContent({
                        ...localContent,
                        [section.id]: {
                          ...localContent[section.id],
                          [field]: e.target.value
                        }
                      })}
                      disabled={editingSection !== section.id}
                      className="w-full p-3 rounded-lg bg-black/40 border border-pink-500/30 text-white focus:outline-none focus:border-pink-500"
                    />
                  )}
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Content;