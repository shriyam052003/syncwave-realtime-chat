import { create } from 'zustand';

interface Message {
  _id: string;
  sender: {
    _id: string;
    username: string;
    avatar: string;
  };
  content: string;
  type?: string;
  createdAt: string;
  isMe?: boolean;
  status?: 'sending' | 'sent' | 'delivered' | 'read';
}

interface ChatState {
  messages: Message[];
  activeChat: any | null;
  setMessages: (messages: Message[]) => void;
  addMessage: (message: Message) => void;
  updateMessageStatus: (messageId: string, status: Message['status']) => void;
  setActiveChat: (chat: any) => void;
}

export const useChatStore = create<ChatState>((set) => ({
  messages: [],
  activeChat: null,
  setMessages: (messages) => set({ messages }),
  addMessage: (message) => set((state) => ({ messages: [...state.messages, message] })),
  updateMessageStatus: (messageId, status) => set((state) => ({
    messages: state.messages.map(m => m._id === messageId ? { ...m, status } : m)
  })),
  setActiveChat: (chat) => set({ activeChat: chat }),
}));
