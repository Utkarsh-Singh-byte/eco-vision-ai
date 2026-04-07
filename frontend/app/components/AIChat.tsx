export default function AIChat({ text }: { text: string }) {
  if (!text) return null;
  return (
    <div className="glass p-6 shadow-lg relative overflow-hidden">
      <h3 className="text-xl font-bold border-b border-foreground/10 pb-2 flex items-center gap-2 mb-4">
        🧠 AI Breakdown
      </h3>
      <div className="whitespace-pre-wrap text-sm md:text-base leading-relaxed opacity-90 font-medium">
        {text}
      </div>
    </div>
  );
}