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
      // Note: Remember to update this URL to your Render URL later!
      const response = await axios.post("http://127.0.0.1:8000/predict", formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });
      setResult(response.data);
    } catch (err: any) {
      console.error(err);
      setError("Failed to analyze image. Ensure backend is running.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="relative min-h-screen flex flex-col items-center w-full text-foreground overflow-x-hidden">
      
      {/* Top Action Bar */}
      <div className="fixed top-4 right-4 md:top-6 md:right-8 z-50 flex gap-3">
        {result?.ai_data && <VoiceAssistant text={result.ai_data} />}
        <DarkToggle />
      </div>

      {/* Main Content Container - Restricted width (5xl) to stop it looking too big */}
      <main className="w-full max-w-5xl px-6 py-6 md:py-10 flex flex-col gap-6 md:gap-8">
        
        {/* Header Section - More compact */}
        <header className="text-center space-y-2 mt-2">
          <div className="inline-flex items-center justify-center p-2 bg-white/20 dark:bg-black/20 rounded-xl mb-1 backdrop-blur-md shadow-sm">
            <span className="text-2xl md:text-3xl">🌍</span>
          </div>
          <h1 className="text-3xl md:text-5xl font-black tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-green-700 to-emerald-500 dark:from-green-400 dark:to-emerald-300">
            EcoVision AI
          </h1>
          <p className="text-xs md:text-sm opacity-60 font-medium uppercase tracking-widest">Sustainability Intelligence</p>
        </header>

        {/* Action Grid - items-stretch makes both sides the same height */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch w-full">
          
          {/* Scanner Card (Left Side) */}
          <div className="lg:col-span-5 w-full glass p-5 md:p-6 shadow-xl relative overflow-hidden border border-white/40 dark:border-white/10 flex flex-col">
            <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-green-400 to-emerald-600"></div>
            <h2 className="text-lg font-bold mb-5 flex items-center gap-3">
              <span className="bg-green-100 dark:bg-green-900/50 p-1.5 rounded-lg text-base">📷</span> Scanner
            </h2>
            <div className="flex-1 flex flex-col justify-center">
              <CameraUpload onUpload={handleImageUpload} />
            </div>
            {error && <p className="text-red-500 mt-4 text-center text-xs font-bold animate-shake">{error}</p>}
          </div>

          {/* Results Area (Right Side) */}
          <div className="lg:col-span-7 w-full flex flex-col">
            {isLoading ? (
              <div className="glass p-12 h-full flex items-center justify-center"><Loader /></div>
            ) : !result ? (
              /* This placeholder now matches the Scanner height better */
              <div className="glass min-h-[300px] lg:h-full flex flex-col items-center justify-center p-8 text-center border-2 border-dashed border-green-500/20">
                <div className="text-4xl mb-4 opacity-30 animate-bounce">♻️</div>
                <h3 className="text-lg font-bold mb-1">Awaiting Analysis</h3>
                <p className="text-xs opacity-50 max-w-xs">Upload an image to generate an AI breakdown.</p>
              </div>
            ) : (
              <div className="animate-in fade-in slide-in-from-bottom-4 duration-500 space-y-5">
                <Dashboard result={result} />
                <div className="grid sm:grid-cols-2 gap-4">
                  <ResultCard result={result} />
                  <EcoScore wasteType={result.prediction.label} />
                </div>
                <SmartInsights wasteType={result.prediction.label} />
                <AIChat text={result.ai_data} />
              </div>
            )}
          </div>
        </div>
      </main>

      {/* ChatBot Trigger */}
      <div className="fixed bottom-6 right-6 md:bottom-8 md:right-8 z-[100]">
        <ChatBot text={result?.ai_data} />
      </div>
    </div>
  );
}