// src/app.js
const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const receiptRoutes = require('./routes/receiptRoutes');

dotenv.config();

const app = express();

// Middlewares
app.use(cors());
app.use(express.json());
app.use('/uploads', express.static('uploads'));

// Routes Register
app.use('/api/receipts', receiptRoutes);

// Test Route
app.get('/', (req, res) => {
  res.send('Backend SmartReceipt is Running! 🚀');
});

// 👇👇👇 YE LINE ZAROORI HAI (Worker Start Karne K Liye) 👇👇👇
require('./jobs/receiptWorker'); 
// 👆👆👆 Iske bina AI process nahi karega

// Server Start
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`✅ Server running on port ${PORT}`);
});