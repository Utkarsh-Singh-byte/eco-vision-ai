import os
import io
import numpy as np
import tensorflow as tf
from fastapi import FastAPI, File, UploadFile, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel  # Added for the chat endpoint
from PIL import Image
from dotenv import load_dotenv
from google import genai  # Modern 2026 SDK

# ================================
# ⚙️ CONFIGURATION & SETUP
# ================================
load_dotenv()
api_key = os.getenv("GOOGLE_API_KEY")

# Initialize the new Gemini Client
client = genai.Client(api_key=api_key)

app = FastAPI(title="EcoVerify Waste Detection API")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_methods=["*"],
    allow_headers=["*"],
)

# ================================
# 🧠 MODEL LOADING
# ================================
MODEL_PATH = "waste_model.h5"
try:
    model = tf.keras.models.load_model(MODEL_PATH)
    print("✅ Local Waste Model Loaded")
except Exception as e:
    print(f"❌ Error loading model: {e}")

CLASS_NAMES = [
    'battery', 'biological', 'brown-glass', 'cardboard', 
    'clothes', 'green-glass', 'metal', 'paper', 
    'plastic', 'shoes', 'trash', 'white-glass'
]

def preprocess_image(image_bytes):
    img = Image.open(io.BytesIO(image_bytes)).convert('RGB')
    img = img.resize((224, 224))
    img_array = np.array(img) / 255.0
    return np.expand_dims(img_array, axis=0)

# ================================
# 🤖 GEMINI 2.5 FLASH FUNCTION (SCANNER)
# ================================
def generate_ai_suggestion(waste_type):
    try:
        prompt = f"""
        Analyze this waste type: {waste_type}
        CRITICAL INSTRUCTION: Do NOT use markdown. Use ALL CAPS for headings.
        Provide:
        - ⏳ DECOMPOSITION TIME
        - 🌍 ENVIRONMENTAL IMPACT
        - 💡 REUSE IDEAS
        - 🗑️ DISPOSAL METHOD
        - 🌱 ECO-FRIENDLY TIP
        """
        
        # New syntax for Gemini 2.5 Flash
        response = client.models.generate_content(
            model="gemini-2.5-flash",
            contents=prompt
        )
        return response.text
    except Exception as e:
        return f"AI SUGGESTION ERROR: {str(e)}"

# ================================
# 🚀 API ENDPOINTS
# ================================

# 1. Image Prediction Endpoint
@app.post("/predict")
async def predict(file: UploadFile = File(...)):
    try:
        contents = await file.read()
        input_data = preprocess_image(contents)

        # Local Prediction
        predictions = model.predict(input_data)
        idx = np.argmax(predictions[0])
        label = CLASS_NAMES[idx]
        
        # Gemini 2.5 Prediction
        ai_suggestion = generate_ai_suggestion(label)

        return {
            "prediction": {"label": label, "confidence": float(predictions[0][idx])},
            "ai_data": ai_suggestion
        }
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

# ================================
# 💬 INTERACTIVE CHAT ENDPOINT
# ================================

# Data model for incoming chat requests
class ChatRequest(BaseModel):
    message: str

# 2. Interactive Chat Endpoint
@app.post("/chat")
async def chat_with_gemini(request: ChatRequest):
    try:
        system_prompt = f"""
        You are EcoVision AI, a helpful environmental assistant.
        Answer the user's question clearly and concisely.
        User question: {request.message}
        """
        
        response = client.models.generate_content(
            model="gemini-2.5-flash",
            contents=system_prompt
        )
        return {"reply": response.text}
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)