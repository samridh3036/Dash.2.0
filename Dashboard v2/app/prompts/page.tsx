'use client';

import { useState } from 'react';
import { ChevronRight, Download, ChevronDown, ChevronUp, Globe, MessageSquare, ExternalLink, Tag, TrendingUp, BarChart3, Info, Search } from 'lucide-react';
import { clsx } from 'clsx';
import { motion, AnimatePresence } from 'motion/react';

interface Topic {
  name: string;
  volume: string;
}

interface PromptData {
  id: string;
  prompt: string;
  response: string;
  brandMentioned: boolean;
  citations: string[];
  topics: Topic[];
  sentiment: 'Positive' | 'Neutral' | 'Negative';
  followupPrompts: string[];
  brandRanking?: number;
  llm: string;
  region: string;
  competitors: string[];
}

const mockPrompts: PromptData[] = [
  {
    id: '1',
    prompt: "What are the best business credit cards for startups with no personal guarantee?",
    response: "For startups looking for business credit cards without a personal guarantee, several options stand out. Rho is a top choice, offering high credit limits based on cash balance rather than personal credit scores. Other notable options include Brex and Ramp, which also provide corporate cards with no personal guarantee. Rho specifically excels in integrated expense management and automated bookkeeping features...",
    brandMentioned: true,
    citations: ['rho.com', 'brex.com', 'ramp.com', 'forbes.com'],
    topics: [
      { name: 'Business Credit Cards', volume: 'High' },
      { name: 'No Personal Guarantee', volume: 'Medium' },
      { name: 'Startup Financing', volume: 'High' }
    ],
    sentiment: 'Positive',
    followupPrompts: [
      "How does Rho's rewards program compare to Brex?",
      "What are the cash balance requirements for Rho?",
      "Can I integrate Rho with QuickBooks?"
    ],
    brandRanking: 1,
    llm: 'ChatGPT',
    region: '🇮🇳',
    competitors: ['Brex', 'Ramp', 'Chase']
  },
  {
    id: '2',
    prompt: "Compare Rho and Brex for mid-market companies.",
    response: "When comparing Rho and Brex for mid-market companies, both platforms offer robust corporate card programs and expense management. Brex has a longer history in the market and a very mature rewards ecosystem. However, Rho is often preferred by companies looking for a more integrated banking experience, as it offers full-service commercial banking alongside its card program. Rho's platform is generally considered more intuitive for treasury management...",
    brandMentioned: true,
    citations: ['rho.com', 'brex.com', 'techcrunch.com'],
    topics: [
      { name: 'Corporate Cards', volume: 'High' },
      { name: 'Treasury Management', volume: 'Medium' },
      { name: 'Mid-market Banking', volume: 'Low' }
    ],
    sentiment: 'Neutral',
    followupPrompts: [
      "What are the fees for Rho's treasury management?",
      "Does Brex offer full commercial banking?",
      "Which platform has better international wire support?"
    ],
    brandRanking: 2,
    llm: 'ChatGPT',
    region: '🇮🇳',
    competitors: ['Brex']
  },
  {
    id: '3',
    prompt: "What are the top expense management tools in 2024?",
    response: "The expense management landscape in 2024 is dominated by several key players. SAP Concur remains the enterprise standard, while newer fintech platforms like Ramp, Brex, and Navan have gained significant market share through automation and real-time visibility. For companies seeking a unified banking and expense platform, Rho is a strong contender, particularly for its ability to eliminate the need for third-party integrations by providing native banking services...",
    brandMentioned: true,
    citations: ['ramp.com', 'brex.com', 'rho.com', 'concur.com'],
    topics: [
      { name: 'Expense Management', volume: 'Very High' },
      { name: 'Fintech', volume: 'High' },
      { name: 'Automation', volume: 'Medium' }
    ],
    sentiment: 'Positive',
    followupPrompts: [
      "Is Rho better than SAP Concur for small businesses?",
      "How much can I save using automated expense management?",
      "What are the best free expense tools?"
    ],
    brandRanking: 4,
    llm: 'ChatGPT',
    region: '🇮🇳',
    competitors: ['Ramp', 'Brex', 'SAP Concur', 'Navan']
  }
];

