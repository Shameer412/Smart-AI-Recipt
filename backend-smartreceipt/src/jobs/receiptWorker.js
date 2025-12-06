// src/jobs/receiptWorker.js
const { Worker } = require('bullmq');
const connection = require('../config/redis');
const { analyzeReceipt } = require('../services/aiService'); 
const { PrismaClient } = require('@prisma/client');

const prisma = new PrismaClient();

console.log("👷 Worker is listening for jobs...");

const worker = new Worker('receipt-queue', async (job) => {
    console.log(`🔄 Job Started: Processing Receipt ID ${job.data.receiptId}`);

    const { receiptId, filePath } = job.data;

    try {
        // Step 1: Status update karo 'PROCESSING'
        await prisma.receipt.update({
            where: { id: receiptId },
            data: { status: 'PROCESSING' }
        });

        // Step 2: AI ko call karo (Qwen)
        const aiData = await analyzeReceipt(filePath);

        if (aiData) {
            // Step 3: Success! DB Update karo
            await prisma.receipt.update({
                where: { id: receiptId },
                data: {
                    merchantName: aiData.merchantName || "Unknown",
                    receiptDate: aiData.receiptDate ? new Date(aiData.receiptDate) : null,
                    totalAmount: aiData.totalAmount || 0,
                    items: aiData.items || [], 
                    status: 'COMPLETED'
                }
            });
            console.log(`✅ Job Finished: Receipt ${receiptId} Updated.`);
        } else {
            throw new Error("AI returned null response");
        }

    } catch (error) {
        console.error(`❌ Job Failed for Receipt ${receiptId}:`, error.message);
        
        // Agar fail ho jaye toh status FAILED karo
        await prisma.receipt.update({
            where: { id: receiptId },
            data: { status: 'FAILED' }
        });
    }

}, { connection });

module.exports = worker;