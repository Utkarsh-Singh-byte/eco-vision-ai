# 🌍 EcoVision AI: Intelligent Waste Management System
**8th Semester Major Project | AI-Powered Sustainability Assistant**

EcoVision AI is a full-stack Web 3.0-ready application designed to bridge the gap between waste generation and responsible recycling. By leveraging Computer Vision (CNN) and Large Language Models (LLM), the system identifies waste materials and provides hyper-personalized recycling strategies to reduce carbon footprints.

---

## 🛠️ System Architecture
The project follows a **Decoupled Microservices Architecture**:

1.  **Frontend (Next.js 15):** A high-performance React framework for a seamless User Experience.
2.  **Backend (FastAPI):** An asynchronous Python framework optimized for Machine Learning model serving.
3.  **Vision Engine (TensorFlow):** A Custom CNN (Convolutional Neural Network) model trained to classify waste into categories (Plastic, Metal, Paper, Glass, Organic).
4.  **Intelligence Layer (Gemini 2.0 Flash):** Processes the classification results to generate real-time, context-aware recycling instructions.

---

## 🚀 Key Technical Features
* **Edge-Ready Scanner:** Integrated webcam support using React-Hooks for real-time image capture.
* **Dual-AI Processing:** Uses a hybrid approach—Deterministic AI (CNN) for classification and Generative AI (LLM) for reasoning.
* **Dynamic Dashboard:** Real-time visualization of environmental impact scores based on the detected material.
* **Bilingual Voice Support:** Text-to-Speech (TTS) integration for accessibility.
* **Responsive Glassmorphism UI:** A modern, aesthetic design that works across all devices with Dark/Light mode support.

---

## 📦 Technical Stack
| Layer | Technology |
| :--- | :--- |
| **Frontend** | Next.js, Tailwind CSS, Axios, Framer Motion |
| **Backend** | FastAPI, Python 3.10+, Uvicorn |
| **Machine Learning** | TensorFlow, Keras, NumPy |
| **Generative AI** | Google Gemini SDK |
| **Deployment** | Vercel (Frontend), Render (Backend) |

---

## 🔄 How It Works (The Pipeline)
1.  **Input:** User captures an image of waste via the **Next.js** frontend.
2.  **Classification:** The image is sent to the **FastAPI** backend where the **TensorFlow (.h5)** model predicts the material.
3.  **Augmentation:** The predicted label is passed to the **Gemini AI** to fetch "Smart Insights" (e.g., *How to clean the item before recycling*).
4.  **Output:** The user receives a comprehensive breakdown, including an **Eco-Score** and voice-guided instructions.

---

## ⚙️ Installation & Setup

### Prerequisites
* Python 3.10+
* Node.js 18+
* Gemini API Key

### Setup Commands
```bash
# Clone the repository
git clone [https://github.com/Utkarsh-Singh-byte/eco-vision-ai.git](https://github.com/Utkarsh-Singh-byte/eco-vision-ai.git)

# Backend Setup
cd backend
pip install -r requirements.txt
uvicorn main:app --reload

# Frontend Setup
cd ../frontend
npm install
npm run dev




Gemini said
Since this is your 8th-semester engineering project, your README should do more than just list features—it needs to explain the architecture and the technical problem you are solving. This makes it look like a high-level engineering effort rather than just a simple website.

Replace the content in your GitHub README.md with this Optimized Version. It includes a "How it Works" section which is great for viva/presentation prep!

Markdown
# 🌍 EcoVision AI: Intelligent Waste Management System
**8th Semester Major Project | AI-Powered Sustainability Assistant**

EcoVision AI is a full-stack Web 3.0-ready application designed to bridge the gap between waste generation and responsible recycling. By leveraging Computer Vision (CNN) and Large Language Models (LLM), the system identifies waste materials and provides hyper-personalized recycling strategies to reduce carbon footprints.

---

## 🛠️ System Architecture
The project follows a **Decoupled Microservices Architecture**:

1.  **Frontend (Next.js 15):** A high-performance React framework for a seamless User Experience.
2.  **Backend (FastAPI):** An asynchronous Python framework optimized for Machine Learning model serving.
3.  **Vision Engine (TensorFlow):** A Custom CNN (Convolutional Neural Network) model trained to classify waste into categories (Plastic, Metal, Paper, Glass, Organic).
4.  **Intelligence Layer (Gemini 2.0 Flash):** Processes the classification results to generate real-time, context-aware recycling instructions.

---

## 🚀 Key Technical Features
* **Edge-Ready Scanner:** Integrated webcam support using React-Hooks for real-time image capture.
* **Dual-AI Processing:** Uses a hybrid approach—Deterministic AI (CNN) for classification and Generative AI (LLM) for reasoning.
* **Dynamic Dashboard:** Real-time visualization of environmental impact scores based on the detected material.
* **Bilingual Voice Support:** Text-to-Speech (TTS) integration for accessibility.
* **Responsive Glassmorphism UI:** A modern, aesthetic design that works across all devices with Dark/Light mode support.

---

## 📦 Technical Stack
| Layer | Technology |
| :--- | :--- |
| **Frontend** | Next.js, Tailwind CSS, Axios, Framer Motion |
| **Backend** | FastAPI, Python 3.10+, Uvicorn |
| **Machine Learning** | TensorFlow, Keras, NumPy |
| **Generative AI** | Google Gemini SDK |
| **Deployment** | Vercel (Frontend), Render (Backend) |

---

## 🔄 How It Works (The Pipeline)
1.  **Input:** User captures an image of waste via the **Next.js** frontend.
2.  **Classification:** The image is sent to the **FastAPI** backend where the **TensorFlow (.h5)** model predicts the material.
3.  **Augmentation:** The predicted label is passed to the **Gemini AI** to fetch "Smart Insights" (e.g., *How to clean the item before recycling*).
4.  **Output:** The user receives a comprehensive breakdown, including an **Eco-Score** and voice-guided instructions.

---

## ⚙️ Installation & Setup

### Prerequisites
* Python 3.10+
* Node.js 18+
* Gemini API Key

### Setup Commands
```bash
# Clone the repository
git clone [https://github.com/Utkarsh-Singh-byte/eco-vision-ai.git](https://github.com/Utkarsh-Singh-byte/eco-vision-ai.git)

# Backend Setup
cd backend
pip install -r requirements.txt
uvicorn main:app --reload

# Frontend Setup
cd ../frontend
npm install
npm run dev
👨‍💻 Developer
Utkarsh Singh, Anurag Kumar, Apurv Kumar, Sanjeev Kumar, Shashank Singh, Abhinav Kumar
Specialization: Computer Science & Engineering
Project Link: https://github.com/Utkarsh-Singh-byte/eco-vision-ai
