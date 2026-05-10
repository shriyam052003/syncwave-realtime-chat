const redis = require('../config/redis');

const setUserOnline = async (userId, socketId) => {
  await redis.hset('online_users', userId, socketId);
};

const setUserOffline = async (userId) => {
  await redis.hdel('online_users', userId);
};

const getSocketId = async (userId) => {
  return await redis.hget('online_users', userId);
};

const getAllOnlineUsers = async () => {
  const users = await redis.hgetall('online_users');
  return Object.keys(users);
};

module.exports = {
  setUserOnline,
  setUserOffline,
  getSocketId,
  getAllOnlineUsers,
};
