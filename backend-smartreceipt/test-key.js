// debug-models.js
require("dotenv").config();

const apiKey = process.env.GEMINI_API_KEY;
const url = `https://generativelanguage.googleapis.com/v1beta/models?key=${apiKey}`;

async function getModels() {
  console.log("🔍 Connecting to Google API...");
  
  try {
    const response = await fetch(url);
    const data = await response.json();

    if (data.error) {
      console.error("❌ API Error:", data.error.message);
      return;
    }

    console.log("\n✅ AVAILABLE MODELS (Jo Vision/Image support karte hain):");
    console.log("-----------------------------------------------------");
    
    // Filter models that support 'generateContent' and maybe images
    const visionModels = data.models.filter(m => 
        m.supportedGenerationMethods.includes("generateContent") &&
        (m.name.includes("flash") || m.name.includes("pro") || m.name.includes("vision"))
    );

    visionModels.forEach(model => {
      // Humein sirf 'name' chahiye jo 'models/' k baad ho
      console.log(`👉 "${model.name.replace("models/", "")}"`);
    });

    console.log("-----------------------------------------------------");
    console.log("👆 Inmein se koi ek naam copy karke aiService.js mein dalein.");

  } catch (error) {
    console.error("❌ Network Error:", error.message);
  }
}

getModels();