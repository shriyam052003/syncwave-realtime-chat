'use client';

import { useState, useEffect } from 'react';
import { Send, Smile, Paperclip, Zap } from 'lucide-react';
import axios from 'axios';
import toast from 'react-hot-toast';

interface ChatInputProps {
  onSendMessage: (content: string, type: string) => void;
  isConnected: boolean;
}

export const ChatInput = ({ onSendMessage, isConnected }: ChatInputProps) => {
  const [message, setMessage] = useState('');
  const [suggestions, setSuggestions] = useState<string[]>([]);
  const [uploading, setUploading] = useState(false);

  const fetchSuggestions = async (text: string) => {
    if (text.length < 3) {
      setSuggestions([]);
      return;
    }
    try {
      const token = localStorage.getItem('token');
      const res = await axios.post(
        `${process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000'}/api/ai/suggest`,
        { text },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      if (res.data.success) {
        setSuggestions(res.data.data);
      }
    } catch (error) {
      // Silent fail for suggestions to avoid dev overlay
      console.warn('AI Suggestion unavailable');
    }
  };

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const formData = new FormData();
    formData.append('file', file);

    setUploading(true);
    try {
      const token = localStorage.getItem('token');
      const res = await axios.post(
        `${process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000'}/api/upload`,
        formData,
        { headers: { Authorization: `Bearer ${token}` } }
      );
      if (res.data.success) {
        onSendMessage(res.data.data.url, res.data.data.type);
        toast.success('Media uploaded!');
      }
    } catch (error) {
      toast.error('Upload failed');
    } finally {
      setUploading(false);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!message.trim()) return;
    onSendMessage(message, 'text');
    setMessage('');
    setSuggestions([]);
  };

  return (
    <footer className="p-6 shrink-0">
      <div className="max-w-5xl mx-auto space-y-4">
        {/* AI Suggestions */}
        {suggestions.length > 0 && (
          <div className="flex gap-2 flex-wrap animate-in fade-in slide-in-from-bottom-2">
            {suggestions.map((s, i) => (
              <button
                key={i}
                onClick={() => {
                  onSendMessage(s, 'text');
                  setSuggestions([]);
                }}
                className="bg-primary/10 border border-primary/20 text-primary text-xs px-3 py-1.5 rounded-full hover:bg-primary hover:text-white transition-all flex items-center gap-1.5"
              >
                <Zap className="w-3 h-3" />
                {s}
              </button>
            ))}
          </div>
        )}

        <form onSubmit={handleSubmit} className="glass rounded-[2rem] p-2 flex items-center gap-2 border border-white/5 shadow-2xl relative">
          <label className="p-3 hover:bg-white/5 rounded-2xl text-slate-400 hover:text-white transition-all cursor-pointer">
            <Paperclip className="w-5 h-5" />
            <input type="file" className="hidden" onChange={handleFileChange} disabled={uploading} />
          </label>
          <input
            type="text"
            placeholder={uploading ? "Uploading..." : "Type a message..."}
            className="flex-1 bg-transparent border-none outline-none text-sm py-3 px-2 text-white placeholder:text-slate-500"
            value={message}
            onChange={(e) => {
              setMessage(e.target.value);
              fetchSuggestions(e.target.value);
            }}
            disabled={uploading}
          />
          <button type="button" className="p-3 hover:bg-white/5 rounded-2xl text-slate-400 hover:text-white transition-all">
            <Smile className="w-5 h-5" />
          </button>
          <button 
            type="submit" 
            className="bg-primary hover:bg-primary/90 p-4 rounded-2xl text-white shadow-lg shadow-primary/25 transition-all active:scale-95 disabled:opacity-50" 
            disabled={!isConnected || uploading}
          >
            <Send className="w-5 h-5" />
          </button>
        </form>
      </div>
    </footer>
  );
};
