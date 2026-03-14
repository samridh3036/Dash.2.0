'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Home, Search, Inbox, Building2, Hash, Box, Quote, TrendingUp, ChevronDown, MoreHorizontal, MessageSquareText } from 'lucide-react';
import { clsx } from 'clsx';

export function Sidebar() {
  const pathname = usePathname();

  const navItems = [
    { name: 'Home', href: '/', icon: Home },
    { name: 'Prompt analysis', href: '/prompts', icon: MessageSquareText },
    { name: 'Topic analysis', href: '/topics', icon: Hash },
    { name: 'Competition', href: '/competition', icon: Building2 },
    { name: 'Search', href: '#', icon: Search },
    { name: 'Inbox', href: '#', icon: Inbox },
  ];

  const metricItems = [
    { name: 'Model', href: '#', icon: Box },
    { name: 'Citation', href: '#', icon: Quote },
    { name: 'Improve', href: '#', icon: TrendingUp },
  ];

  return (
    <div className="w-64 h-screen bg-[#0a0a0a] border-r border-zinc-800 flex flex-col text-zinc-300 font-sans">
      <div className="p-4 flex items-center justify-between">
        <div className="flex items-center gap-2 cursor-pointer hover:bg-zinc-900 p-1.5 rounded-md transition-colors">
          <div className="w-5 h-5 bg-white text-black font-bold flex items-center justify-center rounded text-xs">
            R
          </div>
          <span className="font-medium text-sm text-white">Rho</span>
          <ChevronDown className="w-4 h-4 text-zinc-500" />
        </div>
        <button className="text-zinc-500 hover:text-zinc-300">
          <MoreHorizontal className="w-4 h-4" />
        </button>
      </div>

      <div className="px-3 py-2 space-y-1">
        {navItems.map((item) => {
          const isActive = pathname === item.href;
          return (
            <Link
              key={item.name}
              href={item.href}
              className={clsx(
                "flex items-center gap-3 px-3 py-2 rounded-md text-sm font-medium transition-colors",
                isActive ? "bg-zinc-800/50 text-white" : "hover:bg-zinc-900 text-zinc-400"
              )}
            >
              <item.icon className="w-4 h-4" />
              {item.name}
            </Link>
          );
        })}
      </div>

      <div className="px-6 py-4">
        <div className="text-xs font-semibold text-zinc-500 mb-3 uppercase tracking-wider">Metrics</div>
        <div className="space-y-1 -mx-3">
          {metricItems.map((item) => (
            <Link
              key={item.name}
              href={item.href}
              className="flex items-center gap-3 px-3 py-2 hover:bg-zinc-900 rounded-md text-sm font-medium transition-colors text-zinc-400"
            >
              <item.icon className="w-4 h-4" />
              {item.name}
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
