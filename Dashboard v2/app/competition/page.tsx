'use client';

import { useState } from 'react';
import { 
  ChevronRight, 
  Download, 
  TrendingUp, 
  TrendingDown, 
  AlertCircle, 
  ChevronDown, 
  ChevronUp,
  Trophy,
  Target,
  BarChart3
} from 'lucide-react';
import { 
  ResponsiveContainer, 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  Tooltip, 
  Cell,
  PieChart,
  Pie,
  Legend
} from 'recharts';
import { clsx } from 'clsx';
import { motion, AnimatePresence } from 'motion/react';

// Mock Data
const competitorsData = [
  { name: 'Rho', sov: 22, avgPos: 2.4, trend: '+3.1%', isBrand: true },
  { name: 'Brex', sov: 32, avgPos: 1.8, trend: '+2.4%' },
  { name: 'Ramp', sov: 28, avgPos: 2.1, trend: '+1.1%' },
  { name: 'SAP Concur', sov: 15, avgPos: 3.4, trend: '-0.5%' },
  { name: 'Navan', sov: 12, avgPos: 3.8, trend: '+0.8%' },
  { name: 'Airbase', sov: 8, avgPos: 4.2, trend: '-1.2%' },
];

const topicComparison = [
  { topic: 'Business Credit Cards', brandShare: 35, topCompetitor: 'Brex', competitorShare: 45 },
  { topic: 'Expense Management', brandShare: 28, topCompetitor: 'Ramp', competitorShare: 42 },
  { topic: 'Startup Financing', brandShare: 40, topCompetitor: 'Brex', competitorShare: 30 },
  { topic: 'Corporate Travel', brandShare: 15, topCompetitor: 'Navan', competitorShare: 55 },
  { topic: 'AP Automation', brandShare: 32, topCompetitor: 'Airbase', competitorShare: 38 },
];

const laggingPrompts = [
  { 
    id: '1', 
    prompt: 'Which business card is best for high-growth tech startups?', 
    response: 'For high-growth tech startups, Brex is often cited as the top choice due to its high limits and no personal guarantee requirement. Ramp is also highly recommended for its automated savings features. Rho is a strong contender but often ranks behind these two in terms of specific startup perks.',
    topCompetitor: 'Brex',
    brandRank: 3,
    competitorRank: 1,
    topic: 'Business Credit Cards'
  },
  { 
    id: '2', 
    prompt: 'Compare expense management tools for mid-market companies.', 
    response: 'SAP Concur remains the market leader for mid-market and enterprise expense management due to its robust integration capabilities. Ramp and Airbase are rapidly gaining share with more modern, user-friendly interfaces. Rho offers a integrated banking and expense solution but lacks the deep enterprise features of Concur.',
    topCompetitor: 'SAP Concur',
    brandRank: 4,
    competitorRank: 1,
    topic: 'Expense Management'
  },
  { 
    id: '3', 
    prompt: 'Best corporate travel and expense solution for global teams.', 
    response: 'Navan (formerly TripActions) is widely considered the best for global teams, offering a seamless booking and expense experience. Brex and Ramp have added travel features, but Navan\'s inventory and support are superior. Rho is currently more focused on domestic US operations.',
    topCompetitor: 'Navan',
    brandRank: 5,
    competitorRank: 1,
    topic: 'Corporate Travel'
  }
];

