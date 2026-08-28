'use client';

import React, { useState } from 'react';
import { BookOpen, ExternalLink, ShieldCheck } from 'lucide-react';
import { GroundingCitation } from '../lib/types';

interface CitationBadgeProps {
  citations: GroundingCitation[];
  deterministicFacts?: string[];
}

export function CitationBadge({ citations, deterministicFacts }: CitationBadgeProps) {
  const [isOpen, setIsOpen] = useState(false);

  if (!citations.length && !deterministicFacts?.length) return null;

  return (
    <div className="mt-3 border-t border-[#1c1c2b] pt-3">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center gap-2 text-xs font-mono text-emerald-400/90 hover:text-emerald-300 transition-colors bg-[#0e0e17] px-2.5 py-1 rounded-md border border-[#1e1e2d]"
      >
        <ShieldCheck className="h-3.5 w-3.5 text-emerald-400" />
        <span>Grounded in {citations.length} Knowledge Sources & Ephemeris Facts</span>
        <span className="text-zinc-500 text-[10px]">[{isOpen ? 'Hide' : 'Inspect'}]</span>
      </button>

      {isOpen && (
        <div className="mt-3 space-y-3 rounded-lg bg-[#07070c] border border-[#1b1b28] p-4 text-xs font-mono">
          
          {deterministicFacts && deterministicFacts.length > 0 && (
            <div>
              <span className="text-[11px] font-bold text-zinc-400 uppercase tracking-wider block mb-1.5">
                Deterministic Astronomical Facts:
              </span>
              <ul className="space-y-1 list-disc list-inside text-zinc-300">
                {deterministicFacts.map((fact, i) => (
                  <li key={i} className="text-emerald-400/90">{fact}</li>
                ))}
              </ul>
            </div>
          )}

          {citations.length > 0 && (
            <div>
              <span className="text-[11px] font-bold text-zinc-400 uppercase tracking-wider block mb-1.5">
                Retrieved Domain Knowledge Chunks:
              </span>
              <div className="space-y-2">
                {citations.map((c, i) => (
                  <div key={i} className="p-2.5 rounded bg-[#0d0d15] border border-[#1a1a26]">
                    <div className="flex items-center justify-between text-zinc-300 font-semibold mb-1">
                      <span className="flex items-center gap-1.5 text-cyan-400">
                        <BookOpen className="h-3 w-3" />
                        {c.source}
                      </span>
                      <span className="text-[10px] text-zinc-500">
                        Relevance: {Math.round(c.relevance * 100)}%
                      </span>
                    </div>
                    <p className="text-zinc-400 text-[11px] font-sans leading-relaxed">
                      {c.snippet}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          )}

        </div>
      )}
    </div>
  );
}
