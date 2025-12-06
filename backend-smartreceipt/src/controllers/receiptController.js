const { PrismaClient } = require('@prisma/client');
const { Queue } = require('bullmq');
const connection = require('../config/redis');

const prisma = new PrismaClient();
const receiptQueue = new Queue('receipt-queue', { connection });

exports.uploadReceipt = async (req, res) => {
  try {
    // 1. Check agar files aayi hain
    if (!req.files || req.files.length === 0) {
      return res.status(400).json({ error: 'No images uploaded' });
    }

    console.log(`📥 Received ${req.files.length} files.`);

    const uploadedReceipts = [];

    // 2. Loop through all files
    for (const file of req.files) {
        
        // Database Entry
        const receipt = await prisma.receipt.create({
            data: {
                imageUrl: file.path,
                originalName: file.originalname,
                status: 'QUEUED'
            }
        });

        // Add to Queue (Worker ek ek karke uthayega)
        await receiptQueue.add('process-receipt', {
            receiptId: receipt.id,
            filePath: file.path
        });

        console.log(`🚀 Receipt ${receipt.id} added to Queue`);
        uploadedReceipts.push(receipt);
    }

    // 3. Response
    res.status(201).json({
      message: `${uploadedReceipts.length} receipts queued successfully!`,
      data: uploadedReceipts
    });

  } catch (error) {
    console.error("Upload Error:", error);
    res.status(500).json({ error: 'Server Error' });
  }
};

exports.getAllReceipts = async (req, res) => {
    try {
      const receipts = await prisma.receipt.findMany({
        orderBy: { createdAt: 'desc' }
      });
      res.json(receipts);
    } catch (error) {
      res.status(500).json({ error: 'Server Error' });
    }
};