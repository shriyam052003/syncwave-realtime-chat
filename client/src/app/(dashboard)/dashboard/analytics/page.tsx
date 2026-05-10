'use client';

import React from 'react';
import { TrendingUp, Users, MessageCircle, Database, ArrowUpRight, ArrowDownRight } from 'lucide-react';
import { motion } from 'framer-motion';
import { 
  AreaChart, 
  Area, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer 
} from 'recharts';

const data = [
  { name: 'Mon', messages: 4000, users: 2400 },
  { name: 'Tue', messages: 3000, users: 1398 },
  { name: 'Wed', messages: 6000, users: 9800 },
  { name: 'Thu', messages: 2780, users: 3908 },
  { name: 'Fri', messages: 1890, users: 4800 },
  { name: 'Sat', messages: 2390, users: 3800 },
  { name: 'Sun', messages: 3490, users: 4300 },
];

export default function AnalyticsPage() {
  const stats = [
    { label: 'Total Messages', value: '124,532', trend: '+12.5%', icon: <MessageCircle className="w-5 h-5" />, color: 'text-blue-400', positive: true },
    { label: 'Active Users', value: '1,284', trend: '+5.2%', icon: <Users className="w-5 h-5" />, color: 'text-purple-400', positive: true },
    { label: 'Avg. Engagement', value: '89.4%', trend: '-2.1%', icon: <TrendingUp className="w-5 h-5" />, color: 'text-green-400', positive: false },
    { label: 'Storage Used', value: '4.2 GB', trend: '+0.4%', icon: <Database className="w-5 h-5" />, color: 'text-orange-400', positive: true },
  ];

  const topGroups = [
    { name: 'Engineering Team', messages: '12.4k', growth: '+15%' },
    { name: 'Product Roadmap', messages: '8.2k', growth: '+8%' },
    { name: 'Design Sync', messages: '5.1k', growth: '+12%' },
    { name: 'General', messages: '4.8k', growth: '+2%' },
  ];

  return (
    <div className="flex-1 overflow-y-auto p-12 custom-scrollbar">
      <div className="max-w-6xl mx-auto">
        <header className="mb-12">
          <h1 className="text-4xl font-extrabold text-white mb-2">Platform Analytics</h1>
          <p className="text-slate-400">Deep dive into your communication performance and user growth.</p>
        </header>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {stats.map((stat, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              className="glass-card p-6"
            >
              <div className="flex justify-between items-start mb-4">
                <div className={`w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center ${stat.color}`}>
                  {stat.icon}
                </div>
                <div className={`flex items-center gap-1 text-[10px] font-bold px-2 py-1 rounded-full ${stat.positive ? 'text-green-400 bg-green-400/10' : 'text-red-400 bg-red-400/10'}`}>
                  {stat.positive ? <ArrowUpRight className="w-3 h-3" /> : <ArrowDownRight className="w-3 h-3" />}
                  {stat.trend}
                </div>
              </div>
              <p className="text-xs text-slate-500 mb-1">{stat.label}</p>
              <h2 className="text-2xl font-bold text-white">{stat.value}</h2>
            </motion.div>
          ))}
        </div>

        {/* Main Chart Section */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-8">
          <div className="lg:col-span-2 glass-card p-8 h-[450px]">
            <div className="flex items-center justify-between mb-8">
              <h3 className="text-lg font-bold text-white">Message Activity (Weekly)</h3>
              <div className="flex gap-4">
                <span className="flex items-center gap-1.5 text-xs text-slate-400">
                  <div className="w-2 h-2 rounded-full bg-primary" /> Traffic
                </span>
              </div>
            </div>
            <div className="w-full h-[300px]">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={data}>
                  <defs>
                    <linearGradient id="colorMsg" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#a855f7" stopOpacity={0.3}/>
                      <stop offset="95%" stopColor="#a855f7" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="#ffffff05" vertical={false} />
                  <XAxis 
                    dataKey="name" 
                    stroke="#475569" 
                    fontSize={12} 
                    tickLine={false} 
                    axisLine={false} 
                    dy={10}
                  />
                  <YAxis 
                    stroke="#475569" 
                    fontSize={12} 
                    tickLine={false} 
                    axisLine={false}
                    tickFormatter={(value) => `${value/1000}k`}
                  />
                  <Tooltip 
                    contentStyle={{ backgroundColor: '#1e293b', border: 'none', borderRadius: '12px', fontSize: '12px' }}
                    itemStyle={{ color: '#fff' }}
                  />
                  <Area type="monotone" dataKey="messages" stroke="#a855f7" strokeWidth={3} fillOpacity={1} fill="url(#colorMsg)" />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div className="glass-card p-8 h-[450px] flex flex-col">
            <h3 className="text-lg font-bold text-white mb-6">Top Channels</h3>
            <div className="flex-1 space-y-6 overflow-y-auto custom-scrollbar">
              {topGroups.map((group, i) => (
                <div key={i} className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center text-primary text-sm font-bold">
                      #{group.name[0]}
                    </div>
                    <div>
                      <p className="text-sm font-medium text-white">{group.name}</p>
                      <p className="text-xs text-slate-500">{group.messages} messages</p>
                    </div>
                  </div>
                  <span className="text-[10px] font-bold text-green-400 bg-green-400/10 px-2 py-0.5 rounded-full">{group.growth}</span>
                </div>
              ))}
            </div>
            <button className="w-full mt-6 py-3 rounded-xl bg-white/5 hover:bg-white/10 text-white text-sm font-bold transition-all">
              View All Insights
            </button>
          </div>
        </div>

        {/* Real-time Storage Progress */}
        <div className="glass-card p-8">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h3 className="text-lg font-bold text-white">Cloud Storage Utilization</h3>
              <p className="text-sm text-slate-500">Based on your media sharing activity.</p>
            </div>
            <div className="text-right">
              <span className="text-2xl font-bold text-white">84%</span>
              <p className="text-xs text-slate-500">4.2GB of 5GB</p>
            </div>
          </div>
          <div className="w-full h-3 bg-white/5 rounded-full overflow-hidden mb-4">
            <motion.div 
              initial={{ width: 0 }}
              animate={{ width: '84%' }}
              transition={{ duration: 1.5, ease: 'easeOut' }}
              className="h-full bg-gradient-to-r from-primary to-indigo-500" 
            />
          </div>
          <div className="flex items-center gap-2 text-xs text-amber-400 bg-amber-400/10 p-3 rounded-lg border border-amber-400/10">
            <TrendingUp className="w-4 h-4" />
            Warning: You are approaching your storage limit.
          </div>
        </div>
      </div>
    </div>
  );
}
