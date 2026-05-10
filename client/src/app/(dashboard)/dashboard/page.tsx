'use client';

import { useEffect } from 'react';
import { motion } from 'framer-motion';
import { 
  MoreVertical, 
  Phone, 
  Video,
  Info,
  Check,
  CheckCheck,
  Clock,
  FileText,
  Download
} from 'lucide-react';
import { ChatSidebar } from '@/components/dashboard/ChatSidebar';
import { ChatInput } from '@/components/dashboard/ChatInput';
import { useChatStore } from '@/store/useChatStore';
import { useSocket } from '@/hooks/useSocket';

export default function DashboardPage() {
  const { messages, activeChat, addMessage, updateMessageStatus } = useChatStore();
  const { socket, isConnected } = useSocket();

  useEffect(() => {
    if (socket) {
      socket.on('receive_message', (data) => {
        addMessage({
          ...data,
          isMe: false,
          _id: Date.now().toString(),
          createdAt: new Date().toISOString(),
        });
      });

      return () => {
        socket.off('receive_message');
      };
    }
  }, [socket, addMessage]);

  const handleSendMessage = (content: string, type: string) => {
    if (!activeChat || !socket) return;

    const messageId = Date.now().toString();
    const messageData = {
      _id: messageId,
      receiverId: activeChat._id,
      content,
      type,
      sender: {
        _id: 'me',
        username: 'Me',
        avatar: '',
      },
      createdAt: new Date().toISOString(),
      isMe: true,
      status: 'sending' as const,
    };

    addMessage(messageData);
    
    socket.emit('send_message', messageData, (response: any) => {
      if (response?.status === 'sent') {
        updateMessageStatus(messageId, 'sent');
      }
    });
  };

  return (
    <div className="flex-1 flex flex-col h-full overflow-hidden">
      {activeChat ? (
          <>
            <header className="h-20 glass border-b border-white/5 px-6 flex items-center justify-between shrink-0">
              <div className="flex items-center gap-4">
                <div className="relative">
                  <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-indigo-500 to-purple-500 shadow-lg" />
                  <div className={`absolute -bottom-1 -right-1 w-4 h-4 rounded-full border-2 border-[#0f1117] ${activeChat.status === 'online' ? 'bg-green-500' : 'bg-slate-500'}`} />
                </div>
                <div>
                  <h2 className="font-bold text-white">{activeChat.username}</h2>
                  <p className={`text-xs font-medium ${activeChat.status === 'online' ? 'text-green-500' : 'text-slate-500'}`}>
                    {activeChat.status === 'online' ? 'Online' : 'Offline'}
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <button className="p-3 hover:bg-white/5 rounded-xl text-slate-400 hover:text-white transition-all"><Phone className="w-5 h-5" /></button>
                <button className="p-3 hover:bg-white/5 rounded-xl text-slate-400 hover:text-white transition-all"><Video className="w-5 h-5" /></button>
                <div className="w-px h-6 bg-white/5 mx-2" />
                <button className="p-3 hover:bg-white/5 rounded-xl text-slate-400 hover:text-white transition-all"><Info className="w-5 h-5" /></button>
                <button className="p-3 hover:bg-white/5 rounded-xl text-slate-400 hover:text-white transition-all"><MoreVertical className="w-5 h-5" /></button>
              </div>
            </header>

            <div className="flex-1 overflow-y-auto p-6 space-y-6 custom-scrollbar">
              {messages.length === 0 && (
                <div className="h-full flex flex-col items-center justify-center text-slate-500">
                  <p className="text-sm">No messages yet. Start the conversation!</p>
                </div>
              )}
              {messages.map((msg) => (
                <motion.div
                  key={msg._id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className={`flex ${msg.isMe ? 'justify-end' : 'justify-start'}`}
                >
                  <div className={`max-w-[70%]`}>
                    <div className={`
                      px-5 py-3 rounded-2xl relative
                      ${msg.isMe 
                        ? 'bg-primary text-white rounded-tr-none shadow-lg' 
                        : 'bg-white/5 border border-white/5 text-slate-200 rounded-tl-none'}
                    `}>
                      {msg.type === 'text' && <p className="text-sm leading-relaxed">{msg.content}</p>}
                      {msg.type === 'image' && (
                        <div className="rounded-lg overflow-hidden mb-1">
                          <img src={msg.content} alt="Shared media" className="max-w-full h-auto" />
                        </div>
                      )}
                      {msg.type === 'file' && (
                        <div className="flex items-center gap-3 bg-black/20 p-3 rounded-xl border border-white/5">
                          <div className="w-10 h-10 bg-white/10 rounded-lg flex items-center justify-center">
                            <FileText className="w-5 h-5 text-white" />
                          </div>
                          <div className="flex-1 min-w-0">
                            <p className="text-xs font-medium truncate">Document Shared</p>
                            <p className="text-[10px] opacity-50">Click to download</p>
                          </div>
                          <a href={msg.content} target="_blank" className="p-2 hover:bg-white/10 rounded-lg transition-all">
                            <Download className="w-4 h-4" />
                          </a>
                        </div>
                      )}
                      <div className={`flex items-center gap-1 mt-1 ${msg.isMe ? 'justify-end' : 'justify-start'}`}>
                        <span className="text-[10px] opacity-50">
                          {new Date(msg.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                        </span>
                        {msg.isMe && (
                          <span className="ml-1">
                            {msg.status === 'sending' ? (
                              <Clock className="w-3 h-3 text-white/50" />
                            ) : msg.status === 'sent' ? (
                              <Check className="w-3 h-3 text-white/70" />
                            ) : (
                              <CheckCheck className="w-3 h-3 text-white" />
                            )}
                          </span>
                        )}
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>

            <ChatInput onSendMessage={handleSendMessage} isConnected={isConnected} />
          </>
        ) : (
          <div className="flex-1 flex flex-col items-center justify-center text-center p-8 bg-[#0b0e14]">
            <motion.div 
              animate={{ y: [0, -10, 0] }}
              transition={{ repeat: Infinity, duration: 2 }}
              className="w-24 h-24 bg-primary/10 rounded-[2rem] flex items-center justify-center mb-6 text-primary shadow-2xl shadow-primary/10"
            >
              <FileText className="w-12 h-12" />
            </motion.div>
            <h2 className="text-3xl font-bold text-white mb-2">SyncWave</h2>
            <p className="text-slate-400 max-w-sm">Secure, scalable, and lightning-fast communication for your distributed team.</p>
          </div>
        )}
    </div>
  );
}
