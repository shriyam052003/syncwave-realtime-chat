'use client';

import { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  MessageSquare, 
  Users, 
  Settings, 
  Bell, 
  LogOut, 
  Zap, 
  Menu, 
  X,
  PieChart
} from 'lucide-react';
import { ChatSidebar } from '@/components/dashboard/ChatSidebar';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const pathname = usePathname();

  const navItems = [
    { icon: <MessageSquare className="w-5 h-5" />, label: 'Chats', href: '/dashboard' },
    { icon: <Users className="w-5 h-5" />, label: 'Groups', href: '/dashboard/groups' },
    { icon: <Bell className="w-5 h-5" />, label: 'Notifications', href: '/dashboard/notifications' },
    { icon: <PieChart className="w-5 h-5" />, label: 'Analytics', href: '/dashboard/analytics' },
    { icon: <Settings className="w-5 h-5" />, label: 'Settings', href: '/dashboard/settings' },
  ];

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    window.location.href = '/login';
  };

  return (
    <div className="flex h-screen bg-background text-foreground overflow-hidden">
      {/* 1. Primary Navigation Sidebar (Leftmost) */}
      <aside className="w-20 lg:w-24 h-full glass border-r border-white/5 flex flex-col items-center py-8 shrink-0">
        <div className="w-12 h-12 bg-primary rounded-2xl flex items-center justify-center shadow-lg shadow-primary/20 mb-12">
          <Zap className="w-7 h-7 text-white" />
        </div>

        <div className="flex-1 flex flex-col gap-6">
          {navItems.map((item) => (
            <Link 
              key={item.href} 
              href={item.href}
              className={cn(
                "p-4 rounded-2xl transition-all group relative",
                pathname === item.href 
                  ? "bg-primary text-white shadow-lg shadow-primary/20" 
                  : "hover:bg-white/5 text-slate-500 hover:text-white"
              )}
              title={item.label}
            >
              {item.icon}
              {pathname === item.href && (
                <motion.div 
                  layoutId="active-pill"
                  className="absolute -left-2 top-1/4 w-1 h-1/2 bg-white rounded-full"
                />
              )}
            </Link>
          ))}
        </div>

        <button 
          onClick={handleLogout}
          className="p-4 rounded-2xl text-slate-500 hover:text-red-400 hover:bg-red-400/10 transition-all"
        >
          <LogOut className="w-5 h-5" />
        </button>
      </aside>

      {/* 2. Secondary Context Sidebar (Users/Channels List) */}
      <ChatSidebar />

      {/* 3. Main Content Area */}
      <main className="flex-1 flex flex-col min-w-0 bg-card/50 relative">
        {children}
      </main>
    </div>
  );
}
