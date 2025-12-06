const { GoogleGenerativeAI, HarmCategory, HarmBlockThreshold } = require("@google/generative-ai");
const fs = require("fs");
const path = require("path");
require("dotenv").config();

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

// Helper to get correct Mime Type
function getMimeType(filePath) {
    const ext = path.extname(filePath).toLowerCase();
    if (ext === '.png') return 'image/png';
    if (ext === '.webp') return 'image/webp';
    if (ext === '.heic') return 'image/heic';
    return 'image/jpeg'; // Default
}

function encodeImage(filePath) {
    return fs.readFileSync(filePath).toString("base64");
}

async function analyzeReceipt(filePath) {
    try {
        console.log(`🤖 Analyzing Image: ${filePath}`);
        
        // 1. Check File Size
        const stats = fs.statSync(filePath);
        console.log(`📏 File Size: ${(stats.size / 1024).toFixed(2)} KB`);
        
        if (stats.size === 0) throw new Error("File is empty (0 bytes).");

        const base64Image = encodeImage(filePath);
        const mimeType = getMimeType(filePath);

        console.log(`Sending to Gemini 2.5 Flash as ${mimeType}...`);

        const model = genAI.getGenerativeModel({ model: "gemini-2.5-flash" });

        // 2. Aggressive Prompt
        const prompt = `
            You are an advanced OCR AI for receipts.
            Analyze this image carefully. Even if the text is blurry or handwritten, try to infer the details.
            
            Extract these fields in JSON:
            - merchantName (Name of the shop/store. If not found, look for the biggest text at top)
            - receiptDate (YYYY-MM-DD. If year is missing, assume 2025)
            - totalAmount (Look for 'Total', 'Grand Total', or the largest number at the bottom)
            - items (Array of items. If unsure, leave empty array [])

            IMPORTANT: Return ONLY valid JSON.
        `;

        const imagePart = {
            inlineData: {
                data: base64Image,
                mimeType: mimeType, // Dynamic Mime Type
            },
        };
        
        const result = await model.generateContent({
            contents: [{ role: "user", parts: [{ text: prompt }, imagePart] }],
            safetySettings: [
                { category: HarmCategory.HARM_CATEGORY_HARASSMENT, threshold: HarmBlockThreshold.BLOCK_NONE },
                { category: HarmCategory.HARM_CATEGORY_HATE_SPEECH, threshold: HarmBlockThreshold.BLOCK_NONE },
                { category: HarmCategory.HARM_CATEGORY_SEXUALLY_EXPLICIT, threshold: HarmBlockThreshold.BLOCK_NONE },
                { category: HarmCategory.HARM_CATEGORY_DANGEROUS_CONTENT, threshold: HarmBlockThreshold.BLOCK_NONE },
            ]
        });

        const response = await result.response;
        let text = response.text();

        console.log("🤖 Raw Gemini Response:", text);
        
        text = text.replace(/```json/g, "").replace(/```/g, "").trim();
        return JSON.parse(text);

    } catch (error) {
        console.error("❌ Gemini Error:", error.message);
        return null;
    }
}

module.exports = { analyzeReceipt };