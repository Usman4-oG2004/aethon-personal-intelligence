'use client';

import React, { useState, useEffect } from 'react';
import { 
  Cpu, 
  Search, 
  Binary, 
  BookOpen, 
  HelpCircle, 
  GitMerge, 
  Code2, 
  Globe 
} from 'lucide-react';
import { globalProfileStore } from '@/lib/store/profileStore';
import { Profile, RAGChunk } from '@/lib/types';
import { retrieveRelevantKnowledge } from '@/lib/rag/retriever';
import { getZodiacGlyph, getCelestialGlyph, getAspectGlyph } from '@/lib/utils';

export default function EnginePage() {
  const [profiles, setProfiles] = useState<Profile[]>([]);
  const [activeProfileId, setActiveProfileId] = useState('');
  
  // RAG Search State
  const [searchQuery, setSearchQuery] = useState('decision making under stress');
  const [retrievedChunks, setRetrievedChunks] = useState<RAGChunk[]>([]);

  useEffect(() => {
    const list = globalProfileStore.getProfiles();
    setProfiles(list);
    if (list.length > 0) {
      setActiveProfileId(list[0].id);
    }
  }, []);

  useEffect(() => {
    const activeProf = profiles.find(p => p.id === activeProfileId);
    const chunks = retrieveRelevantKnowledge(searchQuery, activeProf, 4);
    setRetrievedChunks(chunks);
  }, [searchQuery, activeProfileId, profiles]);

  const activeProf = profiles.find(p => p.id === activeProfileId);

  return (
    <div className="space-y-6 animate-fadeIn">
      
      {/* Header */}
      <div className="border-b border-[#1b1b2a] pb-4 flex flex-wrap items-center justify-between gap-4">
        <div>
          <span className="text-xs font-mono text-emerald-400 font-semibold tracking-wider uppercase block">
            Core mathematical and domain index layers
          </span>
          <h1 className="text-2xl font-bold tracking-tight text-white font-mono flex items-center gap-2">
            <Cpu className="h-6 w-6 text-emerald-400" />
            Deterministic Engine Inspector
          </h1>
        </div>

        {/* Profile Switcher */}
        <div className="flex items-center gap-2">
          <label className="text-xs font-mono text-zinc-500">Target Profile:</label>
          <select
            value={activeProfileId}
            onChange={(e) => setActiveProfileId(e.target.value)}
            className="px-3 py-1.5 rounded bg-[#0f0f18] border border-[#202030] text-xs font-mono text-white focus:outline-none focus:border-emerald-500/50"
          >
            {profiles.map(p => (
              <option key={p.id} value={p.id}>{p.name} ({p.relationship})</option>
            ))}
          </select>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        
        {/* Left Column: Astronomical Ephemeris Plot */}
        <div className="rounded-xl border border-[#1b1b29] bg-[#0c0c14] p-5 space-y-4">
          <div className="flex items-center justify-between border-b border-[#181825] pb-3">
            <h3 className="text-sm font-semibold text-white flex items-center gap-2 font-mono uppercase tracking-wider">
              <Binary className="h-4 w-4 text-emerald-400" />
              Planetary Ephemeris Registry
            </h3>
            <span className="text-[10px] text-zinc-500 font-mono">UTC EPOCH CALCULATION</span>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-[11px] font-mono text-zinc-300">
              <thead>
                <tr className="border-b border-[#161622] text-zinc-500 text-left">
                  <th className="pb-2 font-medium">Body / Luminary</th>
                  <th className="pb-2 font-medium text-center">Glyph</th>
                  <th className="pb-2 font-medium">Zodiac Sign</th>
                  <th className="pb-2 font-medium">Degree Coordinate</th>
                  <th className="pb-2 font-medium text-center">House cusp</th>
                  <th className="pb-2 font-medium text-right font-sans">State</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#13131c]">
                {activeProf?.placements.map((p, i) => (
                  <tr key={i} className="hover:bg-[#11111a] transition-all">
                    <td className="py-2.5 font-semibold text-white">{p.body}</td>
                    <td className="py-2.5 text-center text-sm text-emerald-400">{getCelestialGlyph(p.body)}</td>
                    <td className="py-2.5 text-zinc-300 flex items-center gap-1">
                      <span className="text-cyan-400 text-xs">{getZodiacGlyph(p.sign)}</span>
                      {p.sign}
                    </td>
                    <td className="py-2.5 text-zinc-400">
                      {p.degree}°{p.minute.toString().padStart(2, '0')}'
                    </td>
                    <td className="py-2.5 text-center text-white">{p.house}</td>
                    <td className="py-2.5 text-right">
                      <span className={`px-1.5 py-0.5 rounded text-[9px] ${
                        p.isRetrograde 
                          ? 'bg-rose-500/10 text-rose-400 border border-rose-500/20' 
                          : 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20'
                      }`}>
                        {p.isRetrograde ? 'Rx' : 'Dir'}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Right Column: Knowledge RAG Vector Playground */}
        <div className="rounded-xl border border-[#1b1b29] bg-[#0c0c14] p-5 space-y-4">
          <div className="flex items-center justify-between border-b border-[#181825] pb-3">
            <h3 className="text-sm font-semibold text-white flex items-center gap-2 font-mono uppercase tracking-wider">
              <Search className="h-4 w-4 text-cyan-400" />
              Hybrid Vector RAG Search Index
            </h3>
            <span className="text-[10px] text-zinc-500 font-mono">COSINE + BM25 SCORE</span>
          </div>

          <div className="space-y-3.5">
            {/* Input field */}
            <div className="flex gap-2">
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Query vector index (e.g. stress control, decision velocity)..."
                className="flex-1 px-3 py-2 rounded bg-[#07070b] border border-[#1b1b28] text-xs font-mono text-zinc-200 focus:outline-none focus:border-cyan-500/50"
              />
            </div>

            {/* Results list */}
            <div className="space-y-3 max-h-[480px] overflow-y-auto pr-1">
              {retrievedChunks.map((chunk) => (
                <div key={chunk.id} className="p-3.5 rounded-lg bg-[#0e0e16] border border-[#1a1a26] space-y-2">
                  <div className="flex items-center justify-between text-[10px] font-mono text-zinc-500">
                    <span className="text-cyan-400 uppercase font-bold flex items-center gap-1">
                      <BookOpen className="h-3.5 w-3.5" />
                      {chunk.title}
                    </span>
                    <span className="text-emerald-400 font-semibold bg-emerald-500/5 px-2 py-0.5 rounded border border-emerald-500/10">
                      Relevance Score: {Math.round((chunk.relevanceScore || 0) * 100)}%
                    </span>
                  </div>

                  <p className="text-[11px] font-sans text-zinc-300 leading-relaxed">
                    {chunk.content}
                  </p>

                  <div className="flex flex-wrap gap-1 pt-1.5 border-t border-[#141420]">
                    {chunk.tags.map((tag, idx) => (
                      <span key={idx} className="text-[9px] font-mono px-2 py-0.5 rounded bg-[#131320] border border-[#222233] text-zinc-400">
                        #{tag}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>

          </div>
        </div>

      </div>

    </div>
  );
}
