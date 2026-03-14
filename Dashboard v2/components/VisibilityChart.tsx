'use client';

import { Area, AreaChart, ResponsiveContainer, Tooltip, XAxis, YAxis, CartesianGrid } from 'recharts';

const data = [
  { date: 'Jan 29', score: 95 },
  { date: 'Jan 30', score: 87 },
  { date: 'Jan 31', score: 96 },
  { date: 'Feb 01', score: 78 },
  { date: 'Feb 02', score: 85 },
  { date: 'Feb 03', score: 90 },
  { date: 'Feb 04', score: 92 },
  { date: 'Feb 05', score: 78 },
  { date: 'Feb 06', score: 83 },
  { date: 'Feb 07', score: 88 },
  { date: 'Feb 08', score: 82 },
];

export function VisibilityChart() {
  return (
    <div className="bg-[#0f0f0f] border border-zinc-800 rounded-xl p-6 flex flex-col gap-6 h-[400px]">
      <div className="flex flex-col gap-1">
        <h3 className="text-lg font-medium text-zinc-100">Brand visibility</h3>
        <p className="text-sm text-zinc-400">Percentage of AI answers about Business credit cards that mention Rho</p>
      </div>

      <div className="flex items-end justify-between">
        <div className="flex flex-col gap-1">
          <span className="text-sm font-medium text-zinc-400">Visibility score</span>
          <span className="text-3xl font-semibold tracking-tight">89.8%</span>
        </div>
        <div className="flex items-center gap-2 mb-1">
          <div className="flex items-center gap-1 px-2 py-1 bg-emerald-500/10 text-emerald-400 rounded text-sm font-medium">
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m5 12 7-7 7 7"/><path d="M12 19V5"/></svg>
            1%
          </div>
          <span className="text-sm text-zinc-500">vs last week</span>
        </div>
      </div>

      <div className="flex-1 w-full min-h-0">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={data} margin={{ top: 10, right: 0, left: -20, bottom: 0 }}>
            <defs>
              <linearGradient id="colorScore" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#10b981" stopOpacity={0.3} />
                <stop offset="95%" stopColor="#10b981" stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" vertical={true} horizontal={true} stroke="#27272a" />
            <XAxis 
              dataKey="date" 
              axisLine={false} 
              tickLine={false} 
              tick={{ fill: '#71717a', fontSize: 12 }}
              dy={10}
            />
            <YAxis 
              axisLine={false} 
              tickLine={false} 
              tick={{ fill: '#71717a', fontSize: 12 }}
              tickFormatter={(value) => `${value}%`}
              domain={[0, 100]}
              ticks={[0, 25, 50, 75, 100]}
            />
            <Tooltip 
              contentStyle={{ backgroundColor: '#18181b', border: '1px solid #27272a', borderRadius: '8px', color: '#fff' }}
              itemStyle={{ color: '#10b981' }}
            />
            <Area 
              type="monotone" 
              dataKey="score" 
              stroke="#10b981" 
              strokeWidth={2}
              fillOpacity={1} 
              fill="url(#colorScore)" 
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
