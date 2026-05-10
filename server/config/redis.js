const Redis = require('ioredis');

let redis;
let isRedisConnected = false;

try {
  redis = new Redis(process.env.REDIS_URL, {
    maxRetriesPerRequest: 1,
    enableOfflineQueue: false,
    connectTimeout: 2000,
  });

  redis.on('connect', () => {
    console.log('Redis connected');
    isRedisConnected = true;
  });

  redis.on('error', (err) => {
    // Silently fail for demo mode
    isRedisConnected = false;
  });
} catch (e) {
  isRedisConnected = false;
}

const getIsRedisConnected = () => isRedisConnected;

module.exports = { redis, getIsRedisConnected };
