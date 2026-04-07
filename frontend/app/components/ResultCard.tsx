export default function ResultCard({ result }: { result: any }) {
  if (!result || !result.prediction) return null;

  return (
    <div className="glass p-6 shadow-lg h-full flex flex-col justify-center items-center text-center">
      <div className="bg-emerald-100 dark:bg-emerald-900/50 w-16 h-16 rounded-full flex items-center justify-center text-3xl mb-4 shadow-inner">
        🎯
      </div>
      <h3 className="text-sm opacity-70 uppercase tracking-wide font-bold">Identified As</h3>
      {/* FIX: Use .label instead of the whole object */}
      <p className="text-2xl font-extrabold capitalize text-emerald-700 dark:text-emerald-400 mt-1">
        {result.prediction.label}
      </p>
    </div>
  );
}