// src/config/redis.js
const IORedis = require('ioredis');
require('dotenv').config();

// Redis Connection Setup
const connection = new IORedis(process.env.REDIS_URL, {
  maxRetriesPerRequest: null,
  // 👇👇👇 YE LINE ADD KAREIN 👇👇👇
  tls: {
    rejectUnauthorized: false // Yeh zaroori hai Upstash ke liye
  }
});

connection.on('connect', () => {
    console.log("✅ Redis Connected Successfully!");
});

connection.on('error', (err) => {
    // Sirf critical errors show karo, reconnection logs ignore karo
    if (err.code !== 'ECONNRESET') {
        console.error("❌ Redis Error:", err.message);
    }
});

module.exports = connection;