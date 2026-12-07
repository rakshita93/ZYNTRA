const { createClient } = require("redis");
const dotenv = require("dotenv");
dotenv.config();

const redisUrl = process.env.REDIS_URL || "redis://redis:6379";
let redisClient = null;
let isRedisConnected = false;

if (process.env.NODE_ENV !== "test") {
  try {
    redisClient = createClient({
      url: redisUrl,
      socket: {
        connectTimeout: 2000,
        reconnectStrategy: (retries) => {
          if (retries > 3) return new Error("Redis connection attempts exhausted.");
          return 1000;
        },
      },
    });

    redisClient.on("connect", () => {
      isRedisConnected = true;
      console.log("✅ [Redis] Connected successfully to cache store.");
    });

    redisClient.on("error", () => {
      isRedisConnected = false;
      // Silent warn so standalone dev does not crash
    });

    redisClient.connect().catch(() => {
      isRedisConnected = false;
      console.warn("⚠️ [Redis] Offline or unreachable. Caching layer is bypassed safely.");
    });
  } catch {
    isRedisConnected = false;
  }
}

const getCache = async (key) => {
  if (!isRedisConnected || !redisClient) return null;
  try {
    const data = await redisClient.get(key);
    return data ? JSON.parse(data) : null;
  } catch (err) {
    return null;
  }
};

const setCache = async (key, value, ttlSeconds = 300) => {
  if (!isRedisConnected || !redisClient) return;
  try {
    await redisClient.set(key, JSON.stringify(value), { EX: ttlSeconds });
  } catch (err) {
    // ignore
  }
};

const delCache = async (key) => {
  if (!isRedisConnected || !redisClient) return;
  try {
    await redisClient.del(key);
  } catch (err) {
    // ignore
  }
};

module.exports = {
  redisClient,
  isRedisConnected: () => isRedisConnected,
  getCache,
  setCache,
  delCache,
};
