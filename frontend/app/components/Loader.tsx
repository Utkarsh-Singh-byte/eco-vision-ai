export default function Loader() {
  return (
    <div className="glass h-full min-h-[400px] flex flex-col items-center justify-center p-8 text-center">
      <div className="relative w-24 h-24 mb-6">
        <div className="absolute inset-0 border-4 border-emerald-200 dark:border-emerald-900 rounded-full"></div>
        <div className="absolute inset-0 border-4 border-emerald-500 rounded-full border-t-transparent animate-spin"></div>
        <div className="absolute inset-0 flex items-center justify-center text-3xl animate-pulse">🌱</div>
      </div>
      <h3 className="text-2xl font-bold mb-2">AI is Analyzing...</h3>
      <p className="opacity-60">Identifying materials and calculating eco-impact.</p>
    </div>
  );
}