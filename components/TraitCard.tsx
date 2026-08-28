'use client';

import React, { useState } from 'react';
import { 
  ShieldAlert, 
  Lightbulb, 
  Binary, 
  ChevronDown, 
  ChevronUp, 
  Sparkles,
  CheckCircle2
} from 'lucide-react';
import { CognitiveTrait } from '../lib/types';
import { cn } from '../lib/utils';

interface TraitCardProps {
  trait: CognitiveTrait;
}

export function TraitCard({ trait }: TraitCardProps) {
  const [isExpanded, setIsExpanded] = useState(false);

  const getCategoryColor = (cat: CognitiveTrait['category']) => {
    switch (cat) {
      case 'cognitive': return 'text-cyan-400 border-cyan-500/30 bg-cyan-500/10';
      case 'decision': return 'text-emerald-400 border-emerald-500/30 bg-emerald-500/10';
      case 'communication': return 'text-violet-400 border-violet-500/30 bg-violet-500/10';
      case 'shadow': return 'text-amber-400 border-amber-500/30 bg-amber-500/10';
      case 'environment': return 'text-rose-400 border-rose-500/30 bg-rose-500/10';
    }
  };

  return (
    <div className="rounded-xl border border-[#1b1b26] bg-[#0b0b12] p-5 shadow-lg hover:border-[#2d2d3f] transition-all duration-200">
      
      {/* Top Meta */}
      <div className="flex items-center justify-between gap-2 mb-3">
        <div className="flex items-center gap-2">
          <span className={cn(
            "text-[10px] uppercase font-mono px-2 py-0.5 rounded border font-semibold tracking-wider",
            getCategoryColor(trait.category)
          )}>
            {trait.category}
          </span>
          <span className="flex items-center gap-1 text-[11px] font-mono text-zinc-400">
            <CheckCircle2 className="h-3 w-3 text-emerald-400" />
            {trait.confidence}% Confidence
          </span>
        </div>

        <div className="flex items-center gap-2">
          <div className="flex items-center gap-1.5 font-mono text-xs">
            <span className="text-zinc-500">Vector Intensity:</span>
            <span className="font-bold text-emerald-400">{trait.score}/100</span>
          </div>
        </div>
      </div>

      {/* Title & Core Summary */}
      <h3 className="text-base font-semibold text-white mb-2 tracking-tight">
        {trait.title}
      </h3>
      <p className="text-sm text-zinc-300 leading-relaxed mb-4">
        {trait.summary}
      </p>

      {/* Strategic Advice Callout */}
      <div className="rounded-lg bg-[#11111a] border border-[#1e1e2d] p-3.5 mb-3">
        <div className="flex items-start gap-2.5">
          <Lightbulb className="h-4 w-4 text-emerald-400 shrink-0 mt-0.5" />
          <div className="text-xs">
            <span className="font-semibold text-emerald-400 font-mono uppercase tracking-wider block mb-0.5">
              Strategic Leverage Protocol
            </span>
            <span className="text-zinc-300">{trait.strategicAdvice}</span>
          </div>
        </div>
      </div>

      {/* Shadow Warning Callout */}
      <div className="rounded-lg bg-[#140f12] border border-[#301c22] p-3.5 mb-3">
        <div className="flex items-start gap-2.5">
          <ShieldAlert className="h-4 w-4 text-amber-400 shrink-0 mt-0.5" />
          <div className="text-xs">
            <span className="font-semibold text-amber-400 font-mono uppercase tracking-wider block mb-0.5">
              Shadow Vector & Risk Trigger
            </span>
            <span className="text-zinc-300">{trait.shadowWarning}</span>
          </div>
        </div>
      </div>

      {/* Expandable Deterministic Basis */}
      <button
        onClick={() => setIsExpanded(!isExpanded)}
        className="w-full flex items-center justify-between pt-2 border-t border-[#181824] text-[11px] font-mono text-zinc-400 hover:text-zinc-200 transition-colors"
      >
        <span className="flex items-center gap-1.5">
          <Binary className="h-3.5 w-3.5 text-zinc-500" />
          Deterministic Calculation Grounding
        </span>
        {isExpanded ? <ChevronUp className="h-3.5 w-3.5" /> : <ChevronDown className="h-3.5 w-3.5" />}
      </button>

      {isExpanded && (
        <div className="mt-2.5 p-3 rounded-lg bg-[#07070b] border border-[#171722] text-xs font-mono text-zinc-400">
          <span className="text-zinc-500 block mb-1">Mathematical Coordinate Basis:</span>
          <p className="text-emerald-400/90 leading-relaxed">
            {trait.deterministicBasis}
          </p>
        </div>
      )}

    </div>
  );
}