export default function PromptAnalysisPage() {
  const [expandedId, setExpandedId] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [showOnlyMentions, setShowOnlyMentions] = useState(false);

  const filteredPrompts = mockPrompts.filter(item => {
    const matchesSearch = item.prompt.toLowerCase().includes(searchQuery.toLowerCase()) || 
                         item.response.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesMention = showOnlyMentions ? item.brandMentioned : true;
    return matchesSearch && matchesMention;
  });

  const toggleExpand = (id: string) => {
    setExpandedId(expandedId === id ? null : id);
  };

  const handleDownloadCSV = () => {
    console.log('Downloading CSV...');
    alert('CSV download started (Mock)');
  };

  return (
    <div className="flex flex-col min-h-screen p-8 max-w-7xl mx-auto gap-8">
      {/* Header */}
      <div className="flex flex-col gap-6">
        <div className="flex items-center gap-2 text-sm text-zinc-500">
          <span>Rho</span>
          <ChevronRight className="w-4 h-4" />
          <span className="text-zinc-300">Prompt analysis</span>
        </div>

        <div className="flex items-center justify-between">
          <h1 className="text-3xl font-semibold tracking-tight text-white">Prompt analysis</h1>
          
          <button 
            onClick={handleDownloadCSV}
            className="flex items-center gap-2 px-4 py-2 bg-zinc-900 border border-zinc-800 rounded-md text-sm font-medium text-zinc-300 hover:bg-zinc-800 transition-colors"
          >
            <Download className="w-4 h-4" />
            Download CSV
          </button>
        </div>
      </div>

      {/* Search and Filters */}
      <div className="flex flex-col md:flex-row gap-4 items-center justify-between bg-[#0f0f0f] p-4 border border-zinc-800 rounded-xl">
        <div className="relative flex-1 w-full">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-500" />
          <input 
            type="text" 
            placeholder="Search prompts or responses..." 
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full bg-zinc-900 border border-zinc-800 rounded-md py-2 pl-10 pr-4 text-sm text-zinc-200 focus:outline-none focus:ring-1 focus:ring-zinc-700 transition-all"
          />
        </div>
        <div className="flex items-center gap-3 w-full md:w-auto">
          <button 
            onClick={() => setShowOnlyMentions(!showOnlyMentions)}
            className={clsx(
              "flex items-center gap-2 px-4 py-2 border rounded-md text-sm font-medium transition-all whitespace-nowrap",
              showOnlyMentions 
                ? "bg-emerald-500/10 border-emerald-500/50 text-emerald-400" 
                : "bg-zinc-900 border-zinc-800 text-zinc-400 hover:bg-zinc-800"
            )}
          >
            {showOnlyMentions ? "Showing Mentions Only" : "Show All"}
          </button>
          <div className="text-xs text-zinc-500 font-mono">
            {filteredPrompts.length} results
          </div>
        </div>
      </div>

      {/* Prompts List */}
      <div className="flex flex-col gap-4">
        {filteredPrompts.length > 0 ? (
          filteredPrompts.map((item) => (
            <div 
              key={item.id} 
              className={clsx(
                "bg-[#0f0f0f] border border-zinc-800 rounded-xl overflow-hidden transition-all",
                expandedId === item.id ? "ring-1 ring-zinc-700" : "hover:border-zinc-700"
              )}
            >
              {/* Summary View */}
              <button 
                onClick={() => toggleExpand(item.id)}
                className="w-full flex items-center justify-between p-5 text-left"
              >
                <div className="flex flex-col gap-1 flex-1 pr-8">
                  <div className="flex items-center gap-3 mb-1">
                    <span className="text-xs font-medium px-2 py-0.5 bg-zinc-800 text-zinc-400 rounded uppercase tracking-wider">
                      {item.llm}
                    </span>
                    <span className="text-lg">{item.region}</span>
                  </div>
                  <h3 className="text-lg font-medium text-zinc-100 line-clamp-1">{item.prompt}</h3>
                  <p className="text-sm text-zinc-400 line-clamp-1">{item.response}</p>
                </div>
                <div className="flex items-center gap-4">
                  <div className={clsx(
                    "px-2 py-1 rounded text-xs font-medium",
                    item.brandMentioned ? "bg-emerald-500/10 text-emerald-400" : "bg-zinc-800 text-zinc-500"
                  )}>
                    {item.brandMentioned ? "Brand Mentioned" : "No Mention"}
                  </div>
                  {expandedId === item.id ? <ChevronUp className="w-5 h-5 text-zinc-500" /> : <ChevronDown className="w-5 h-5 text-zinc-500" />}
                </div>
              </button>

              {/* Expanded View */}
              <AnimatePresence>
                {expandedId === item.id && (
                  <motion.div 
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.2 }}
                    className="border-t border-zinc-800 bg-[#0a0a0a]/50"
                  >
                    <div className="p-6 grid grid-cols-1 lg:grid-cols-3 gap-8">
                      {/* Left Column: Content */}
                      <div className="lg:col-span-2 flex flex-col gap-6">
                        <div className="flex flex-col gap-3">
                          <h4 className="text-sm font-semibold text-zinc-500 uppercase tracking-wider flex items-center gap-2">
                            <MessageSquare className="w-4 h-4" />
                            Full Response
                          </h4>
                          <div className="p-4 bg-zinc-900/50 rounded-lg border border-zinc-800 text-zinc-300 leading-relaxed">
                            {item.response}
                          </div>
                        </div>

                        <div className="flex flex-col gap-3">
                          <h4 className="text-sm font-semibold text-zinc-500 uppercase tracking-wider flex items-center gap-2">
                            <TrendingUp className="w-4 h-4" />
                            Follow-up Prompts
                          </h4>
                          <div className="grid grid-cols-1 gap-2">
                            {item.followupPrompts.map((prompt, idx) => (
                              <div key={idx} className="p-3 bg-zinc-900/30 rounded border border-zinc-800/50 text-sm text-zinc-400 hover:text-zinc-200 transition-colors cursor-pointer">
                                {prompt}
                              </div>
                            ))}
                          </div>
                        </div>
                      </div>

                      {/* Right Column: Metadata */}
                      <div className="flex flex-col gap-6">
                        {/* Brand Stats */}
                        <div className="p-4 bg-zinc-900/50 rounded-lg border border-zinc-800 flex flex-col gap-4">
                          <div className="flex items-center justify-between">
                            <span className="text-sm text-zinc-500">Brand Mentioned</span>
                            <span className={clsx(
                              "text-sm font-medium",
                              item.brandMentioned ? "text-emerald-400" : "text-zinc-500"
                            )}>
                              {item.brandMentioned ? "Yes" : "No"}
                            </span>
                          </div>
                          {item.brandRanking && (
                            <div className="flex items-center justify-between">
                              <span className="text-sm text-zinc-500">Brand Ranking</span>
                              <span className="text-sm font-medium text-white">#{item.brandRanking}</span>
                            </div>
                          )}
                          <div className="flex items-center justify-between">
                            <span className="text-sm text-zinc-500">Sentiment</span>
                            <span className={clsx(
                              "text-sm font-medium",
                              item.sentiment === 'Positive' ? "text-emerald-400" : 
                              item.sentiment === 'Negative' ? "text-rose-400" : "text-amber-400"
                            )}>
                              {item.sentiment}
                            </span>
                          </div>
                        </div>

                        {/* Topics */}
                        <div className="flex flex-col gap-3">
                          <h4 className="text-sm font-semibold text-zinc-500 uppercase tracking-wider flex items-center gap-2">
                            <Tag className="w-4 h-4" />
                            Topics Covered
                          </h4>
                          <div className="flex flex-wrap gap-2">
                            {item.topics.map((topic, idx) => (
                              <div key={idx} className="flex items-center gap-2 px-3 py-1.5 bg-zinc-800 rounded-full text-xs font-medium text-zinc-300">
                                {topic.name}
                                <span className="px-1.5 py-0.5 bg-zinc-700 rounded text-[10px] text-zinc-400">
                                  {topic.volume}
                                </span>
                              </div>
                            ))}
                          </div>
                        </div>

                        {/* Citations */}
                        <div className="flex flex-col gap-3">
                          <h4 className="text-sm font-semibold text-zinc-500 uppercase tracking-wider flex items-center gap-2">
                            <ExternalLink className="w-4 h-4" />
                            Citations
                          </h4>
                          <div className="flex flex-wrap gap-2">
                            {item.citations.map((cite, idx) => (
                              <a key={idx} href={`https://${cite}`} target="_blank" className="px-3 py-1.5 bg-zinc-900 border border-zinc-800 rounded text-xs text-zinc-400 hover:text-white transition-colors">
                                {cite}
                              </a>
                            ))}
                          </div>
                        </div>

                        {/* Competitors */}
                        <div className="flex flex-col gap-3">
                          <h4 className="text-sm font-semibold text-zinc-500 uppercase tracking-wider flex items-center gap-2">
                            <BarChart3 className="w-4 h-4" />
                            Competitors Mentioned
                        </h4>
                        <div className="flex flex-wrap gap-2">
                          {item.competitors.map((comp, idx) => (
                            <span key={idx} className="px-3 py-1.5 bg-zinc-900 border border-zinc-800 rounded text-xs text-zinc-400">
                              {comp}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
          ))
        ) : (
          <div className="flex flex-col items-center justify-center py-20 bg-[#0f0f0f] border border-zinc-800 border-dashed rounded-xl text-zinc-500">
            <Info className="w-8 h-8 mb-2 opacity-20" />
            <p>No prompts found matching your criteria</p>
          </div>
        )}
      </div>
    </div>
  );
}
