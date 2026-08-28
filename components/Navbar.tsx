'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { 
  Compass, 
  Users, 
  GitCompare, 
  MessageSquareCode, 
  Cpu, 
  Activity, 
  ShieldCheck, 
  ChevronRight 
} from 'lucide-react';
import { cn } from '../lib/utils';

export function Navbar() {
  const pathname = usePathname();

  const navItems = [
    { href: '/', label: 'Command Center', icon: Compass },
    { href: '/profiles', label: 'Profile Vault', icon: Users },
    { href: '/compare', label: 'Relational Matrix', icon: GitCompare },
    { href: '/explorer', label: 'Neural Explorer', icon: MessageSquareCode },
    { href: '/engine', label: 'Deterministic Engine', icon: Cpu },
    { href: '/evals', label: 'Accuracy Telemetry', icon: Activity },
  ];

  return (
    <header className="sticky top-0 z-50 w-full border-b border-[#1b1b24] bg-[#050507]/90 backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        
        {/* Brand Logo */}
        <div className="flex items-center gap-3">
          <Link href="/" className="flex items-center gap-2.5 group">
            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-gradient-to-br from-emerald-400/20 via-cyan-500/20 to-violet-600/20 border border-emerald-500/30 text-emerald-400 group-hover:border-emerald-400/60 transition-all duration-300 shadow-[0_0_15px_rgba(16,185,129,0.15)]">
              <span className="font-mono text-base font-black tracking-tighter">Æ</span>
            </div>
            <div className="flex flex-col">
              <span className="text-sm font-semibold tracking-wider uppercase text-white font-mono flex items-center gap-1.5">
                AETHON
                <span className="text-[10px] px-1.5 py-0.2 rounded bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 font-mono">
                  v1.0-MVP
                </span>
              </span>
              <span className="text-[10px] text-zinc-400 tracking-tight">
                Personal Intelligence Engine
              </span>
            </div>
          </Link>
        </div>

        {/* Navigation Items */}
        <nav className="hidden md:flex items-center gap-1">
          {navItems.map(item => {
            const Icon = item.icon;
            const isActive = pathname === item.href || (item.href !== '/' && pathname.startsWith(item.href));
            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "flex items-center gap-2 px-3 py-1.5 rounded-md text-xs font-medium transition-all duration-200",
                  isActive
                    ? "bg-[#161622] text-emerald-400 border border-emerald-500/30 shadow-[0_0_10px_rgba(16,185,129,0.1)]"
                    : "text-zinc-400 hover:text-zinc-200 hover:bg-[#12121a] border border-transparent"
                )}
              >
                <Icon className={cn("h-3.5 w-3.5", isActive ? "text-emerald-400" : "text-zinc-500")} />
                {item.label}
              </Link>
            );
          })}
        </nav>

        {/* Action / System Status */}
        <div className="flex items-center gap-3">
          <div className="hidden sm:flex items-center gap-2 px-2.5 py-1 rounded-full bg-[#0d0d14] border border-[#222230] text-[11px] text-zinc-400 font-mono">
            <span className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
            <span>Deterministic Grounding: ACTIVE</span>
          </div>

          <Link
            href="/profiles"
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-md bg-emerald-500/10 hover:bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 text-xs font-medium transition-all duration-200"
          >
            <span>+ New Profile</span>
          </Link>
        </div>

      </div>
    </header>
  );
}
