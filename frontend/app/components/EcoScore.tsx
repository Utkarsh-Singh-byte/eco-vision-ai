export default function EcoScore({ wasteType }: { wasteType: string }) {
  if (!wasteType) return null;

  let score = 'C';
  let color = 'text-yellow-500';

  const type = wasteType.toLowerCase();

  // 🟢 A+ Tier (Highly Recyclable or Compostable)
  if (['cardboard', 'paper', 'brown-glass', 'green-glass', 'white-glass', 'metal', 'biological'].includes(type)) {
    score = 'A+';
    color = 'text-green-500';
  } 
  // 🔵 B Tier (Reusable / Donatable / Conditional Recycling)
  else if (['clothes', 'shoes', 'plastic'].includes(type)) {
    score = 'B';
    color = 'text-blue-500';
  } 
  // 🔴 F Tier (Hazardous or pure landfill)
  else if (['battery', 'trash'].includes(type)) {
    score = 'F';
    color = 'text-red-600';
  }

  return (
    <div className="glass p-6 shadow-lg h-full flex flex-col justify-center items-center text-center border border-white/40 dark:border-white/10 rounded-2xl hover:bg-white/40 dark:hover:bg-black/20 transition-colors">
       <h3 className="text-sm opacity-70 uppercase tracking-wide font-bold mb-2">Eco-Impact Rating</h3>
       <div className={`text-6xl font-black drop-shadow-md ${color} transition-colors duration-500`}>
         {score}
       </div>
    </div>
  );
}