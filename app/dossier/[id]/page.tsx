'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { useParams } from 'next/navigation';
import { ChevronLeft, Printer, ShieldCheck } from 'lucide-react';
import { globalProfileStore } from '@/lib/store/profileStore';
import { Profile } from '@/lib/types';
import { getZodiacGlyph } from '@/lib/utils';

export default function DossierPage() {
  const params = useParams();
  const id = params.id as string;
  const [profile, setProfile] = useState<Profile | null>(null);

  useEffect(() => {
    const prof = globalProfileStore.getProfileById(id);
    if (prof) setProfile(prof);
  }, [id]);

  if (!profile) {
    return (
      <div className="flex h-[60vh] items-center justify-center">
        <span className="text-zinc-500 font-mono animate-pulse">Assembling Dossier Briefing...</span>
      </div>
    );
  }

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="space-y-6 animate-fadeIn max-w-4xl mx-auto py-4">
      
      {/* Action Row */}
      <div className="flex items-center justify-between border-b border-[#1b1b2a] pb-4 print:hidden">
        <Link
          href={`/profiles/${profile.id}`}
          className="flex items-center gap-1.5 px-3 py-1.5 rounded bg-[#0d0d14] hover:bg-[#161623] border border-[#20202e] text-xs font-mono text-zinc-400 hover:text-zinc-200 transition-colors"
        >
          <ChevronLeft className="h-4 w-4" /> Back to Dossier
        </Link>

        <button
          onClick={handlePrint}
          className="flex items-center gap-1.5 px-4 py-2 rounded-lg bg-emerald-500/10 hover:bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 text-xs font-mono font-medium transition-all"
        >
          <Printer className="h-4 w-4" /> Print / Save PDF
        </button>
      </div>

      {/* Printable Sheet */}
      <div className="rounded-xl border border-[#1b1b2a] bg-[#0c0c14] p-8 space-y-8 print:border-none print:bg-white print:text-black">
        
        {/* Header Block */}
        <div className="border-b border-[#1e1e2d] pb-6 print:border-zinc-300">
          <div className="flex items-center justify-between">
            <span className="text-[10px] font-mono text-emerald-400 uppercase tracking-widest print:text-zinc-600">
              Aethon Personal Intelligence Systems // Confidential Briefing
            </span>
            <span className="text-[9px] font-mono text-zinc-500">ID: {profile.id}</span>
          </div>

          <h1 className="text-3xl font-black font-mono text-white mt-2 print:text-black uppercase">
            {profile.name}
          </h1>
          <p className="text-sm font-mono text-zinc-400 mt-1 print:text-zinc-600">
            Current Assignment: <span className="font-bold text-white print:text-black">{profile.title || 'Executive Subject'}</span>
          </p>

          <p className="text-xs font-sans text-zinc-300 mt-4 leading-relaxed max-w-2xl print:text-zinc-700">
            {profile.executiveSummary}
          </p>
        </div>

        {/* Cognitive Vector Metrics */}
        <div className="space-y-3">
          <h3 className="text-xs font-bold font-mono uppercase text-zinc-400 border-b border-[#13131e] pb-1.5 print:text-zinc-700 print:border-zinc-300">
            I. Cognitive Vector Metrics
          </h3>
          <div className="grid grid-cols-2 sm:grid-cols-5 gap-3 text-center font-mono">
            {[
              { label: 'Decision velocity', val: profile.cognitiveVector.decisionVelocity },
              { label: 'Risk appetite', val: profile.cognitiveVector.riskTolerance },
              { label: 'Stress threshold', val: profile.cognitiveVector.stressThreshold },
              { label: 'Systemic rigor', val: profile.cognitiveVector.systemicThinking },
              { label: 'Empathy Attunement', val: profile.cognitiveVector.emotionalAttunement }
            ].map((stat, i) => (
              <div key={i} className="p-3 rounded bg-[#0d0d15] border border-[#1a1a27] print:bg-zinc-50 print:border-zinc-200">
                <span className="text-[9px] text-zinc-500 uppercase block">{stat.label}</span>
                <span className="text-lg font-bold text-white print:text-black block mt-0.5">{stat.val}%</span>
              </div>
            ))}
          </div>
        </div>

        {/* Planetary Coordinates Placements */}
        <div className="space-y-3">
          <h3 className="text-xs font-bold font-mono uppercase text-zinc-400 border-b border-[#13131e] pb-1.5 print:text-zinc-700 print:border-zinc-300">
            II. Ephemeris & Astronomical Placements
          </h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 text-[11px] font-mono">
            {profile.placements.slice(0, 8).map((p, i) => (
              <div key={i} className="p-2.5 rounded bg-[#0d0d15] border border-[#1a1a27] print:bg-zinc-50 print:border-zinc-200">
                <span className="text-zinc-500 block">{p.body}</span>
                <span className="text-white font-bold print:text-black flex items-center gap-1 mt-0.5">
                  <span className="text-cyan-400 text-xs">{getZodiacGlyph(p.sign)}</span>
                  {p.sign} {p.degree}°{p.minute}'
                </span>
                <span className="text-[9px] text-zinc-500 block mt-0.5">House cusp {p.house}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Detailed Behavioral Profile Traits */}
        <div className="space-y-4">
          <h3 className="text-xs font-bold font-mono uppercase text-zinc-400 border-b border-[#13131e] pb-1.5 print:text-zinc-700 print:border-zinc-300">
            III. Strategic Leverage & Shadow Diagnostics
          </h3>
          <div className="space-y-4">
            {profile.traits.map((trait) => (
              <div 
                key={trait.id} 
                className="p-4 rounded-lg bg-[#0d0d15] border border-[#1a1a26] space-y-2.5 print:bg-white print:border-zinc-300 page-break-inside"
              >
                <div className="flex justify-between items-center text-[10px] font-mono">
                  <span className="font-bold text-white print:text-black uppercase">{trait.title}</span>
                  <span className="text-emerald-400">Confidence Score: {trait.confidence}%</span>
                </div>
                
                <p className="text-xs text-zinc-300 leading-relaxed font-sans print:text-zinc-700">
                  {trait.summary}
                </p>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-[11px] font-mono pt-2 border-t border-[#131320] print:border-zinc-200">
                  <div>
                    <span className="text-emerald-400 font-semibold uppercase text-[9px] block">Strategic Leverage Tip:</span>
                    <p className="text-zinc-400 font-sans print:text-zinc-600">{trait.strategicAdvice}</p>
                  </div>
                  <div>
                    <span className="text-amber-400 font-semibold uppercase text-[9px] block">Shadow Trigger Alert:</span>
                    <p className="text-zinc-400 font-sans print:text-zinc-600">{trait.shadowWarning}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Security / Grounding seal */}
        <div className="border-t border-[#1e1e2d] pt-6 flex items-center justify-between text-[10px] font-mono text-zinc-500 print:border-zinc-300 print:text-zinc-600">
          <span className="flex items-center gap-1.5">
            <ShieldCheck className="h-4 w-4 text-emerald-500" />
            Deterministic Grounding Integrity System verified.
          </span>
          <span>AETHON PERSONAL INTELLIGENCE REPORT</span>
        </div>

      </div>

    </div>
  );
}
