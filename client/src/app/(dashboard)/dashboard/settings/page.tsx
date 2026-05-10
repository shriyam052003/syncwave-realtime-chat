'use client';

import { useState } from 'react';
import { User, Shield, Bell, Moon, Globe, Palette, ArrowLeft, Save, Camera } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import toast from 'react-hot-toast';

import { useTheme } from '@/components/providers/ThemeProvider';

export default function SettingsPage() {
  const { theme, setTheme, accent, setAccent } = useTheme();
  const [activeSection, setActiveSection] = useState<string | null>(null);
  const [profile, setProfile] = useState({ username: 'Alex Johnson', email: 'alex@syncwave.com', bio: 'Full-stack developer & design enthusiast.' });
  const [notifications, setNotifications] = useState(true);
  const [sounds, setSounds] = useState(true);

  const sections = [
    { id: 'profile', icon: <User className="w-5 h-5" />, label: 'Profile Settings', desc: 'Manage your public identity and personal info' },
    { id: 'privacy', icon: <Shield className="w-5 h-5" />, label: 'Privacy & Security', desc: 'Secure your account with 2FA and sessions' },
    { id: 'notifications', icon: <Bell className="w-5 h-5" />, label: 'Notifications', desc: 'Configure how you receive alerts' },
    { id: 'appearance', icon: <Palette className="w-5 h-5" />, label: 'Appearance', desc: 'Customize themes and chat bubbles' },
  ];

  const handleSave = () => {
    toast.success('Settings saved successfully!');
    setActiveSection(null);
  };

  const renderContent = () => {
    switch (activeSection) {
      case 'profile':
        return (
          <div className="space-y-8 animate-in fade-in slide-in-from-right-4 duration-500">
            <div className="flex flex-col items-center text-center">
              <div className="relative group mb-4">
                <div className="w-24 h-24 rounded-full bg-gradient-to-tr from-indigo-500 to-purple-500 shadow-2xl" />
                <label className="absolute inset-0 flex items-center justify-center bg-black/40 opacity-0 group-hover:opacity-100 rounded-full transition-all cursor-pointer">
                  <Camera className="w-6 h-6 text-foreground" />
                  <input type="file" className="hidden" onChange={() => toast.success('Avatar upload started!')} />
                </label>
              </div>
              <h3 className="text-xl font-bold text-foreground">Profile Photo</h3>
              <p className="text-xs text-slate-500">Click to change avatar</p>
            </div>

            <div className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-slate-500 uppercase tracking-widest mb-2">Username</label>
                <input 
                  type="text" 
                  className="w-full bg-white/5 border border-white/5 rounded-xl p-4 outline-none focus:border-primary transition-all"
                  value={profile.username}
                  onChange={(e) => setProfile({...profile, username: e.target.value})}
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-500 uppercase tracking-widest mb-2">Bio</label>
                <textarea 
                  rows={3}
                  className="w-full bg-white/5 border border-white/5 rounded-xl p-4 outline-none focus:border-primary transition-all resize-none"
                  value={profile.bio}
                  onChange={(e) => setProfile({...profile, bio: e.target.value})}
                />
              </div>
            </div>
          </div>
        );
      case 'appearance':
        return (
          <div className="space-y-8 animate-in fade-in slide-in-from-right-4 duration-500">
            <div>
              <label className="block text-xs font-bold text-slate-500 uppercase tracking-widest mb-4">Theme Mode</label>
              <div className="grid grid-cols-2 gap-4">
                <button 
                  onClick={() => setTheme('dark')}
                  className={`p-6 rounded-2xl border transition-all text-center ${theme === 'dark' ? 'border-primary bg-primary/10' : 'border-white/5 bg-white/5'}`}
                >
                  <Moon className="w-8 h-8 mx-auto mb-2" />
                  <p className="text-sm font-bold">Dark Mode</p>
                </button>
                <button 
                  onClick={() => setTheme('light')}
                  className={`p-6 rounded-2xl border transition-all text-center ${theme === 'light' ? 'border-primary bg-primary/10' : 'border-white/5 bg-white/5'}`}
                >
                  <Palette className="w-8 h-8 mx-auto mb-2" />
                  <p className="text-sm font-bold">Light Mode</p>
                </button>
              </div>
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-500 uppercase tracking-widest mb-4">Accent Color</label>
              <div className="flex gap-4">
                {(['purple', 'blue', 'green', 'rose'] as const).map((color) => (
                  <button 
                    key={color}
                    onClick={() => setAccent(color)}
                    className={`w-10 h-10 rounded-full border-2 ${accent === color ? 'border-white shadow-[0_0_15px_rgba(255,255,255,0.5)]' : 'border-transparent opacity-60 hover:opacity-100'}`}
                    style={{ backgroundColor: color === 'purple' ? '#a855f7' : color === 'blue' ? '#3b82f6' : color === 'green' ? '#22c55e' : '#f43f5e' }}
                  />
                ))}
              </div>
            </div>
          </div>
        );
      case 'notifications':
        return (
          <div className="space-y-6 animate-in fade-in slide-in-from-right-4 duration-500">
            <div className="flex items-center justify-between p-4 bg-white/5 rounded-2xl">
              <div>
                <p className="font-bold text-foreground">Desktop Notifications</p>
                <p className="text-xs text-slate-500">Show alerts when messages arrive</p>
              </div>
              <button 
                onClick={() => setNotifications(!notifications)}
                className={`w-12 h-6 rounded-full transition-all relative ${notifications ? 'bg-primary' : 'bg-slate-700'}`}
              >
                <div className={`absolute top-1 w-4 h-4 rounded-full bg-white transition-all ${notifications ? 'left-7' : 'left-1'}`} />
              </button>
            </div>
            <div className="flex items-center justify-between p-4 bg-white/5 rounded-2xl">
              <div>
                <p className="font-bold text-foreground">Sound Effects</p>
                <p className="text-xs text-slate-500">Play sounds for new activities</p>
              </div>
              <button 
                onClick={() => setSounds(!sounds)}
                className={`w-12 h-6 rounded-full transition-all relative ${sounds ? 'bg-primary' : 'bg-slate-700'}`}
              >
                <div className={`absolute top-1 w-4 h-4 rounded-full bg-white transition-all ${sounds ? 'left-7' : 'left-1'}`} />
              </button>
            </div>
          </div>
        );
      case 'privacy':
        return (
          <div className="space-y-6 animate-in fade-in slide-in-from-right-4 duration-500">
            <div className="p-8 border border-white/5 bg-white/5 rounded-3xl text-center">
              <Shield className="w-12 h-12 text-primary mx-auto mb-4" />
              <h3 className="text-xl font-bold text-foreground mb-2">Privacy & Security</h3>
              <p className="text-muted-foreground mb-6">Security settings are managed by your organization's administrator.</p>
              <button className="bg-white/10 hover:bg-white/20 text-foreground px-6 py-2 rounded-xl transition-all">
                Request Access
              </button>
            </div>
          </div>
        );
      default:
        return (
          <div className="space-y-4">
            {sections.map((section, i) => (
              <motion.div
                key={section.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.1 }}
                onClick={() => setActiveSection(section.id)}
                className="glass-card flex items-center gap-6 cursor-pointer group border border-white/0 hover:border-primary/20 hover:bg-white/10"
              >
                <div className="w-12 h-12 rounded-2xl bg-white/5 flex items-center justify-center text-primary group-hover:scale-110 transition-all">
                  {section.icon}
                </div>
                <div className="flex-1">
                  <h3 className="font-bold text-foreground">{section.label}</h3>
                  <p className="text-sm text-slate-500">{section.desc}</p>
                </div>
                <div className="w-8 h-8 rounded-full border border-white/10 flex items-center justify-center text-slate-500 group-hover:text-foreground group-hover:border-white transition-all">
                  →
                </div>
              </motion.div>
            ))}
          </div>
        );
    }
  };

  return (
    <div className="flex-1 overflow-y-auto p-12 custom-scrollbar">
      <div className="max-w-3xl mx-auto">
        <header className="mb-12 flex items-center justify-between">
          <div>
            <div className="flex items-center gap-4 mb-2">
              {activeSection && (
                <button 
                  onClick={() => setActiveSection(null)}
                  className="p-2 hover:bg-white/5 rounded-lg text-slate-500 hover:text-foreground transition-all"
                >
                  <ArrowLeft className="w-5 h-5" />
                </button>
              )}
              <h1 className="text-4xl font-extrabold text-foreground">
                {activeSection ? sections.find(s => s.id === activeSection)?.label : 'Settings'}
              </h1>
            </div>
            <p className="text-slate-400">
              {activeSection ? 'Update your preferences and click save.' : 'Configure your platform experience exactly how you like it.'}
            </p>
          </div>
          {activeSection && (
            <button 
              onClick={handleSave}
              className="bg-primary hover:bg-primary/90 text-white px-6 py-3 rounded-xl font-bold transition-all shadow-lg shadow-primary/20 flex items-center gap-2"
            >
              <Save className="w-5 h-5" />
              Save Changes
            </button>
          )}
        </header>

        <AnimatePresence mode="wait">
          {renderContent()}
        </AnimatePresence>
      </div>
    </div>
  );
}
