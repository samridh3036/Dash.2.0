import { ArrowUpRight, ArrowDownRight } from 'lucide-react';
import { clsx } from 'clsx';

interface MetricCardProps {
  title: string;
  value: string;
  change: number;
  changeLabel?: string;
}

export function MetricCard({ title, value, change, changeLabel = 'vs last week' }: MetricCardProps) {
  const isPositive = change >= 0;

  return (
    <div className="bg-[#0f0f0f] border border-zinc-800 rounded-xl p-5 flex flex-col gap-2">
      <div className="text-sm font-medium text-zinc-400">{title}</div>
      <div className="flex items-end justify-between">
        <div className="text-3xl font-semibold tracking-tight">{value}</div>
        <div className="flex items-center gap-1.5 mb-1">
          <div
            className={clsx(
              "flex items-center gap-0.5 px-1.5 py-0.5 rounded text-xs font-medium",
              isPositive ? "bg-emerald-500/10 text-emerald-400" : "bg-rose-500/10 text-rose-400"
            )}
          >
            {isPositive ? <ArrowUpRight className="w-3 h-3" /> : <ArrowDownRight className="w-3 h-3" />}
            {Math.abs(change)}%
          </div>
          {changeLabel && <span className="text-xs text-zinc-500">{changeLabel}</span>}
        </div>
      </div>
    </div>
  );
}