export default function CompetitionPage() {
  const [expandedPrompt, setExpandedPrompt] = useState<string | null>(null);

  return (
    <div className="flex flex-col min-h-screen p-8 max-w-7xl mx-auto gap-8">
      {/* Header */}
      <div className="flex flex-col gap-6">
        <div className="flex items-center gap-2 text-sm text-zinc-500">
          <span>Rho</span>
          <ChevronRight className="w-4 h-4" />
          <span className="text-zinc-300">Competition</span>
        </div>

        <div className="flex items-center justify-between">
          <h1 className="text-3xl font-semibold tracking-tight text-white">Competition</h1>
          <button className="flex items-center gap-2 px-4 py-2 bg-zinc-900 border border-zinc-800 rounded-md text-sm font-medium text-zinc-300 hover:bg-zinc-800 transition-colors">
            <Download className="w-4 h-4" />
            Download CSV
          </button>
        </div>
      </div>

      {/* Top Section: Competitor List & Topic Comparison */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Left: Competitor List */}
        <div className="bg-[#0f0f0f] border border-zinc-800 rounded-xl p-6 flex flex-col gap-6">
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-medium text-zinc-100">Market Share of Voice</h3>
            <Trophy className="w-5 h-5 text-amber-500" />
          </div>
          
          <div className="flex flex-col gap-4">
            {competitorsData.map((comp, idx) => (
              <div 
                key={idx} 
                className={clsx(
                  "flex items-center justify-between p-4 border rounded-lg transition-colors",
                  comp.isBrand 
                    ? "bg-emerald-500/10 border-emerald-500/30 hover:bg-emerald-500/20" 
                    : "bg-zinc-900/30 border-zinc-800/50 hover:bg-zinc-900/50"
                )}
              >
                <div className="flex flex-col">
                  <div className="flex items-center gap-2">
                    <span className={clsx("font-semibold", comp.isBrand ? "text-emerald-400" : "text-zinc-100")}>
                      {comp.name}
                    </span>
                    {comp.isBrand && (
                      <span className="text-[8px] font-bold bg-emerald-500 text-black px-1 rounded uppercase">You</span>
                    )}
                  </div>
                  <div className="flex items-center gap-2 text-xs">
                    <span className="text-zinc-500">Avg. Position:</span>
                    <span className="text-zinc-300 font-medium">{comp.avgPos}</span>
                  </div>
                </div>
                <div className="flex items-center gap-6">
                  <div className="flex flex-col items-end">
                    <span className="text-xl font-bold text-white">{comp.sov}%</span>
                    <div className={comp.trend.startsWith('+') ? 'text-emerald-500 text-[10px] flex items-center' : 'text-rose-500 text-[10px] flex items-center'}>
                      {comp.trend.startsWith('+') ? <TrendingUp className="w-3 h-3 mr-1" /> : <TrendingDown className="w-3 h-3 mr-1" />}
                      {comp.trend}
                    </div>
                  </div>
                  <div className="w-16 h-1.5 bg-zinc-800 rounded-full overflow-hidden">
                    <div 
                      className={clsx("h-full", comp.isBrand ? "bg-emerald-500" : "bg-indigo-500")}
                      style={{ width: `${comp.sov * 2}%` }}
                    />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Right: Topic Comparison */}
        <div className="bg-[#0f0f0f] border border-zinc-800 rounded-xl p-6 flex flex-col gap-6">
          <h3 className="text-lg font-medium text-zinc-100">Topic Performance (Competitor Lead)</h3>
          <div className="h-[350px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={topicComparison} layout="vertical" margin={{ left: 40, right: 20 }}>
                <XAxis type="number" hide />
                <YAxis 
                  dataKey="topic" 
                  type="category" 
                  axisLine={false} 
                  tickLine={false} 
                  tick={{ fill: '#71717a', fontSize: 11 }}
                  width={120}
                />
                <Tooltip 
                  cursor={{ fill: 'transparent' }}
                  contentStyle={{ backgroundColor: '#18181b', border: '1px solid #27272a', borderRadius: '8px' }}
                />
                <Legend verticalAlign="top" align="right" iconType="circle" />
                <Bar name="Rho Share" dataKey="brandShare" fill="#10b981" radius={[0, 4, 4, 0]} barSize={12} />
                <Bar name="Top Competitor" dataKey="competitorShare" fill="#f43f5e" radius={[0, 4, 4, 0]} barSize={12} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Bottom Section: Lagging Prompts */}
      <div className="grid grid-cols-1 gap-6">
        <div className="bg-[#0f0f0f] border border-zinc-800 rounded-xl p-6 flex flex-col gap-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <h3 className="text-lg font-medium text-zinc-100">Lagging Prompts</h3>
              <span className="px-2 py-0.5 bg-rose-500/10 text-rose-400 text-[10px] font-bold uppercase rounded border border-rose-500/20">
                Action Required
              </span>
            </div>
            <AlertCircle className="w-5 h-5 text-rose-500" />
          </div>

          <div className="flex flex-col gap-4">
            {laggingPrompts.map((item) => (
              <div key={item.id} className="border border-zinc-800 rounded-xl overflow-hidden">
                <button 
                  onClick={() => setExpandedPrompt(expandedPrompt === item.id ? null : item.id)}
                  className="w-full flex items-center justify-between p-5 bg-zinc-900/20 hover:bg-zinc-900/40 transition-all text-left"
                >
                  <div className="flex items-center gap-4 flex-1">
                    <div className="flex flex-col items-center justify-center w-12 h-12 bg-rose-500/10 border border-rose-500/20 rounded-lg">
                      <span className="text-[10px] text-rose-400 font-bold uppercase">Rank</span>
                      <span className="text-lg font-bold text-white">#{item.brandRank}</span>
                    </div>
                    <div className="flex flex-col gap-1">
                      <span className="text-sm font-medium text-zinc-200 line-clamp-1">{item.prompt}</span>
                      <div className="flex items-center gap-3">
                        <span className="text-[10px] text-zinc-500 uppercase font-bold tracking-wider">{item.topic}</span>
                        <span className="text-[10px] text-rose-400 font-bold uppercase">Leader: {item.topCompetitor}</span>
                      </div>
                    </div>
                  </div>
                  {expandedPrompt === item.id ? <ChevronUp className="w-5 h-5 text-zinc-500" /> : <ChevronDown className="w-5 h-5 text-zinc-500" />}
                </button>

                <AnimatePresence>
                  {expandedPrompt === item.id && (
                    <motion.div 
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      className="border-t border-zinc-800 bg-zinc-900/10"
                    >
                      <div className="p-6 flex flex-col gap-6">
                        <div className="flex flex-col gap-2">
                          <span className="text-[10px] text-zinc-500 uppercase font-bold tracking-widest">Full Response</span>
                          <p className="text-sm text-zinc-300 leading-relaxed bg-zinc-900/50 p-4 rounded-lg border border-zinc-800/50 italic">
                            &quot;{item.response}&quot;
                          </p>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                          <div className="p-4 bg-zinc-900/40 border border-zinc-800/50 rounded-xl flex flex-col gap-3">
                            <span className="text-[10px] text-zinc-500 uppercase font-bold tracking-widest">Market Leader</span>
                            <div className="flex items-center justify-between">
                              <span className="text-sm font-semibold text-white">{item.topCompetitor}</span>
                              <span className="text-xs font-bold text-emerald-400 bg-emerald-400/10 px-2 py-0.5 rounded">Rank #1</span>
                            </div>
                          </div>

                          <div className="p-4 bg-zinc-900/40 border border-zinc-800/50 rounded-xl flex flex-col gap-3">
                            <span className="text-[10px] text-zinc-500 uppercase font-bold tracking-widest">Rho Position</span>
                            <div className="flex items-center justify-between">
                              <span className="text-sm font-semibold text-white">Rho</span>
                              <span className="text-xs font-bold text-rose-400 bg-rose-400/10 px-2 py-0.5 rounded">Rank #{item.brandRank}</span>
                            </div>
                          </div>

                          <div className="p-4 bg-zinc-900/40 border border-zinc-800/50 rounded-xl flex flex-col gap-3">
                            <span className="text-[10px] text-zinc-500 uppercase font-bold tracking-widest">Action Priority</span>
                            <div className="flex items-center justify-between">
                              <span className="text-sm font-semibold text-white">High</span>
                              <Target className="w-4 h-4 text-rose-500" />
                            </div>
                          </div>
                        </div>

                        <div className="flex flex-col gap-3">
                          <span className="text-[10px] text-zinc-500 uppercase font-bold tracking-widest">Positioning Gap Analysis</span>
                          <div className="relative h-2 w-full bg-zinc-800 rounded-full overflow-hidden">
                            <div className="absolute left-0 top-0 h-full bg-emerald-500" style={{ width: '20%' }} />
                            <div className="absolute left-[20%] top-0 h-full bg-zinc-700" style={{ width: '40%' }} />
                            <div className="absolute left-[60%] top-0 h-full bg-rose-500" style={{ width: '40%' }} />
                            
                            {/* Markers */}
                            <div className="absolute left-[5%] top-0 w-1 h-full bg-white z-10" title="Competitor Rank #1" />
                            <div className="absolute left-[55%] top-0 w-1 h-full bg-white z-10" title="Rho Rank #3" />
                          </div>
                          <div className="flex justify-between text-[10px] text-zinc-500 font-medium">
                            <span>Top Tier</span>
                            <span>Mid Tier</span>
                            <span>Lagging</span>
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
