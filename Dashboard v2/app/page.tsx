import { MetricCard } from '@/components/MetricCard';
import { VisibilityChart } from '@/components/VisibilityChart';
import { CompetitorList } from '@/components/CompetitorList';
import { CitationSection } from '@/components/CitationSection';
import { ChevronRight, Filter, Globe, LayoutGrid } from 'lucide-react';

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen p-8 max-w-7xl mx-auto gap-8">
      {/* Header */}
      <div className="flex flex-col gap-6">
        <div className="flex items-center gap-2 text-sm text-zinc-500">
          <span>Rho</span>
          <ChevronRight className="w-4 h-4" />
          <span className="text-zinc-300">Home</span>
        </div>

        <div className="flex items-center justify-between">
          <h1 className="text-3xl font-semibold tracking-tight text-white">Home</h1>
          
          <div className="flex items-center gap-3">
            <button className="flex items-center gap-2 px-3 py-1.5 bg-zinc-900 border border-zinc-800 rounded-md text-sm font-medium text-zinc-300 hover:bg-zinc-800 transition-colors">
              <LayoutGrid className="w-4 h-4" />
              All models
            </button>
            <button className="flex items-center gap-2 px-3 py-1.5 bg-zinc-900 border border-zinc-800 rounded-md text-sm font-medium text-zinc-300 hover:bg-zinc-800 transition-colors">
              <Globe className="w-4 h-4" />
              Region
            </button>
            <button className="flex items-center gap-2 px-3 py-1.5 bg-zinc-900 border border-zinc-800 rounded-md text-sm font-medium text-zinc-300 hover:bg-zinc-800 transition-colors">
              <Filter className="w-4 h-4" />
              Filter
            </button>
          </div>
        </div>

        <div className="flex items-center gap-6 text-sm font-medium border-b border-zinc-800 pb-4">
          <button className="text-zinc-500 hover:text-zinc-300 transition-colors">Last 24 hours</button>
          <button className="text-white bg-zinc-800 px-3 py-1.5 rounded-md">Last 7 days</button>
          <button className="text-zinc-500 hover:text-zinc-300 transition-colors">Last 30 days</button>
          <button className="text-zinc-500 hover:text-zinc-300 transition-colors flex items-center gap-1">
            Custom range <ChevronRight className="w-3 h-3 rotate-90" />
          </button>
        </div>
      </div>

      {/* Top Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <MetricCard title="Visibility score" value="89.8%" change={1} />
        <MetricCard title="Overall Ranking" value="#2" change={1} changeLabel="vs last week" />
        <MetricCard title="Sentiment Score" value="7.4/10" change={0.2} />
        <MetricCard title="Citation Percentage" value="45%" change={-2} />
      </div>

      {/* Main Content */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <VisibilityChart />
        </div>
        <div className="lg:col-span-1">
          <CompetitorList />
        </div>
      </div>

      {/* Citations */}
      <CitationSection />
    </div>
  );
}
