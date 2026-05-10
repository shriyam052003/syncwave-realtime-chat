const http = require('http');
const app = require('./app');
const { connectDB } = require('./config/db');
const { Server } = require('socket.io');
const { createAdapter } = require('@socket.io/redis-adapter');
const { redis, getIsRedisConnected } = require('./config/redis');
const jwt = require('jsonwebtoken');
const { setUserOnline, setUserOffline } = require('./services/presenceService');

const PORT = process.env.PORT || 5000;
const server = http.createServer(app);

connectDB();

const io = new Server(server, {
  cors: {
    origin: process.env.FRONTEND_URL || 'http://localhost:3000',
    methods: ['GET', 'POST'],
    credentials: true,
  },
});

// Redis Adapter for scaling (only if Redis is connected)
if (getIsRedisConnected()) {
  const subClient = redis.duplicate();
  io.adapter(createAdapter(redis, subClient));
  console.log('Socket.IO Redis adapter enabled');
} else {
  console.log('Socket.IO running in single-instance mode (No Redis)');
}

// Socket.IO Authentication Middleware
io.use((socket, next) => {
  const token = socket.handshake.auth.token;
  if (!token) return next(new Error('Authentication error'));

  jwt.verify(token, process.env.JWT_SECRET, (err, decoded) => {
    if (err) return next(new Error('Authentication error'));
    socket.userId = decoded.id;
    next();
  });
});

io.on('connection', async (socket) => {
  const userId = socket.userId;
  console.log(`User connected: ${userId}`);

  // Only track presence if Redis is available, otherwise skip
  if (getIsRedisConnected()) {
    await setUserOnline(userId, socket.id);
  }
  io.emit('user_online', userId);

  socket.on('join_room', (roomId) => {
    socket.join(roomId);
  });

  socket.on('send_message', (data, callback) => {
    if (data.roomId) {
      socket.to(data.roomId).emit('receive_message', data);
    } else if (data.receiverId) {
      io.emit('receive_message', data); // Simple broadcast for demo
    }
    if (callback) callback({ status: 'sent' });
  });

  socket.on('disconnect', async () => {
    if (getIsRedisConnected()) {
      await setUserOffline(userId);
    }
    io.emit('user_offline', userId);
  });
});

server.listen(PORT, () => {
  console.log(`Server running in ${process.env.NODE_ENV} mode on port ${PORT}`);
});
