'use client';

import { useChatStore } from '@/store/useChatStore';
import { motion } from 'framer-motion';
import { Search } from 'lucide-react';
import { useRouter, usePathname } from 'next/navigation';

const DUMMY_USERS = [
  { _id: '1', username: 'Alex Johnson', avatar: '', status: 'online', lastMsg: 'See you later!' },
  { _id: '2', username: 'Sarah Smith', avatar: '', status: 'offline', lastMsg: 'How is the project?' },
  { _id: '3', username: 'Dev Team', avatar: '', status: 'online', lastMsg: 'PR merged.', isGroup: true },
];

export const ChatSidebar = () => {
  const { setActiveChat, activeChat } = useChatStore();
  const router = useRouter();
  const pathname = usePathname();

  const handleSelectUser = (user: any) => {
    setActiveChat(user);
    if (pathname !== '/dashboard') {
      router.push('/dashboard');
    }
  };

  return (
    <div className="w-80 h-full border-r border-white/5 flex flex-col shrink-0">
      <div className="p-4 border-b border-white/5">
        <h2 className="text-xl font-bold text-foreground mb-4">Messages</h2>
        <div className="relative">
          <Search className="absolute left-3 top-3 w-4 h-4 text-slate-500" />
          <input 
            type="text" 
            placeholder="Search conversations..." 
            className="w-full bg-foreground/5 border border-foreground/10 rounded-xl py-2.5 pl-10 pr-4 text-sm outline-none focus:border-primary/50 transition-all"
          />
        </div>
      </div>

      <div className="flex-1 overflow-y-auto custom-scrollbar">
        {DUMMY_USERS.map((user) => (
          <motion.button
            key={user._id}
            whileHover={{ backgroundColor: 'var(--glass-bg)' }}
            onClick={() => handleSelectUser(user)}
            className={`w-full p-4 flex items-center gap-4 transition-all ${activeChat?._id === user._id ? 'bg-foreground/5' : ''}`}
          >
            <div className="relative shrink-0">
              <div className={`w-12 h-12 rounded-2xl bg-gradient-to-tr ${user.isGroup ? 'from-green-500 to-teal-500' : 'from-purple-500 to-pink-500'} shadow-lg`} />
              <div className={`absolute -bottom-1 -right-1 w-3.5 h-3.5 rounded-full border-2 border-card ${user.status === 'online' ? 'bg-green-500' : 'bg-slate-500'}`} />
            </div>
            <div className="flex-1 text-left min-w-0">
              <div className="flex justify-between items-center mb-1">
                <p className="font-bold text-foreground text-sm truncate">{user.username}</p>
                <span className="text-[10px] text-muted-foreground">12:45</span>
              </div>
              <p className="text-xs text-muted-foreground truncate">{user.lastMsg}</p>
            </div>
          </motion.button>
        ))}
      </div>
    </div>
  );
};
