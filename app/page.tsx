'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { 
  Sparkles, 
  ChevronRight, 
  ArrowRight, 
  Brain, 
  AlertTriangle, 
  MessageSquare,
  Users,
  Compass,
  CheckCircle2,
  Lock
} from 'lucide-react';
import { globalProfileStore } from '@/lib/store/profileStore';
import { Profile } from '@/lib/types';
import { RadarChart } from '@/components/RadarChart';

export default function Page() {
  const [profiles, setProfiles] = useState<Profile[]>([]);
  const [activeProfile, setActiveProfile] = useState<Profile | null>(null);
  const [quickQuery, setQuickQuery] = useState('');

  useEffect(() => {
    const list = globalProfileStore.getProfiles();
    setProfiles(list);
    if (list.length > 0) setActiveProfile(list[0]);
  }, []);

  if (!activeProfile) {
    return (
      <div className="flex h-[60vh] items-center justify-center">
        <span className="text-zinc-500 font-mono animate-pulse">Initializing System State...</span>
      </div>
    );
  }

  const handleProfileChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const prof = profiles.find(p => p.id === e.target.value);
    if (prof) setActiveProfile(prof);
  };

  const samplePrompts = [
    { label: "What motivates my core decisions?", q: "What motivates my core decisions and how should I work?" },
    { label: "Explain my shadow under stress", q: "What is my primary shadow response and blind spots under stress?" },
    { label: "Optimal working environment?", q: "What is the optimal high-performance work environment for me?" }
  ];

  return (
    <div className="space-y-6 animate-fadeIn">
      
      {/* Welcome Banner / Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 p-6 rounded-xl border border-[#1b1b2a] bg-gradient-to-r from-[#0d0d17] via-[#09090f] to-[#050507]">
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <span className="flex h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
            <span className="text-xs uppercase tracking-wider font-mono text-zinc-400">
              Active Executive Dossier
            </span>
          </div>
          <h1 className="text-2xl font-bold tracking-tight text-white font-mono flex items-center gap-2">
            {activeProfile.name}
            <span className="text-xs px-2.5 py-0.5 rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 font-sans font-medium">
              {activeProfile.title}
            </span>
          </h1>
          <p className="text-sm text-zinc-400 max-w-2xl font-sans leading-relaxed">
            {activeProfile.executiveSummary}
          </p>
        </div>

        {/* Profile Switcher Quick Dropdown */}
        <div className="flex items-center gap-2">
          <label className="text-xs font-mono text-zinc-500">Focus:</label>
          <select
            value={activeProfile.id}
            onChange={handleProfileChange}
            className="px-3 py-1.5 rounded bg-[#0f0f18] border border-[#202030] text-xs font-mono text-white focus:outline-none focus:border-emerald-500/50"
          >
            {profiles.map(p => (
              <option key={p.id} value={p.id}>{p.name} ({p.relationship})</option>
            ))}
          </select>
        </div>
      </div>

      {/* Main Grid: Cognitive Topology & Metrics */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Left Column: Cognitive Radar Chart */}
        <div className="lg:col-span-1 rounded-xl border border-[#1b1b29] bg-[#0c0c14] p-5 flex flex-col items-center justify-between">
          <div className="w-full mb-3 text-left">
            <span className="text-[10px] font-mono text-emerald-400 uppercase tracking-wider block">
              Cognitive Space Map
            </span>
            <h3 className="text-sm font-semibold text-white">
              Cognitive Architecture Radar
            </h3>
          </div>
          
          <RadarChart vector={activeProfile.cognitiveVector} size={280} />

          <div className="w-full mt-4 pt-4 border-t border-[#181825] grid grid-cols-2 gap-2 text-center text-[10px] font-mono text-zinc-400">
            <div className="p-2 rounded bg-[#0d0d15] border border-[#1c1c2b]">
              <span>Decision Style</span>
              <span className="block font-bold text-white mt-0.5 uppercase">
                {activeProfile.cognitiveVector.decisionVelocity > 60 ? 'Kinetic' : 'Deliberate'}
              </span>
            </div>
            <div className="p-2 rounded bg-[#0d0d15] border border-[#1c1c2b]">
              <span>Conflict Mode</span>
              <span className="block font-bold text-white mt-0.5 uppercase text-[8px]">
                {activeProfile.cognitiveVector.conflictStyle.split('-')[0]}
              </span>
            </div>
          </div>
        </div>

        {/* Center/Right Column: Primary Vectors & Core Traits */}
        <div className="lg:col-span-2 space-y-6">
          
          {/* System Performance Attributes */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3.5">
            {[
              { label: 'Decision Speed', value: activeProfile.cognitiveVector.decisionVelocity, desc: 'Heuristic Velocity' },
              { label: 'Risk Appetite', value: activeProfile.cognitiveVector.riskTolerance, desc: 'Asymmetric Leverage' },
              { label: 'Stress Threshold', value: activeProfile.cognitiveVector.stressThreshold, desc: 'Crisis Threshold' },
              { label: 'Systemic Rigor', value: activeProfile.cognitiveVector.systemicThinking, desc: 'Structural Thinking' }
            ].map((stat, i) => (
              <div key={i} className="p-4 rounded-xl border border-[#1b1b29] bg-[#0c0c14] space-y-1.5">
                <span className="text-[10px] font-mono text-zinc-400 uppercase block">{stat.label}</span>
                <div className="flex items-baseline gap-1">
                  <span className="text-2xl font-black font-mono text-white">{stat.value}</span>
                  <span className="text-xs text-zinc-500 font-mono">/100</span>
                </div>
                <span className="text-[9px] text-zinc-500 font-mono block">{stat.desc}</span>
              </div>
            ))}
          </div>

          {/* Primary Traits & Risks Checklist */}
          <div className="rounded-xl border border-[#1b1b29] bg-[#0c0c14] p-5 space-y-4">
            <div className="flex items-center justify-between border-b border-[#181825] pb-3">
              <h3 className="text-sm font-semibold text-white flex items-center gap-1.5">
                <Brain className="h-4 w-4 text-emerald-400" />
                Critical Strengths & Shadow Alerts
              </h3>
              <Link 
                href={`/profiles/${activeProfile.id}`}
                className="text-xs font-mono text-emerald-400 hover:text-emerald-300 flex items-center gap-1 transition-colors"
              >
                Full Dossier <ChevronRight className="h-3.5 w-3.5" />
              </Link>
            </div>

            <div className="space-y-3.5">
              {activeProfile.traits.slice(0, 3).map((trait) => (
                <div key={trait.id} className="p-3.5 rounded-lg bg-[#0e0e16] border border-[#1a1a26] space-y-2">
                  <div className="flex items-center justify-between text-xs font-mono">
                    <span className="font-semibold text-white">{trait.title}</span>
                    <span className="text-emerald-400">Confidence: {trait.confidence}%</span>
                  </div>
                  <p className="text-xs text-zinc-300 leading-relaxed font-sans">
                    {trait.summary}
                  </p>
                  
                  {/* Subtle Alert Callout */}
                  <div className="flex items-center gap-1.5 text-[10px] text-amber-400 font-mono bg-amber-500/5 px-2.5 py-1 rounded border border-amber-500/10">
                    <AlertTriangle className="h-3 w-3 shrink-0" />
                    <span>Shadow: {trait.shadowWarning}</span>
                  </div>
                </div>
              ))}
            </div>

          </div>

        </div>

      </div>

      {/* RAG Neural Inquiry Bar */}
      <div className="rounded-xl border border-[#1b1b29] bg-[#0c0c14] p-5 space-y-4">
        <h3 className="text-sm font-semibold text-white flex items-center gap-1.5">
          <MessageSquare className="h-4 w-4 text-cyan-400" />
          Conversational Explorer: Query active profile
        </h3>
        
        {/* Suggestions chips */}
        <div className="flex flex-wrap gap-2">
          {samplePrompts.map((p, idx) => (
            <button
              key={idx}
              onClick={() => setQuickQuery(p.q)}
              className="px-3 py-1.5 rounded-full bg-[#12121e] hover:bg-[#1a1a2b] border border-[#222235] text-xs font-mono text-zinc-300 transition-colors text-left"
            >
              ✦ {p.label}
            </button>
          ))}
        </div>

        {/* Form Input */}
        <div className="flex gap-2">
          <input
            type="text"
            value={quickQuery}
            onChange={(e) => setQuickQuery(e.target.value)}
            placeholder="Type a strategic inquiry (e.g. How do I make high-stakes product decisions?)..."
            className="flex-1 px-4 py-2.5 rounded-lg bg-[#07070b] border border-[#1a1a27] text-sm text-zinc-200 placeholder:text-zinc-500 focus:outline-none focus:border-emerald-500/50"
          />
          <Link
            href={{
              pathname: '/explorer',
              query: { q: quickQuery, profileId: activeProfile.id }
            }}
            className="px-5 py-2.5 rounded-lg bg-emerald-500/10 hover:bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 text-xs font-mono font-medium flex items-center gap-2 transition-all shadow-[0_0_10px_rgba(16,185,129,0.05)]"
          >
            Ask Aethon <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>
      </div>

    </div>
  );
}
