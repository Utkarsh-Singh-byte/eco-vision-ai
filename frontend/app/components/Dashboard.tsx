export default function Dashboard({ result }: { result: any }) {
  if (!result || !result.prediction) return null;

  // Convert the decimal confidence (e.g., 0.956) to a whole number percentage (96)
  const confidencePercent = Math.round(result.prediction.confidence * 100);

  return (
    <div className="glass p-6 shadow-lg border border-white/40 dark:border-white/10 relative overflow-hidden">
      <div className="absolute -left-20 -top-20 w-40 h-40 bg-emerald-400/20 rounded-full blur-3xl pointer-events-none"></div>
      
      <h3 className="text-xl font-bold border-b border-foreground/10 pb-3 flex items-center gap-2 mb-4">
        📊 Analysis Overview
      </h3>
      
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
        <div className="bg-white/40 dark:bg-black/40 p-4 rounded-xl shadow-sm border border-white/30 dark:border-white/5">
          <p className="text-xs opacity-70 uppercase tracking-wide font-bold">Detected Item</p>
          {/* FIX: Use .label instead of the whole object */}
          <p className="text-xl font-extrabold capitalize mt-1 text-emerald-700 dark:text-emerald-400">
            {result.prediction.label}
          </p>
        </div>

        <div className="bg-white/40 dark:bg-black/40 p-4 rounded-xl shadow-sm border border-white/30 dark:border-white/5">
          <p className="text-xs opacity-70 uppercase tracking-wide font-bold">Confidence</p>
          {/* FIX: Use the calculated percentage */}
          <p className="text-xl font-extrabold mt-1">
            {confidencePercent}%
          </p>
        </div>

        <div className="col-span-2 flex flex-col justify-center bg-white/40 dark:bg-black/40 p-4 rounded-xl shadow-sm border border-white/30 dark:border-white/5 text-left">
          <div className="flex justify-between items-end mb-2">
            <p className="text-xs opacity-70 uppercase tracking-wide font-bold">Accuracy Meter</p>
            <span className="text-xs font-bold opacity-70">{confidencePercent}%</span>
          </div>
          <div className="w-full bg-gray-300 dark:bg-gray-700 rounded-full h-3 overflow-hidden shadow-inner">
            <div 
              className="bg-gradient-to-r from-emerald-400 to-green-600 h-full rounded-full transition-all duration-1000 ease-out" 
              style={{ width: `${confidencePercent}%` }}
            ></div>
          </div>
        </div>
      </div>
    </div>
  );
}