import { useRef, useState, useCallback } from "react";
import Webcam from "react-webcam";

export default function CameraUpload({ onUpload }: { onUpload: (file: File) => void }) {
  const webcamRef = useRef<Webcam>(null);
  const [image, setImage] = useState<string | null>(null);

  // 📷 Capture from live webcam
  const capture = useCallback(() => {
    if (webcamRef.current) {
      const imgSrc = webcamRef.current.getScreenshot();
      setImage(imgSrc);
    }
  }, [webcamRef]);

  // 📁 Upload file from device
  const handleUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setImage(URL.createObjectURL(file));
    }
  };

  // 🚀 Convert preview to File and send to parent (page.tsx)
  const handlePredict = async () => {
    if (!image) return;
    
    // Convert the base64/blob image back into a File object for the backend
    const blob = await fetch(image).then((res) => res.blob());
    const file = new File([blob], "eco-scan.jpg", { type: "image/jpeg" });
    
    onUpload(file);
  };

  return (
    <div className="flex flex-col items-center w-full">
      
      {/* 🖼️ VIEWFINDER AREA */}
      <div className="relative w-full max-w-sm aspect-video bg-black/5 dark:bg-white/5 rounded-2xl overflow-hidden border-2 border-white/20 dark:border-white/10 shadow-inner mb-6 flex items-center justify-center">
        {!image ? (
          <Webcam
            ref={webcamRef}
            screenshotFormat="image/jpeg"
            className="w-full h-full object-cover"
            videoConstraints={{ facingMode: "environment" }} // Tries to use rear camera on mobile
          />
        ) : (
          <img
            src={image}
            alt="Captured waste"
            className="w-full h-full object-cover animate-in fade-in duration-300"
          />
        )}
        
        {/* Scanner overlay effect when live */}
        {!image && (
          <div className="absolute inset-0 pointer-events-none border-[3px] border-emerald-500/30 rounded-2xl">
            <div className="w-full h-1 bg-emerald-500/50 shadow-[0_0_15px_rgba(16,185,129,0.8)] animate-[scan_2s_ease-in-out_infinite]"></div>
          </div>
        )}
      </div>

      {/* 🎯 ACTION BUTTONS */}
      {!image ? (
        // STATE 1: Ready to capture
        <div className="flex flex-col sm:flex-row gap-3 w-full justify-center">
          <button
            onClick={capture}
            className="bg-gradient-to-r from-emerald-600 to-green-500 hover:from-emerald-500 hover:to-green-400 text-white px-6 py-3 rounded-full font-bold shadow-lg flex-1 flex items-center justify-center gap-2 transition-transform hover:-translate-y-1"
          >
            <span>📸</span> Capture
          </button>

          <label className="bg-white/50 dark:bg-black/50 hover:bg-white/80 dark:hover:bg-black/80 text-foreground border border-foreground/10 px-6 py-3 rounded-full cursor-pointer font-bold shadow-sm flex-1 flex items-center justify-center gap-2 transition-transform hover:-translate-y-1">
            <span>📁</span> Upload
            <input
              type="file"
              onChange={handleUpload}
              accept="image/*"
              className="hidden"
            />
          </label>
        </div>
      ) : (
        // STATE 2: Image captured, ready to detect
        <div className="flex flex-col sm:flex-row gap-3 w-full justify-center animate-in slide-in-from-bottom-2">
          <button
            onClick={handlePredict}
            className="bg-blue-600 hover:bg-blue-500 text-white px-6 py-3 rounded-full font-bold shadow-lg flex-[2] flex items-center justify-center gap-2 transition-transform hover:-translate-y-1"
          >
            <span>✨</span> Analyze Waste
          </button>

          <button
            onClick={() => setImage(null)}
            className="bg-red-500/10 hover:bg-red-500/20 text-red-600 dark:text-red-400 border border-red-500/20 px-6 py-3 rounded-full font-bold flex-1 flex items-center justify-center gap-2 transition-colors"
          >
            <span>❌</span> Retake
          </button>
        </div>
      )}

      {/* Tailwind Animation for the scanner line */}
      <style dangerouslySetInnerHTML={{__html: `
        @keyframes scan {
          0% { transform: translateY(0); }
          50% { transform: translateY(200px); }
          100% { transform: translateY(0); }
        }
      `}} />
    </div>
  );
}