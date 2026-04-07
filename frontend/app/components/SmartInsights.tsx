export default function SmartInsights({ wasteType }: { wasteType: string }) {
  if (!wasteType) return null;

  const type = wasteType.toLowerCase();
  
  let insight = "";
  let icon = "💡";
  let colorClass = "border-emerald-500 bg-gradient-to-r from-emerald-500/10 to-transparent";

  // Match the 12 specific classes
  if (['brown-glass', 'green-glass', 'white-glass', 'cardboard', 'paper', 'metal'].includes(type)) {
    insight = `Great news! ${type.replace('-', ' ').toUpperCase()} is highly recyclable. Ensure it is clean and dry before binning it.`;
    icon = "♻️";
  } 
  else if (type === 'biological') {
    insight = "This is organic waste! Instead of the trash, it is perfect for composting to create nutrient-rich soil.";
    icon = "🌱";
  } 
  else if (['clothes', 'shoes'].includes(type)) {
    insight = "Textiles shouldn't go in the trash. Consider donating, reselling, or taking them to a fabric recycling center.";
    icon = "👕";
    colorClass = "border-blue-500 bg-gradient-to-r from-blue-500/10 to-transparent";
  } 
  else if (type === 'plastic') {
    insight = "Plastics take centuries to degrade. Check the resin number on the bottom to see if your local facility accepts it.";
    icon = "⚠️";
    colorClass = "border-yellow-500 bg-gradient-to-r from-yellow-500/10 to-transparent";
  } 
  else if (type === 'battery') {
    insight = "DANGER: Batteries contain toxic heavy metals. NEVER put them in regular bins. Take them to an e-waste drop-off.";
    icon = "☣️";
    colorClass = "border-red-600 bg-gradient-to-r from-red-600/10 to-transparent";
  } 
  else if (type === 'trash') {
    insight = "This item appears to be general landfill trash. Try to reduce your future consumption of single-use items like this.";
    icon = "🗑️";
    colorClass = "border-gray-500 bg-gradient-to-r from-gray-500/10 to-transparent";
  }

  return (
    <div className={`glass p-5 shadow-lg border-l-4 ${colorClass} border-t border-r border-b border-white/40 dark:border-white/10 rounded-xl transition-colors duration-500`}>
      <h3 className="font-bold text-lg mb-1 flex items-center gap-2">
        <span>{icon}</span> Quick Insight
      </h3>
      <p className="opacity-80 text-sm md:text-base">
        {insight}
      </p>
    </div>
  );
}