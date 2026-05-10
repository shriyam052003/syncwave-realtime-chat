'use client';

import { Bell, MessageSquare, UserPlus, Zap, Trash2, CheckCircle2, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useChatStore } from '@/store/useChatStore';
import toast from 'react-hot-toast';

export default function NotificationsPage() {
  const router = useRouter();
  const { setActiveChat } = useChatStore();
  
  const [notifications, setNotifications] = useState([
    { id: 1, type: 'message', title: 'New Message', desc: 'Alex Johnson sent you a direct message', time: '2 mins ago', read: false, target: '/dashboard', context: { _id: '1', username: 'Alex Johnson', status: 'online' } },
    { id: 2, type: 'invite', title: 'Group Invite', desc: 'Sarah Smith invited you to join "Design Sync"', time: '1 hour ago', read: false, target: '/dashboard/groups' },
    { id: 3, type: 'mention', title: 'New Mention', desc: 'Dev Team mentioned you in "Engineering Team"', time: '3 hours ago', read: true, target: '/dashboard', context: { _id: '3', username: 'Dev Team', status: 'online' } },
    { id: 4, type: 'system', title: 'System Update', desc: 'SyncWave v2.4 is now live. Check out the new features!', time: '1 day ago', read: true, target: '/' },
  ]);

  const handleNotificationClick = (n: any) => {
    if (n.type === 'message' || n.type === 'mention') {
      setActiveChat(n.context);
    }
    router.push(n.target);
    toast.success(`Opening ${n.title}`);
  };

  const markAllRead = () => {
    setNotifications(notifications.map(n => ({ ...n, read: true })));
    toast.success('All notifications marked as read');
  };

  const clearAll = () => {
    setNotifications([]);
    toast.success('Notifications cleared');
  };

  const deleteNotification = (e: React.MouseEvent, id: number) => {
    e.stopPropagation(); // Prevent opening the notification when deleting
    setNotifications(notifications.filter(n => n.id !== id));
    toast.success('Notification deleted');
  };

  const getIcon = (type: string) => {
    switch (type) {
      case 'message': return <MessageSquare className="w-5 h-5 text-blue-400" />;
      case 'invite': return <UserPlus className="w-5 h-5 text-purple-400" />;
      case 'mention': return <Zap className="w-5 h-5 text-yellow-400" />;
      default: return <Bell className="w-5 h-5 text-slate-400" />;
    }
  };

  return (
    <div className="flex-1 overflow-y-auto p-12 custom-scrollbar">
      <div className="max-w-3xl mx-auto">
        <header className="flex items-center justify-between mb-12">
          <div>
            <h1 className="text-4xl font-extrabold text-white mb-2">Notifications</h1>
            <p className="text-slate-400">Stay updated with your latest alerts and mentions.</p>
          </div>
          <div className="flex gap-2">
            <button 
              onClick={markAllRead}
              className="p-3 hover:bg-white/5 rounded-xl text-slate-400 hover:text-white transition-all border border-white/5"
              title="Mark all as read"
            >
              <CheckCircle2 className="w-5 h-5" />
            </button>
            <button 
              onClick={clearAll}
              className="p-3 hover:bg-white/5 rounded-xl text-slate-400 hover:text-red-400 transition-all border border-white/5"
              title="Clear all"
            >
              <Trash2 className="w-5 h-5" />
            </button>
          </div>
        </header>

        <div className="space-y-4">
          <AnimatePresence mode="popLayout">
            {notifications.length === 0 ? (
              <motion.div 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="text-center py-20 bg-white/5 rounded-[2rem] border border-dashed border-white/10"
              >
                <Bell className="w-12 h-12 text-slate-700 mx-auto mb-4" />
                <p className="text-slate-500">All caught up! No new notifications.</p>
              </motion.div>
            ) : (
              notifications.map((n, i) => (
                <motion.div
                  key={n.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  onClick={() => handleNotificationClick(n)}
                  className={`glass-card flex items-center gap-6 group cursor-pointer border-l-4 transition-all hover:bg-white/10 ${n.read ? 'border-l-transparent' : 'border-l-primary'}`}
                >
                  <div className="w-12 h-12 rounded-2xl bg-white/5 flex items-center justify-center shrink-0">
                    {getIcon(n.type)}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between mb-1">
                      <h3 className={`font-bold text-sm ${n.read ? 'text-slate-400' : 'text-white'}`}>{n.title}</h3>
                      <span className="text-[10px] text-slate-500">{n.time}</span>
                    </div>
                    <p className="text-xs text-slate-500 truncate">{n.desc}</p>
                  </div>
                  <button 
                    onClick={(e) => deleteNotification(e, n.id)}
                    className="p-2.5 hover:bg-red-400/10 rounded-xl text-slate-600 hover:text-red-400 transition-all"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </motion.div>
              ))
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
