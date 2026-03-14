import { ArrowUp, ArrowDown } from 'lucide-react';
import { clsx } from 'clsx';

const competitors = [
  { id: 1, name: 'Chase', score: 92, change: 5, logo: 'C' },
  { id: 2, name: 'Rho', score: 89.8, change: 1, logo: 'R' },
  { id: 3, name: 'American Express', score: 85.2, change: -1, logo: 'A' },
  { id: 4, name: 'Capital on Tap', score: 78, change: 5, logo: 'C' },
  { id: 5, name: 'US bank', score: 76.9, change: -2, logo: 'U' },
  { id: 6, name: 'Bill', score: 72.3, change: 1.8, logo: 'B' },
];

export function CompetitorList() {
  return (
    <div className="bg-[#0f0f0f] border border-zinc-800 rounded-xl p-6 flex flex-col h-full">
      <h3 className="text-lg font-medium text-zinc-100 mb-6">Brand Industry Ranking</h3>
      
      <div className="flex flex-col gap-4">
        {competitors.map((comp, index) => (
          <div key={comp.id} className="flex items-center justify-between py-2 border-b border-zinc-800/50 last:border-0">
            <div className="flex items-center gap-4">
              <span className="text-zinc-500 w-4 font-mono text-sm">{index + 1}</span>
              <div className="w-6 h-6 rounded bg-zinc-800 flex items-center justify-center text-xs font-bold text-zinc-300">
                {comp.logo}
              </div>
              <span className="font-medium text-zinc-200">{comp.name}</span>
            </div>
            
            <div className="flex items-center gap-4">
              <div className={clsx(
                "flex items-center gap-1 text-sm font-medium",
                comp.change >= 0 ? "text-emerald-400" : "text-rose-400"
              )}>
                {comp.change >= 0 ? <ArrowUp className="w-3 h-3" /> : <ArrowDown className="w-3 h-3" />}
                {Math.abs(comp.change)}%
              </div>
              <span className="font-semibold text-zinc-100 w-12 text-right">{comp.score}%</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
