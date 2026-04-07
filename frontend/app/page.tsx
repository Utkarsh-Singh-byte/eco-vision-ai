"use client";

import { useState } from "react";
import axios from "axios";
import CameraUpload from "./components/CameraUpload";
import ResultCard from "./components/ResultCard";
import EcoScore from "./components/EcoScore";
import ChatBot from "./components/ChatBot";
import DarkToggle from "./components/DarkToggle";
import Dashboard from "./components/Dashboard";
import Loader from "./components/Loader";
import SmartInsights from "./components/SmartInsights";
import VoiceAssistant from "./components/VoiceAssistant";
import AIChat from "./components/AIChat";

export default function Home() {
  const [result, setResult] = useState<any>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleImageUpload = async (file: File) => {
    setIsLoading(true);
    setError(null);
    setResult(null);

    const formData = new FormData();
    formData.append("file", file);

    try {
      const response = await axios.post("http://127.0.0.1:8000/predict", formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });
      // Backend returns: { prediction: {label, confidence}, ai_data: "..." }
      setResult(response.data);
    } catch (err: any) {
      console.error(err);
      setError("Failed to analyze image. Ensure backend is running.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="relative min-h-screen flex flex-col w-full text-foreground">
      <div className="absolute top-4 right-4 md:top-8 md:right-8 z-50 flex gap-3">
        {/* FIX 1: Access ai_data string directly */}
        {result?.ai_data && <VoiceAssistant text={result.ai_data} />}
        <DarkToggle />
      </div>

      <main className="flex-1 w-full max-w-7xl mx-auto p-4 md:p-8 flex flex-col gap-8 md:gap-12">
        
        <header className="text-center space-y-4 mt-8 md:mt-4">
          <div className="inline-flex items-center justify-center p-4 bg-white/20 dark:bg-black/20 rounded-2xl mb-2 backdrop-blur-md shadow-sm">
            <span className="text-4xl md:text-5xl drop-shadow-md">🌍</span>
          </div>
          <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-green-700 to-emerald-500 dark:from-green-400 dark:to-emerald-300">
            EcoVision AI
          </h1>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 md:gap-8 items-start w-full">
          
          <div className="lg:col-span-5 w-full glass p-6 md:p-8 shadow-xl relative overflow-hidden group border border-white/40 dark:border-white/10">
            <div className="absolute top-0 left-0 w-full h-1.5 bg-gradient-to-r from-green-400 to-emerald-600"></div>
            <h2 className="text-2xl font-bold mb-6 flex items-center gap-3">
              <span className="bg-green-100 dark:bg-green-900/50 p-2 rounded-lg">📷</span> Scanner
            </h2>
            <CameraUpload onUpload={handleImageUpload} />
            {error && <p className="text-red-500 mt-4 text-center font-bold">{error}</p>}
          </div>

          <div className="lg:col-span-7 w-full flex flex-col gap-6">
            {isLoading ? (
              <Loader />
            ) : !result ? (
              <div className="glass h-full min-h-[400px] flex flex-col items-center justify-center p-8 text-center border-2 border-dashed border-green-500/30 opacity-80">
                <div className="text-6xl mb-6 opacity-60 animate-pulse">♻️</div>
                <h3 className="text-2xl font-bold mb-2">Awaiting Analysis...</h3>
                <p className="opacity-60 max-w-sm">Upload an image to generate an AI breakdown.</p>
              </div>
            ) : (
              <div className="animate-in fade-in slide-in-from-bottom-4 duration-700 space-y-6">
                <Dashboard result={result} />
                <div className="grid sm:grid-cols-2 gap-6">
                  <ResultCard result={result} />
                  {/* FIX 2: Pass only the label string, NOT result.prediction */}
                  <EcoScore wasteType={result.prediction.label} />
                </div>
                {/* FIX 3: Pass only the label string */}
                <SmartInsights wasteType={result.prediction.label} />
                {/* FIX 4: Backend key is ai_data */}
                <AIChat text={result.ai_data} />
              </div>
            )}
          </div>
        </div>
      </main>

      <div className="fixed bottom-6 right-6 md:bottom-8 md:right-8 z-[100]">
        {/* FIX 5: Backend key is ai_data */}
        <ChatBot text={result?.ai_data} />
      </div>
    </div>
  );
}