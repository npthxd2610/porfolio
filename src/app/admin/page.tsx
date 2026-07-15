'use client';

import { useState, useEffect, useRef } from 'react';
import { useConfig, ConfigData } from '@/components/ConfigProvider';
import { CardWrapper } from '@/components/CardWrapper';
import { motion, Reorder } from 'framer-motion';
import Image from 'next/image';
import { Save, LogIn, LogOut, CheckCircle2, Upload, Loader2, Music, LayoutDashboard, Palette, User, Layers, Share2, PlaySquare, Settings, HelpCircle, Search, Bell } from 'lucide-react';
import { AppearanceTab } from './AppearanceTab';

export default function AdminPage() {
  const { config, refreshConfig } = useConfig();
  
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [password, setPassword] = useState('');
  
  const [formData, setFormData] = useState<ConfigData | null>(null);
  
  const [isSaving, setIsSaving] = useState(false);
  const [saveSuccess, setSaveSuccess] = useState(false);
  const [error, setError] = useState('');

  // Tabs: 0 = Appearance, 1 = Profile, 2 = Socials, 3 = Custom Cards, 4 = Playlist
  const [activeTab, setActiveTab] = useState(0);
  const [isUploading, setIsUploading] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleUploadClick = () => {
    fileInputRef.current?.click();
  };

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files || files.length === 0) return;

    setIsUploading(true);
    const uploadData = new FormData();
    uploadData.append('file', files[0]);

    try {
      const res = await fetch('/api/music', {
        method: 'POST',
        body: uploadData,
      });
      const data = await res.json();
      
      if (data.success && data.isAudio && data.track) {
        setFormData(prev => {
          if (!prev) return prev;
          return {
            ...prev,
            playlist: [...(prev.playlist || []), data.track]
          };
        });
        alert('Track uploaded successfully!');
      }
    } catch (err) {
      console.error('Upload failed', err);
      alert('Upload failed.');
    } finally {
      setIsUploading(false);
      if (fileInputRef.current) fileInputRef.current.value = '';
    }
  };

  const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>, trackId: string) => {
    const files = e.target.files;
    if (!files || files.length === 0) return;

    const uploadData = new FormData();
    uploadData.append('file', files[0]);

    try {
      const res = await fetch('/api/music', {
        method: 'POST',
        body: uploadData,
      });
      const data = await res.json();
      
      if (data.success && !data.isAudio && data.url) {
        setFormData(prev => {
          if (!prev) return prev;
          const updated = [...prev.playlist];
          const idx = updated.findIndex(t => t.id === trackId);
          if (idx !== -1) {
            updated[idx].albumArtUrl = data.url;
          }
          return { ...prev, playlist: updated };
        });
      }
    } catch (err) {
      console.error('Image upload failed', err);
      alert('Image upload failed.');
    }
  };

  useEffect(() => {
    if (config) {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setFormData(config);
    }
  }, [config]);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    // Verify password by attempting to save the exact same config
    if (!config) return;
    
    try {
      const res = await fetch('/api/config', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ password, newConfig: config }),
      });
      
      if (res.ok) {
        setIsAuthenticated(true);
        setError('');
      } else {
        setError('Incorrect password');
      }
    } catch (_err) {
      setError('Failed to authenticate');
    }
  };

  const handleSave = async () => {
    if (!formData) return;
    setIsSaving(true);
    setSaveSuccess(false);
    setError('');

    try {
      const res = await fetch('/api/config', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ password, newConfig: formData }),
      });
      
      if (res.ok) {
        setSaveSuccess(true);
        await refreshConfig();
        setTimeout(() => setSaveSuccess(false), 3000);
      } else {
        setError('Failed to save changes');
      }
    } catch (_err) {
      setError('An error occurred while saving');
    } finally {
      setIsSaving(false);
    }
  };

  const updateField = (section: keyof ConfigData, field: string, value: unknown) => {
    setFormData((prev) => {
      if (!prev) return prev;
      return {
        ...prev,
        [section]: {
          ...prev[section],
          [field]: value,
        },
      };
    });
  };

  if (!isAuthenticated) {
    return (
      <main className="w-full min-h-screen flex items-center justify-center p-4 bg-[var(--m3-surface)] text-[var(--m3-on-surface)]">
        <CardWrapper delay={0} className="w-full max-w-sm">
          <div className="flex flex-col items-center gap-6 p-8 bg-[var(--m3-surface-container)] rounded-[28px] border border-[var(--m3-outline-variant)] shadow-[var(--elevation-2)]">
            <div className="w-16 h-16 rounded-full flex items-center justify-center bg-[var(--m3-primary-container)] text-[var(--m3-on-primary-container)]">
              <LogIn size={32} />
            </div>
            <div className="text-center">
              <h1 className="m3-headline-small">Admin Access</h1>
              <p className="m3-body-medium text-[var(--m3-on-surface-variant)] mt-1">Enter your master password</p>
            </div>
            
            <form onSubmit={handleLogin} className="w-full flex flex-col gap-4">
              <input 
                type="password" 
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Password"
                className="w-full p-4 rounded-xl outline-none transition-colors border m3-body-large"
                style={{ 
                  backgroundColor: 'var(--m3-surface-container-highest)',
                  color: 'var(--m3-on-surface)',
                  borderColor: error ? 'var(--m3-error)' : 'var(--m3-outline-variant)'
                }}
              />
              {error && <p className="m3-body-small text-[var(--m3-error)]">{error}</p>}
              <button 
                type="submit"
                className="w-full py-4 rounded-full font-medium transition-transform active:scale-95 m3-state-layer m3-button-filled flex justify-center items-center gap-2"
              >
                Unlock Dashboard
              </button>
            </form>
          </div>
        </CardWrapper>
      </main>
    );
  }

  if (!formData) return null;

  const menuItems = [
    { name: 'Tùy chỉnh', icon: Palette, tabIndex: 0 },
    { name: 'Liên kết', icon: Share2, tabIndex: 1 },
    { name: 'Tech Stack', icon: Layers, tabIndex: 3 },
    { name: 'Custom Cards', icon: PlaySquare, tabIndex: 4 },
    { name: 'Playlist', icon: Music, tabIndex: 5 },
  ];

  return (
    <div className="flex h-screen w-full overflow-hidden" style={{ backgroundColor: 'var(--m3-surface)', color: 'var(--m3-on-surface)' }}>
      {/* Sidebar */}
      <aside className="w-64 flex-shrink-0 flex flex-col border-r border-[var(--m3-outline-variant)] bg-[var(--m3-surface-container-low)] relative z-20 hidden md:flex">
        <div className="p-6 flex items-center gap-3">
          <div className="w-8 h-8 rounded-full bg-[var(--m3-primary)] flex items-center justify-center text-[var(--m3-on-primary)] font-bold text-xl">
            A
          </div>
          <span className="m3-title-large font-bold">Adminzo</span>
        </div>

        <div className="flex-1 overflow-y-auto px-4 py-2 flex flex-col gap-1">
          <p className="m3-label-small opacity-50 px-2 py-2 font-bold tracking-wider uppercase">Menu</p>
          {menuItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.tabIndex;
            return (
              <button
                key={item.name}
                onClick={() => setActiveTab(item.tabIndex)}
                className={`flex items-center gap-3 px-4 py-3 rounded-full m3-label-large transition-colors ${
                  isActive 
                    ? 'bg-[var(--m3-secondary-container)] text-[var(--m3-on-secondary-container)]' 
                    : 'text-[var(--m3-on-surface-variant)] hover:bg-[var(--m3-surface-container-high)] m3-state-layer'
                }`}
              >
                <Icon size={18} />
                {item.name}
              </button>
            );
          })}

          <p className="m3-label-small opacity-50 px-2 py-2 mt-6 font-bold tracking-wider uppercase">General</p>
          <button onClick={() => setIsAuthenticated(false)} className="flex items-center gap-3 px-4 py-3 rounded-full m3-label-large text-[var(--m3-on-surface-variant)] hover:bg-[var(--m3-surface-container-high)] transition-colors text-[var(--m3-error)] m3-state-layer">
            <LogOut size={18} />
            Logout
          </button>
        </div>

        {/* ThemeToggle section removed */}
      </aside>

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
        
        {/* Top Header */}
        <header className="h-20 border-b border-[var(--m3-outline-variant)] bg-[var(--m3-surface)] flex items-center justify-between px-4 sm:px-8 flex-shrink-0 relative z-10">
          <div className="flex items-center gap-3 hidden sm:flex">
            <LayoutDashboard size={20} className="text-[var(--m3-primary)]" />
            <h1 className="m3-title-medium font-bold">Dashboard</h1>
          </div>

          <div className="flex items-center gap-6">
            <button 
              onClick={handleSave}
              disabled={isSaving}
              className={`m3-button-filled flex items-center gap-2 px-6 py-2.5 rounded-xl ${saveSuccess ? 'bg-green-600 text-white' : ''}`}
            >
              {isSaving ? <Loader2 size={18} className="animate-spin" /> : saveSuccess ? <CheckCircle2 size={18} /> : <Save size={18} />}
              <span className="hidden sm:inline">{isSaving ? 'Saving...' : saveSuccess ? 'Saved' : 'Save Changes'}</span>
            </button>
            <div className="h-8 w-[1px] bg-[var(--m3-outline-variant)] hidden sm:block" />
            <div className="flex items-center gap-3">
              <div className="flex items-center gap-3 sm:ml-2">
                <img src={formData.profile.avatarUrl || "https://github.com/shadcn.png"} alt="User" className="w-10 h-10 rounded-full object-cover border border-[var(--m3-outline-variant)]" />
                <div className="flex-col hidden sm:flex">
                  <span className="m3-label-large font-bold">{formData.profile.name || "Admin"}</span>
                  <span className="m3-label-small opacity-70">admin@portfolio.com</span>
                </div>
              </div>
            </div>
          </div>
        </header>

        {/* Mobile Navigation */}
        <div className="md:hidden border-b border-[var(--m3-outline-variant)] bg-[var(--m3-surface-container-low)] flex overflow-x-auto custom-scrollbar px-4 py-2 gap-2 flex-shrink-0">
          {menuItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.tabIndex;
            return (
              <button
                key={item.name}
                onClick={() => setActiveTab(item.tabIndex)}
                className={`flex items-center gap-2 px-4 py-2 rounded-full m3-label-medium whitespace-nowrap transition-colors ${
                  isActive 
                    ? 'bg-[var(--m3-primary)] text-[var(--m3-on-primary)] shadow-sm' 
                    : 'text-[var(--m3-on-surface-variant)] hover:bg-[var(--m3-surface-container-high)] border border-[var(--m3-outline-variant)]'
                }`}
              >
                <Icon size={16} />
                {item.name}
              </button>
            );
          })}
        </div>

        {/* Scrollable Canvas */}
        <main className="flex-1 overflow-y-auto p-4 sm:p-8 custom-scrollbar bg-[var(--m3-surface-container-lowest)] relative">
          {error && (
            <div className="mb-6 p-4 rounded-xl m3-body-medium bg-[var(--m3-error-container)] text-[var(--m3-on-error-container)] shadow-sm">
              {error}
            </div>
          )}

          <div className="w-full pb-20 flex flex-col gap-8">
            <div className="bg-[var(--m3-surface-container)] p-6 sm:p-10 rounded-[28px] border border-[var(--m3-outline-variant)] shadow-[var(--elevation-1)] w-full min-h-[500px]">
              
              {/* Tab 0: Tùy chỉnh */}
              {activeTab === 0 && (
                <AppearanceTab formData={formData} updateField={updateField} setFormData={setFormData} />
              )}

              {/* Tab 3: Tech Stack */}
              {activeTab === 3 && (
                <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="flex flex-col gap-8">
                  <div className="flex items-center justify-between">
                    <div>
                      <h2 className="m3-title-medium">Tech Stack</h2>
                      <p className="m3-body-small opacity-70">Manage your skills and technologies</p>
                    </div>
                    <button 
                      onClick={() => {
                        setFormData(prev => {
                          if (!prev) return prev;
                          return {
                            ...prev,
                            techStack: [...(prev.techStack || []), {
                              id: Math.random().toString(36).substr(2, 9),
                              name: 'New Tech',
                              icon: 'SiReact',
                              color: 'var(--m3-on-surface)'
                            }]
                          };
                        });
                      }}
                      className="m3-button-filled flex items-center gap-2"
                    >
                      + Add Tech
                    </button>
                  </div>

                  <div className="flex flex-col gap-6">
                    {formData.techStack?.map((tech, idx) => (
                      <div key={tech.id} className="p-6 bg-[var(--m3-surface-container-high)] rounded-2xl border border-[var(--m3-outline-variant)] relative group">
                        <button 
                          type="button"
                          onClick={() => {
                            setFormData(prev => {
                              if (!prev) return prev;
                              const updated = [...prev.techStack];
                              updated.splice(idx, 1);
                              return { ...prev, techStack: updated };
                            });
                          }}
                          className="absolute top-4 right-4 w-8 h-8 flex items-center justify-center rounded-full bg-[var(--m3-error-container)] text-[var(--m3-on-error-container)] opacity-60 hover:opacity-100 transition-opacity"
                        >
                          ✕
                        </button>
                        
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                          <div className="flex flex-col gap-2">
                            <label className="m3-label-medium opacity-70">Tech Name</label>
                            <input 
                              type="text"
                              value={tech.name}
                              onChange={(e) => {
                                setFormData(prev => {
                                  if (!prev) return prev;
                                  const updated = [...prev.techStack];
                                  updated[idx].name = e.target.value;
                                  return { ...prev, techStack: updated };
                                });
                              }}
                              className="p-3 rounded-xl bg-[var(--m3-surface-container-highest)] border border-[var(--m3-outline-variant)] outline-none focus:border-[var(--m3-primary)] transition-colors"
                            />
                          </div>
                          <div className="flex flex-col gap-2">
                            <label className="m3-label-medium opacity-70">React Icon Name (e.g., SiReact)</label>
                            <input 
                              type="text"
                              value={tech.icon}
                              onChange={(e) => {
                                setFormData(prev => {
                                  if (!prev) return prev;
                                  const updated = [...prev.techStack];
                                  updated[idx].icon = e.target.value;
                                  return { ...prev, techStack: updated };
                                });
                              }}
                              className="p-3 rounded-xl bg-[var(--m3-surface-container-highest)] border border-[var(--m3-outline-variant)] outline-none focus:border-[var(--m3-primary)] transition-colors"
                            />
                          </div>
                          <div className="flex flex-col gap-2 md:col-span-2">
                            <label className="m3-label-medium opacity-70">Brand Color (Hex or CSS Var)</label>
                            <div className="flex items-center gap-4">
                              <input 
                                type="color"
                                value={tech.color.startsWith('#') ? tech.color : '#000000'}
                                onChange={(e) => {
                                  setFormData(prev => {
                                    if (!prev) return prev;
                                    const updated = [...prev.techStack];
                                    updated[idx].color = e.target.value;
                                    return { ...prev, techStack: updated };
                                  });
                                }}
                                className="w-12 h-12 rounded-lg cursor-pointer border-none p-0 outline-none"
                              />
                              <input 
                                type="text"
                                value={tech.color}
                                onChange={(e) => {
                                  setFormData(prev => {
                                    if (!prev) return prev;
                                    const updated = [...prev.techStack];
                                    updated[idx].color = e.target.value;
                                    return { ...prev, techStack: updated };
                                  });
                                }}
                                className="p-3 rounded-xl bg-[var(--m3-surface-container-highest)] border border-[var(--m3-outline-variant)] outline-none focus:border-[var(--m3-primary)] transition-colors flex-1"
                              />
                            </div>
                          </div>
                        </div>
                      </div>
                    ))}
                    
                    {(!formData.techStack || formData.techStack.length === 0) && (
                      <div className="p-8 text-center border-2 border-dashed border-[var(--m3-outline-variant)] rounded-2xl opacity-60">
                        <p className="m3-body-medium">No tech stack added yet.</p>
                      </div>
                    )}
                  </div>
                </motion.div>
              )}

              {/* Tab 1: Liên kết */}
              {activeTab === 1 && (
                <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="flex flex-col gap-6">
                  <div className="p-6 rounded-[24px] bg-[var(--m3-surface-container)] border border-[var(--m3-outline-variant)] shadow-[var(--elevation-1)] flex flex-col gap-6">
                    <h2 className="m3-title-medium border-b border-[var(--m3-outline-variant)] pb-4">Tùy chỉnh liên kết</h2>
                    
                    <button className="w-full p-3 rounded-xl bg-[var(--m3-surface-container-highest)] hover:bg-[var(--m3-surface-container-highest)] border border-[var(--m3-primary)] text-[var(--m3-on-surface)] transition-colors m3-label-large">
                      Layout 1 / 4
                    </button>
                    
                    <button 
                      onClick={() => {
                        setFormData(prev => {
                          if (!prev) return prev;
                          return {
                            ...prev,
                            socials: [...(prev.socials || []), {
                              id: Math.random().toString(36).substr(2, 9),
                              platform: 'New Platform',
                              url: 'https://...',
                              iconType: 'Link'
                            }]
                          };
                        });
                      }}
                      className="w-full p-3 rounded-xl bg-[var(--m3-surface-container)] hover:bg-[var(--m3-surface-container-high)] border border-[var(--m3-outline-variant)] text-[var(--m3-on-surface-variant)] transition-colors m3-label-large flex items-center justify-center gap-2 m3-state-layer"
                    >
                      + Add Layout 1 / 4 Link
                    </button>

                  <div className="flex flex-col gap-6">
                    {formData.socials?.map((social, idx) => (
                      <div key={social.id} className="p-6 bg-[var(--m3-surface-container-high)] rounded-2xl border border-[var(--m3-outline-variant)] relative group">
                        <button 
                          type="button"
                          onClick={(e) => {
                            e.preventDefault();
                            e.stopPropagation();
                            setFormData(prev => {
                              if (!prev) return prev;
                              const updated = [...(prev.socials || [])];
                              updated.splice(idx, 1);
                              return { ...prev, socials: updated };
                            });
                          }}
                          className="absolute top-4 right-4 w-8 h-8 flex items-center justify-center rounded-full bg-[var(--m3-error-container)] text-[var(--m3-on-error-container)] opacity-60 hover:opacity-100 transition-opacity z-50 cursor-pointer"
                        >
                          ✕
                        </button>
                        
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                          <div className="flex flex-col gap-2">
                            <label className="m3-label-medium opacity-70">Platform Name</label>
                            <input 
                              type="text"
                              value={social.platform}
                              onChange={(e) => {
                                setFormData(prev => {
                                  if (!prev) return prev;
                                  const updated = [...prev.socials];
                                  updated[idx].platform = e.target.value;
                                  return { ...prev, socials: updated };
                                });
                              }}
                              className="p-3 rounded-xl bg-[var(--m3-surface-container-highest)] border border-[var(--m3-outline-variant)] outline-none focus:border-[var(--m3-primary)] transition-colors"
                            />
                          </div>
                          <div className="flex flex-col gap-2">
                            <label className="m3-label-medium opacity-70">Lucide Icon Name</label>
                            <input 
                              type="text"
                              value={social.iconType}
                              onChange={(e) => {
                                setFormData(prev => {
                                  if (!prev) return prev;
                                  const updated = [...prev.socials];
                                  updated[idx].iconType = e.target.value;
                                  return { ...prev, socials: updated };
                                });
                              }}
                              className="p-3 rounded-xl bg-[var(--m3-surface-container-highest)] border border-[var(--m3-outline-variant)] outline-none focus:border-[var(--m3-primary)] transition-colors"
                            />
                          </div>
                          <div className="flex flex-col gap-2 md:col-span-2">
                            <label className="m3-label-medium opacity-70">URL</label>
                            <input 
                              type="text"
                              value={social.url}
                              onChange={(e) => {
                                setFormData(prev => {
                                  if (!prev) return prev;
                                  const updated = [...prev.socials];
                                  updated[idx].url = e.target.value;
                                  return { ...prev, socials: updated };
                                });
                              }}
                              className="p-3 rounded-xl bg-[var(--m3-surface-container-highest)] border border-[var(--m3-outline-variant)] outline-none focus:border-[var(--m3-primary)] transition-colors"
                            />
                          </div>
                        </div>
                      </div>
                    ))}
                    
                    {(!formData.socials || formData.socials.length === 0) && (
                      <div className="p-8 text-center border-2 border-dashed border-[var(--m3-outline-variant)] rounded-2xl opacity-60">
                        <p className="m3-body-medium">No social links added yet.</p>
                      </div>
                    )}
                  </div>
                  </div>
                </motion.div>
              )}



              {/* Tab 4: Custom Cards */}
              {activeTab === 4 && (
                <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="flex flex-col gap-8">
                  <div className="flex items-center justify-between">
                    <div>
                      <h2 className="m3-title-medium">Custom Cards</h2>
                      <p className="m3-body-small opacity-70">Add custom widgets to your layout</p>
                    </div>
                    <button 
                      onClick={() => {
                        setFormData(prev => {
                          if (!prev) return prev;
                          return {
                            ...prev,
                            customCards: [...(prev.customCards || []), {
                              id: Math.random().toString(36).substr(2, 9),
                              title: 'New Card',
                              content: 'Card Content',
                              iconType: 'Star'
                            }]
                          };
                        });
                      }}
                      className="m3-button-filled flex items-center gap-2"
                    >
                      + Add Card
                    </button>
                  </div>

                  <div className="flex flex-col gap-6">
                    {formData.customCards?.map((card, idx) => (
                      <div key={card.id} className="p-6 bg-[var(--m3-surface-container-high)] rounded-2xl border border-[var(--m3-outline-variant)] relative group">
                        <button 
                          type="button"
                          onClick={(e) => {
                            e.preventDefault();
                            e.stopPropagation();
                            setFormData(prev => {
                              if (!prev) return prev;
                              const updated = [...(prev.customCards || [])];
                              updated.splice(idx, 1);
                              return { ...prev, customCards: updated };
                            });
                          }}
                          className="absolute top-4 right-4 w-8 h-8 flex items-center justify-center rounded-full bg-[var(--m3-error-container)] text-[var(--m3-on-error-container)] opacity-60 hover:opacity-100 transition-opacity z-50 cursor-pointer"
                        >
                          ✕
                        </button>
                        
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                          <div className="flex flex-col gap-2">
                            <label className="m3-label-medium opacity-70">Title</label>
                            <input 
                              type="text"
                              value={card.title}
                              onChange={(e) => {
                                setFormData(prev => {
                                  if (!prev) return prev;
                                  const updated = [...prev.customCards];
                                  updated[idx].title = e.target.value;
                                  return { ...prev, customCards: updated };
                                });
                              }}
                              className="p-3 rounded-xl bg-[var(--m3-surface-container-highest)] border border-[var(--m3-outline-variant)] outline-none focus:border-[var(--m3-primary)] transition-colors"
                            />
                          </div>
                          <div className="flex flex-col gap-2">
                            <label className="m3-label-medium opacity-70">Lucide Icon Name</label>
                            <input 
                              type="text"
                              value={card.iconType}
                              onChange={(e) => {
                                setFormData(prev => {
                                  if (!prev) return prev;
                                  const updated = [...prev.customCards];
                                  updated[idx].iconType = e.target.value;
                                  return { ...prev, customCards: updated };
                                });
                              }}
                              className="p-3 rounded-xl bg-[var(--m3-surface-container-highest)] border border-[var(--m3-outline-variant)] outline-none focus:border-[var(--m3-primary)] transition-colors"
                            />
                          </div>
                          <div className="flex flex-col gap-2 md:col-span-2">
                            <label className="m3-label-medium opacity-70">Content</label>
                            <textarea 
                              value={card.content}
                              onChange={(e) => {
                                setFormData(prev => {
                                  if (!prev) return prev;
                                  const updated = [...prev.customCards];
                                  updated[idx].content = e.target.value;
                                  return { ...prev, customCards: updated };
                                });
                              }}
                              rows={3}
                              className="p-3 rounded-xl bg-[var(--m3-surface-container-highest)] border border-[var(--m3-outline-variant)] outline-none focus:border-[var(--m3-primary)] transition-colors resize-none"
                            />
                          </div>
                        </div>
                      </div>
                    ))}
                    
                    {(!formData.customCards || formData.customCards.length === 0) && (
                      <div className="p-8 text-center border-2 border-dashed border-[var(--m3-outline-variant)] rounded-2xl opacity-60">
                        <p className="m3-body-medium">No custom cards added yet.</p>
                      </div>
                    )}
                  </div>
                </motion.div>
              )}

              {/* Tab 5: Playlist */}
              {activeTab === 5 && (
                <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="flex flex-col gap-8">
                  <div className="flex items-center justify-between">
                    <div>
                      <h2 className="m3-title-medium">Playlist Management</h2>
                      <p className="m3-body-small opacity-70">Upload MP3 files to your portfolio</p>
                    </div>
                  </div>

                  <div className="flex flex-col gap-6">
                    <div className="p-8 text-center border border-dashed border-[var(--m3-outline-variant)] rounded-2xl bg-[var(--m3-surface-container-highest)] flex flex-col items-center gap-4">
                      <Music size={48} className="opacity-50" />
                      <div>
                        <h3 className="m3-title-medium">Upload Music</h3>
                        <p className="m3-body-medium opacity-70 max-w-md mx-auto mt-2">
                          MP3 files uploaded here will be added to your playlist. You can then edit their names and add album art below.
                        </p>
                      </div>
                      
                      <input 
                        type="file" 
                        ref={fileInputRef} 
                        onChange={handleFileChange} 
                        accept="audio/*" 
                        className="hidden" 
                      />
                      <button 
                        onClick={handleUploadClick}
                        disabled={isUploading}
                        className="m3-button-filled flex items-center gap-2 mt-4"
                      >
                        {isUploading ? (
                          <><Loader2 size={18} className="animate-spin" /> Uploading...</>
                        ) : (
                          <><Upload size={18} /> Select MP3 File</>
                        )}
                      </button>
                    </div>

                    {formData.playlist?.map((track, idx) => (
                      <div key={track.id} className="p-6 bg-[var(--m3-surface-container-high)] rounded-2xl border border-[var(--m3-outline-variant)] relative group flex flex-col md:flex-row gap-6">
                        <button 
                          type="button"
                          onClick={() => {
                            setFormData(prev => {
                              if (!prev) return prev;
                              const updated = [...prev.playlist];
                              updated.splice(idx, 1);
                              return { ...prev, playlist: updated };
                            });
                          }}
                          className="absolute top-4 right-4 w-8 h-8 flex items-center justify-center rounded-full bg-[var(--m3-error-container)] text-[var(--m3-on-error-container)] opacity-60 hover:opacity-100 transition-opacity"
                        >
                          ✕
                        </button>
                        
                        <div className="w-24 h-24 flex-shrink-0 bg-[var(--m3-surface-container-highest)] rounded-xl border border-[var(--m3-outline-variant)] flex flex-col items-center justify-center relative overflow-hidden group/img">
                          {track.albumArtUrl ? (
                            <Image src={track.albumArtUrl} alt="Album Art" fill sizes="96px" className="absolute inset-0 object-cover" unoptimized />
                          ) : (
                            <Music size={32} className="opacity-30" />
                          )}
                          <label className="absolute inset-0 bg-black/50 opacity-0 group-hover/img:opacity-100 flex items-center justify-center cursor-pointer transition-opacity text-white">
                            <Upload size={20} />
                            <input 
                              type="file" 
                              className="hidden" 
                              accept="image/*" 
                              onChange={(e) => handleImageUpload(e, track.id)}
                            />
                          </label>
                        </div>

                        <div className="flex-1 flex flex-col gap-4 justify-center">
                          <div className="flex flex-col gap-2">
                            <label className="m3-label-medium opacity-70">Track Name</label>
                            <input 
                              type="text"
                              value={track.name}
                              onChange={(e) => {
                                setFormData(prev => {
                                  if (!prev) return prev;
                                  const updated = [...prev.playlist];
                                  updated[idx].name = e.target.value;
                                  return { ...prev, playlist: updated };
                                });
                              }}
                              className="p-3 rounded-xl bg-[var(--m3-surface-container-highest)] border border-[var(--m3-outline-variant)] outline-none focus:border-[var(--m3-primary)] transition-colors"
                            />
                          </div>
                          <div className="flex flex-col gap-2">
                            <label className="m3-label-medium opacity-70">Album Art URL (Optional)</label>
                            <input 
                              type="text"
                              value={track.albumArtUrl || ''}
                              placeholder="https://... or upload an image by clicking the square"
                              onChange={(e) => {
                                setFormData(prev => {
                                  if (!prev) return prev;
                                  const updated = [...prev.playlist];
                                  updated[idx].albumArtUrl = e.target.value;
                                  return { ...prev, playlist: updated };
                                });
                              }}
                              className="p-3 rounded-xl bg-[var(--m3-surface-container-highest)] border border-[var(--m3-outline-variant)] outline-none focus:border-[var(--m3-primary)] transition-colors"
                            />
                          </div>
                        </div>
                      </div>
                    ))}
                    
                    {(!formData.playlist || formData.playlist.length === 0) && (
                      <div className="p-8 text-center border border-dashed border-[var(--m3-outline-variant)] rounded-2xl opacity-60">
                        <p className="m3-body-medium">No tracks in your playlist. Upload an MP3 to get started.</p>
                      </div>
                    )}
                  </div>
                </motion.div>
              )}
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
