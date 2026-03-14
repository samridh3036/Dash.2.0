'use client';

import { ExternalLink } from 'lucide-react';
import { PieChart, Pie, Cell, ResponsiveContainer } from 'recharts';

const citedDomains = [
  { domain: 'rho.com', count: 142, percentage: 45 },
  { domain: 'forbes.com', count: 89, percentage: 28 },
  { loss: 'techcrunch.com', count: 45, percentage: 14 },
  { domain: 'wsj.com', count: 24, percentage: 8 },
  { domain: 'bloomberg.com', count: 15, percentage: 5 },
];

const pieData = [
  { name: 'rho.com', value: 45, color: '#f59e0b' }, // amber-500
  { name: 'Others', value: 55, color: '#27272a' }, // zinc-800
];

export function CitationSection() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-6">
      <div className="bg-[#0f0f0f] border border-zinc-800 rounded-xl p-6 flex flex-col items-center gap-4">
        <h3 className="text-lg font-medium text-zinc-100 self-start">Brand Website Citation</h3>
        <div className="relative w-48 h-48 flex items-center justify-center mt-2">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={pieData}
                cx="50%"
                cy="50%"
                innerRadius={70}
                outerRadius={90}
                startAngle={90}
                endAngle={-270}
                dataKey="value"
                stroke="none"
                cornerRadius={4}
                paddingAngle={2}
              >
                {pieData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
            </PieChart>
          </ResponsiveContainer>
          <div className="absolute inset-0 flex items-center justify-center flex-col">
            <span className="text-4xl font-bold tracking-tight text-white">45%</span>
          </div>
        </div>
        <p className="text-sm text-zinc-500 text-center mt-2">Percentage of responses citing rho.com</p>
      </div>

      <div className="md:col-span-2 bg-[#0f0f0f] border border-zinc-800 rounded-xl p-6">
        <h3 className="text-lg font-medium text-zinc-100 mb-6">Top Cited Domains</h3>
        <div className="space-y-4">
          {citedDomains.map((item, index) => (
            <div key={index} className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <span className="text-zinc-500 font-mono text-sm w-4">{index + 1}</span>
                <span className="font-medium text-zinc-200 flex items-center gap-2">
                  {item.domain || item.loss}
                  <ExternalLink className="w-3 h-3 text-zinc-500" />
                </span>
              </div>
              <div className="flex items-center gap-4 w-1/2">
                <div className="flex-1 h-2 bg-zinc-800 rounded-full overflow-hidden">
                  <div 
                    className="h-full bg-emerald-500/50 rounded-full" 
                    style={{ width: `${item.percentage}%` }}
                  />
                </div>
                <span className="text-sm text-zinc-400 w-12 text-right">{item.percentage}%</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
