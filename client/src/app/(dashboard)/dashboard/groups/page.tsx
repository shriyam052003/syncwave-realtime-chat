'use client';

import { useState } from 'react';
import { Users, Hash, Plus, MessageSquare, X, Check } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useRouter } from 'next/navigation';
import { useChatStore } from '@/store/useChatStore';
import toast from 'react-hot-toast';

export default function GroupsPage() {
  const router = useRouter();
  const { setActiveChat } = useChatStore();
  const [showModal, setShowModal] = useState(false);
  const [newGroupName, setNewGroupName] = useState('');
  const [selectedMembers, setSelectedMembers] = useState<string[]>([]);
  const [groups, setGroups] = useState([
    { _id: 'g1', name: 'Engineering Team', members: 42, active: 12, type: 'Public' },
    { _id: 'g2', name: 'Design Sync', members: 15, active: 3, type: 'Private' },
    { _id: 'g3', name: 'Product Roadmap', members: 28, active: 8, type: 'Public' },
    { _id: 'g4', name: 'General Announcements', members: 156, active: 45, type: 'Public' },
  ]);

  const contacts = [
    { id: '1', name: 'Alex Johnson', avatar: '' },
    { id: '2', name: 'Sarah Smith', avatar: '' },
    { id: '3', name: 'Dev Team', avatar: '' },
    { id: '4', name: 'James Wilson', avatar: '' },
  ];

  const handleOpenGroup = (group: any) => {
    setActiveChat({
      ...group,
      username: group.name, // Mapping group name to username for the chat header
      status: 'online',
    });
    router.push('/dashboard');
  };

  const toggleMember = (id: string) => {
    if (selectedMembers.includes(id)) {
      setSelectedMembers(selectedMembers.filter(m => m !== id));
    } else {
      setSelectedMembers([...selectedMembers, id]);
    }
  };

  const handleCreateGroup = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newGroupName.trim()) return;

    const newGroup = {
      _id: Math.random().toString(36).substr(2, 9),
      name: newGroupName,
      members: selectedMembers.length + 1,
      active: 1,
      type: selectedMembers.length > 0 ? 'Private' : 'Public',
    };

    setGroups([newGroup, ...groups]);
    setNewGroupName('');
    setSelectedMembers([]);
    setShowModal(false);
    toast.success(`${newGroupName} created successfully!`);
  };

  return (
    <div className="flex-1 overflow-y-auto p-12 custom-scrollbar relative">
      <div className="max-w-4xl mx-auto">
        <header className="flex items-center justify-between mb-12">
          <div>
            <h1 className="text-4xl font-extrabold text-white mb-2">Groups</h1>
            <p className="text-slate-400">Collaborate with your teams in dedicated channels.</p>
          </div>
          <button 
            onClick={() => setShowModal(true)}
            className="bg-primary hover:bg-primary/90 text-white px-6 py-3 rounded-xl font-bold transition-all shadow-lg shadow-primary/20 flex items-center gap-2"
          >
            <Plus className="w-5 h-5" />
            Create Group
          </button>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {groups.map((group, i) => (
            <motion.div
              key={group._id}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: i * 0.1 }}
              className="glass-card hover:border-primary/20"
            >
              <div className="flex items-start justify-between mb-4">
                <div className="w-12 h-12 rounded-2xl bg-white/5 flex items-center justify-center text-primary">
                  {group.type === 'Public' ? <Hash className="w-6 h-6" /> : <Users className="w-6 h-6" />}
                </div>
                <span className="text-[10px] font-bold uppercase tracking-widest text-slate-500 bg-white/5 px-2 py-1 rounded-md">{group.type}</span>
              </div>
              <h3 className="text-xl font-bold text-white mb-2">{group.name}</h3>
              <div className="flex items-center gap-4 text-sm text-slate-500">
                <div className="flex items-center gap-1">
                  <Users className="w-4 h-4" />
                  {group.members} Members
                </div>
                <div className="flex items-center gap-1 text-green-500">
                  <div className="w-1.5 h-1.5 rounded-full bg-green-500" />
                  {group.active} Online
                </div>
              </div>
              <button 
                onClick={() => handleOpenGroup(group)}
                className="w-full mt-6 py-3 rounded-xl bg-white/5 hover:bg-white/10 text-white font-medium transition-all"
              >
                Open Channel
              </button>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Create Group Modal */}
      <AnimatePresence>
        {showModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div 
              initial={{ opacity: 0 }} 
              animate={{ opacity: 1 }} 
              exit={{ opacity: 0 }}
              onClick={() => setShowModal(false)}
              className="absolute inset-0 bg-black/60 backdrop-blur-sm" 
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className="relative w-full max-w-lg glass-card border border-white/10 p-8 shadow-2xl"
            >
              <button 
                onClick={() => setShowModal(false)}
                className="absolute top-4 right-4 p-2 hover:bg-white/5 rounded-lg text-slate-500 hover:text-white transition-all"
              >
                <X className="w-5 h-5" />
              </button>
              
              <h2 className="text-2xl font-bold text-white mb-2">Create New Group</h2>
              <p className="text-slate-400 text-sm mb-6">Invite your team to collaborate in a new space.</p>
              
              <form onSubmit={handleCreateGroup} className="space-y-6">
                <div>
                  <label className="block text-sm font-medium text-slate-400 mb-1.5">Group Name</label>
                  <input
                    autoFocus
                    type="text"
                    placeholder="e.g. Project X, Engineering"
                    className="w-full bg-white/5 border border-white/10 rounded-xl py-3 px-4 text-white outline-none focus:border-primary transition-all"
                    value={newGroupName}
                    onChange={(e) => setNewGroupName(e.target.value)}
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-slate-400 mb-3">Add Members</label>
                  <div className="grid grid-cols-2 gap-3 max-h-48 overflow-y-auto custom-scrollbar pr-2">
                    {contacts.map((contact) => (
                      <div 
                        key={contact.id}
                        onClick={() => toggleMember(contact.id)}
                        className={`flex items-center gap-3 p-3 rounded-xl border cursor-pointer transition-all ${
                          selectedMembers.includes(contact.id) 
                          ? 'bg-primary/10 border-primary/50 text-white' 
                          : 'bg-white/5 border-white/5 text-slate-400 hover:bg-white/10'
                        }`}
                      >
                        <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-indigo-500 to-purple-500" />
                        <span className="text-xs font-medium truncate">{contact.name}</span>
                        {selectedMembers.includes(contact.id) && <Check className="w-4 h-4 text-primary shrink-0 ml-auto" />}
                      </div>
                    ))}
                  </div>
                </div>
                
                <button 
                  type="submit"
                  className="w-full bg-primary hover:bg-primary/90 text-white py-4 rounded-xl font-bold transition-all shadow-lg shadow-primary/20"
                >
                  Create Group ({selectedMembers.length + 1} People)
                </button>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
