import { useState } from "react";

export default function VoiceAssistant({ text }: { text: string }) {
  const [isSpeaking, setIsSpeaking] = useState(false);

  const handleSpeak = () => {
    if (!text || !window.speechSynthesis) return;

    if (isSpeaking) {
      window.speechSynthesis.cancel();
      setIsSpeaking(false);
      return;
    }

    const utterance = new SpeechSynthesisUtterance(text);
    utterance.onend = () => setIsSpeaking(false);
    window.speechSynthesis.speak(utterance);
    setIsSpeaking(true);
  };

  return (
    <button 
      onClick={handleSpeak}
      className={`glass w-12 h-12 flex items-center justify-center rounded-full shadow-lg text-xl hover:scale-110 transition-all duration-300 border border-white/40 dark:border-white/10 ${isSpeaking ? 'bg-emerald-500 text-white animate-pulse' : ''}`}
      aria-label="Read Aloud"
    >
      {isSpeaking ? "🔊" : "🔈"}
    </button>
  );
}