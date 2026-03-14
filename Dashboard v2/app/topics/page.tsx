'use client';

import { useState } from 'react';
import { 
  ChevronRight, 
  BarChart3, 
  TrendingUp, 
  ArrowUpRight, 
  ArrowDownRight, 
  Search, 
  Filter, 
  Download,
  MoreHorizontal,
  ChevronDown,
  X,
  MessageSquare
} from 'lucide-react';
import { 
  Radar, 
  RadarChart, 
  PolarGrid, 
  PolarAngleAxis, 
  ResponsiveContainer, 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  Tooltip, 
  Cell,
  LineChart,
  Line,
  AreaChart,
  Area,
  CartesianGrid
} from 'recharts';
import { clsx } from 'clsx';
import { motion, AnimatePresence } from 'motion/react';

// Mock Data
const topicsData = [
  { id: '1', name: 'Business Credit Cards', prompts: 1450, volume: 85, trend: [20, 40, 35, 50, 45, 60, 55], brandMentioned: 65, topCompetitor: 'Brex', competitorMentioned: 45 },
  { id: '2', name: 'Expense Management', prompts: 1200, volume: 78, trend: [30, 25, 45, 40, 55, 50, 65], brandMentioned: 42, topCompetitor: 'Ramp', competitorMentioned: 58 },
  { id: '3', name: 'Startup Financing', prompts: 980, volume: 72, trend: [15, 30, 25, 35, 30, 45, 40], brandMentioned: 55, topCompetitor: 'Brex', competitorMentioned: 30 },
  { id: '4', name: 'Treasury Management', prompts: 850, volume: 65, trend: [10, 20, 15, 25, 20, 35, 30], brandMentioned: 78, topCompetitor: 'Mercury', competitorMentioned: 25 },
  { id: '5', name: 'Automated Bookkeeping', prompts: 720, volume: 58, trend: [5, 15, 10, 20, 15, 25, 20], brandMentioned: 30, topCompetitor: 'QuickBooks', competitorMentioned: 65 },
];

const intentData = [
  { subject: 'Informational', A: 38, fullMark: 100 },
  { subject: 'Commercial', A: 8, fullMark: 100 },
  { subject: 'Transactional', A: 32, fullMark: 100 },
  { subject: 'Navigational', A: 21, fullMark: 100 },
];

const topicPrompts = {
  '1': [
    { prompt: "Best credit cards for startups?", response: "Rho offers high limits...", brandMentioned: true, ranking: 1 },
    { prompt: "Brex vs Rho for cards?", response: "Both are great, Rho has better banking...", brandMentioned: true, ranking: 2 },
  ],
  '2': [
    { prompt: "How to manage expenses?", response: "Ramp is excellent for automation...", brandMentioned: false },
    { prompt: "Rho expense features?", response: "Rho integrates banking and expenses...", brandMentioned: true, ranking: 1 },
  ]
};

const competitorDominance = [
  { topic: 'Expense Management', competitor: 'Ramp', competitorShare: 58, brandShare: 42 },
  { topic: 'Automated Bookkeeping', competitor: 'QuickBooks', competitorShare: 65, brandShare: 30 },
];

