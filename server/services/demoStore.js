// Demo Store - In-memory fallback for demonstration purposes
const users = [];
const messages = [];

const demoStore = {
  users: {
    find: (query) => {
      if (query.$or) {
        return users.find(u => u.email === query.$or[0].email || u.username === query.$or[1].username);
      }
      if (query.email) return users.find(u => u.email === query.email);
      return null;
    },
    create: (data) => {
      const newUser = { ...data, _id: Math.random().toString(36).substr(2, 9), createdAt: new Date() };
      users.push(newUser);
      return newUser;
    },
    findById: (id) => users.find(u => u._id === id),
  },
  messages: {
    create: (data) => {
      const newMsg = { ...data, _id: Date.now().toString(), createdAt: new Date() };
      messages.push(newMsg);
      return newMsg;
    },
    find: (query) => {
      // Basic filter for direct messages or groups
      return messages.filter(m => {
        if (query.group) return m.group === query.group;
        return (m.sender === query.$or[0].sender && m.receiver === query.$or[0].receiver) ||
               (m.sender === query.$or[1].sender && m.receiver === query.$or[1].receiver);
      });
    }
  }
};

module.exports = demoStore;