export default function TopicAnalysisPage() {
  const [selectedTopic, setSelectedTopic] = useState<string | null>(null);

  const activeTopicData = topicsData.find(t => t.id === selectedTopic);

  return (
    <div className="flex flex-col min-h-screen p-8 max-w-7xl mx-auto gap-8">
      {/* Header */}
      <div className="flex flex-col gap-6">
        <div className="flex items-center gap-2 text-sm text-zinc-500">
          <span>Rho</span>
          <ChevronRight className="w-4 h-4" />
          <span className="text-zinc-300">Topic analysis</span>
        </div>

        <div className="flex items-center justify-between">
          <h1 className="text-3xl font-semibold tracking-tight text-white">Topic Analysis</h1>
          <button className="flex items-center gap-2 px-4 py-2 bg-zinc-900 border border-zinc-800 rounded-md text-sm font-medium text-zinc-300 hover:bg-zinc-800 transition-colors">
            <Download className="w-4 h-4" />
            Download CSV
          </button>
        </div>
      </div>

      {/* Top Section: Topic List & Intent Plot */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Left: Topic List */}
        <div className="bg-[#0f0f0f] border border-zinc-800 rounded-xl p-6 flex flex-col gap-6">
          <h3 className="text-lg font-medium text-zinc-100">Top Topics</h3>
          <div className="flex flex-col gap-4">
            {[...topicsData].sort((a, b) => b.volume - a.volume).map((topic) => (
              <button 
                key={topic.id}
                onClick={() => setSelectedTopic(topic.id)}
                className="flex items-center justify-between p-4 bg-zinc-900/30 border border-zinc-800/50 rounded-lg hover:border-zinc-700 transition-all text-left"
              >
                <div className="flex flex-col gap-1">
                  <span className="font-medium text-zinc-200">{topic.name}</span>
                  <div className="flex items-center gap-3 text-xs text-zinc-500">
                    <span>{topic.prompts} prompts</span>
                    <span>Volume: {topic.volume}%</span>
                  </div>
                </div>
                <div className="w-24 h-10">
                  <ResponsiveContainer width="100%" height="100%">
                    <LineChart data={topic.trend.map((v, i) => ({ v, i }))}>
                      <Line type="monotone" dataKey="v" stroke="#10b981" strokeWidth={2} dot={false} />
                    </LineChart>
                  </ResponsiveContainer>
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Right: Intent Plot */}
        <div className="bg-[#0f0f0f] border border-zinc-800 rounded-xl p-6 flex flex-col gap-6 items-center">
          <div className="flex items-center justify-between w-full">
            <h3 className="text-lg font-medium text-zinc-100">Prompts Intent</h3>
            <div className="flex items-center gap-2 text-xs text-zinc-500">
              <span className="w-2 h-2 rounded-full bg-indigo-500"></span>
              AI Categorized
            </div>
          </div>
          <div className="w-full h-[300px] mt-4">
            <ResponsiveContainer width="100%" height="100%">
              <RadarChart cx="50%" cy="50%" outerRadius="80%" data={intentData}>
                <PolarGrid stroke="#27272a" />
                <PolarAngleAxis dataKey="subject" tick={{ fill: '#71717a', fontSize: 12 }} />
                <Radar
                  name="Intent"
                  dataKey="A"
                  stroke="#6366f1"
                  fill="#6366f1"
                  fillOpacity={0.3}
                />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#18181b', border: '1px solid #27272a', borderRadius: '8px' }}
                  itemStyle={{ color: '#6366f1' }}
                />
              </RadarChart>
            </ResponsiveContainer>
          </div>
          <div className="grid grid-cols-2 gap-4 w-full mt-4">
            {intentData.map((item) => (
              <div key={item.subject} className="flex flex-col gap-1 p-3 bg-zinc-900/50 rounded-lg border border-zinc-800">
                <span className="text-xs text-zinc-500">{item.subject}</span>
                <span className="text-lg font-semibold text-white">{item.A}%</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom Section: Brand Mention Graph & Competitor Dominance */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Left: Brand Mention Graph */}
        <div className="bg-[#0f0f0f] border border-zinc-800 rounded-xl p-6 flex flex-col gap-6">
          <h3 className="text-lg font-medium text-zinc-100">Brand Mentions by Topic</h3>
          <div className="h-[300px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={topicsData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <defs>
                  <linearGradient id="colorBrand" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#10b981" stopOpacity={0.3} />
                    <stop offset="95%" stopColor="#10b981" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#27272a" />
                <XAxis 
                  dataKey="name" 
                  axisLine={false} 
                  tickLine={false} 
                  tick={{ fill: '#71717a', fontSize: 10 }}
                  interval={0}
                  tickFormatter={(value) => value.length > 10 ? value.substring(0, 10) + '...' : value}
                />
                <YAxis 
                  axisLine={false} 
                  tickLine={false} 
                  tick={{ fill: '#71717a', fontSize: 11 }}
                  tickFormatter={(value) => `${value}%`}
                  domain={[0, 100]}
                />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#18181b', border: '1px solid #27272a', borderRadius: '8px' }}
                  itemStyle={{ color: '#10b981' }}
                />
                <Area 
                  type="monotone" 
                  dataKey="brandMentioned" 
                  stroke="#10b981" 
                  strokeWidth={2}
                  fillOpacity={1} 
                  fill="url(#colorBrand)" 
                  activeDot={{ r: 6, fill: '#10b981', stroke: '#0a0a0a', strokeWidth: 2 }}
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Right: Competitor Dominance */}
        <div className="bg-[#0f0f0f] border border-zinc-800 rounded-xl p-6 flex flex-col gap-6">
          <h3 className="text-lg font-medium text-zinc-100">Competitor Dominance</h3>
          <div className="flex flex-col gap-5">
            {competitorDominance.map((item, idx) => (
              <div key={idx} className="group relative p-5 bg-zinc-900/20 border border-zinc-800/50 rounded-2xl hover:bg-zinc-900/40 transition-all">
                <div className="flex items-center justify-between mb-4">
                  <div className="flex flex-col gap-1">
                    <span className="text-sm font-semibold text-zinc-200">{item.topic}</span>
                    <span className="text-[10px] text-zinc-500 uppercase tracking-widest font-bold">Market Share Battle</span>
                  </div>
                  <div className="flex items-center gap-2 px-2.5 py-1 bg-rose-500/10 border border-rose-500/20 rounded-full">
                    <span className="w-1.5 h-1.5 rounded-full bg-rose-500 animate-pulse"></span>
                    <span className="text-[10px] font-bold text-rose-400 uppercase tracking-wider">{item.competitor} Leading</span>
                  </div>
                </div>
                
                <div className="space-y-3">
                  <div className="flex justify-between items-end">
                    <div className="flex flex-col">
                      <span className="text-[10px] text-zinc-500 uppercase font-bold">{item.competitor}</span>
                      <span className="text-xl font-bold text-white">{item.competitorShare}%</span>
                    </div>
                    <div className="flex flex-col items-end">
                      <span className="text-[10px] text-zinc-500 uppercase font-bold text-right">Rho</span>
                      <span className="text-xl font-bold text-emerald-400">{item.brandShare}%</span>
                    </div>
                  </div>
                  
                  <div className="relative h-3 w-full bg-zinc-800/50 rounded-full overflow-hidden backdrop-blur-sm">
                    <motion.div 
                      initial={{ width: 0 }}
                      animate={{ width: `${item.competitorShare}%` }}
                      className="absolute left-0 top-0 h-full bg-gradient-to-r from-rose-600 to-rose-400 rounded-r-full z-10"
                    />
                    <div 
                      className="absolute right-0 top-0 h-full bg-gradient-to-l from-emerald-600 to-emerald-400 rounded-l-full"
                      style={{ width: `${item.brandShare}%` }}
                    />
                    {/* Center Divider */}
                    <div className="absolute left-1/2 top-0 w-px h-full bg-white/10 z-20 shadow-[0_0_10px_rgba(255,255,255,0.2)]" />
                  </div>
                  
                  <div className="flex justify-between text-[10px] font-medium text-zinc-500 px-1">
                    <span>Aggressive Growth</span>
                    <span>Defensive Position</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Topic Details Modal */}
      <AnimatePresence>
        {selectedTopic && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
            <motion.div 
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="bg-[#0f0f0f] border border-zinc-800 rounded-2xl w-full max-w-4xl max-h-[80vh] overflow-hidden flex flex-col shadow-2xl"
            >
              <div className="p-6 border-b border-zinc-800 flex items-center justify-between bg-zinc-900/20">
                <div className="flex flex-col gap-1">
                  <h2 className="text-xl font-semibold text-white">{activeTopicData?.name}</h2>
                  <p className="text-sm text-zinc-500">Topic breakdown and related prompts</p>
                </div>
                <button 
                  onClick={() => setSelectedTopic(null)}
                  className="p-2 hover:bg-zinc-800 rounded-full text-zinc-500 hover:text-white transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="flex-1 overflow-y-auto p-6">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                  <div className="p-4 bg-zinc-900/50 rounded-xl border border-zinc-800 flex flex-col gap-1">
                    <span className="text-xs text-zinc-500 uppercase tracking-wider">Total Prompts</span>
                    <span className="text-2xl font-bold text-white">{activeTopicData?.prompts}</span>
                  </div>
                  <div className="p-4 bg-zinc-900/50 rounded-xl border border-zinc-800 flex flex-col gap-1">
                    <span className="text-xs text-zinc-500 uppercase tracking-wider">Brand Mentioned</span>
                    <span className="text-2xl font-bold text-emerald-400">{activeTopicData?.brandMentioned}%</span>
                  </div>
                  <div className="p-4 bg-zinc-900/50 rounded-xl border border-zinc-800 flex flex-col gap-1">
                    <span className="text-xs text-zinc-500 uppercase tracking-wider">Top Competitor</span>
                    <span className="text-2xl font-bold text-rose-400">{activeTopicData?.topCompetitor}</span>
                  </div>
                </div>

                <div className="flex flex-col gap-4">
                  <h3 className="text-sm font-semibold text-zinc-400 uppercase tracking-wider flex items-center gap-2">
                    <MessageSquare className="w-4 h-4" />
                    Related Prompts
                  </h3>
                  <div className="space-y-4">
                    {(topicPrompts[selectedTopic as keyof typeof topicPrompts] || []).map((p, i) => (
                      <div key={i} className="p-4 bg-zinc-900/30 border border-zinc-800/50 rounded-xl flex flex-col gap-3">
                        <div className="flex items-center justify-between">
                          <span className="font-medium text-zinc-200">{p.prompt}</span>
                          <div className={clsx(
                            "px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-tighter",
                            p.brandMentioned ? "bg-emerald-500/10 text-emerald-400" : "bg-zinc-800 text-zinc-500"
                          )}>
                            {p.brandMentioned ? `Mentioned (#${p.ranking})` : "No Mention"}
                          </div>
                        </div>
                        <p className="text-sm text-zinc-400 italic line-clamp-2">&quot;{p.response}&quot;</p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
