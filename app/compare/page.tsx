'use client';

import React, { useState, useEffect } from 'react';
import { 
  GitCompare, 
  ArrowRightLeft, 
  AlertTriangle, 
  CheckCircle2, 
  MessageSquareCode, 
  TrendingUp, 
  Compass 
} from 'lucide-react';
import { globalProfileStore } from '@/lib/store/profileStore';
import { Profile, RelationalSynthesis } from '@/lib/types';
import { SimulateDialog } from '@/components/SimulateDialog';

export default function ComparePage() {
  const [profiles, setProfiles] = useState<Profile[]>([]);
  const [profileAId, setProfileAId] = useState('');
  const [profileBId, setProfileBId] = useState('');
  const [synthesis, setSynthesis] = useState<RelationalSynthesis | null>(null);

  useEffect(() => {
    const list = globalProfileStore.getProfiles();
    setProfiles(list);
    if (list.length >= 2) {
      setProfileAId(list[0].id);
      setProfileBId(list[1].id);
    }
  }, []);

  const handleCompute = () => {
    if (profileAId && profileBId) {
      const res = globalProfileStore.synthesizeRelationship(profileAId, profileBId);
      setSynthesis(res);
    }
  };

  const pA = profiles.find(p => p.id === profileAId);
  const pB = profiles.find(p => p.id === profileBId);

  return (
    <div className="space-y-6 animate-fadeIn">
      
      {/* Header */}
      <div className="border-b border-[#1b1b2a] pb-4">
        <span className="text-xs font-mono text-emerald-400 font-semibold tracking-wider uppercase block">
          Synastry & Interpersonal Chemistry
        </span>
        <h1 className="text-2xl font-bold tracking-tight text-white font-mono flex items-center gap-2">
          <GitCompare className="h-6 w-6 text-emerald-400" />
          Relational Synthesis Matrix
        </h1>
      </div>

      {/* Selectors Bar */}
      <div className="rounded-xl border border-[#1b1b2a] bg-[#0c0c14] p-5 flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-3 w-full md:w-auto">
          <div className="flex flex-col gap-1 flex-1 md:flex-none">
            <label className="text-[10px] font-mono text-zinc-500">Subject A</label>
            <select
              value={profileAId}
              onChange={(e) => {
                setProfileAId(e.target.value);
                setSynthesis(null);
              }}
              className="px-3 py-2 rounded bg-[#07070b] border border-[#1e1e2d] text-xs font-mono text-white focus:outline-none focus:border-emerald-500/50 min-w-[180px]"
            >
              {profiles.map(p => (
                <option key={p.id} value={p.id}>{p.name} ({p.relationship})</option>
              ))}
            </select>
          </div>

          <div className="text-zinc-500 pt-4 px-1">
            <ArrowRightLeft className="h-4 w-4" />
          </div>

          <div className="flex flex-col gap-1 flex-1 md:flex-none">
            <label className="text-[10px] font-mono text-zinc-500">Subject B</label>
            <select
              value={profileBId}
              onChange={(e) => {
                setProfileBId(e.target.value);
                setSynthesis(null);
              }}
              className="px-3 py-2 rounded bg-[#07070b] border border-[#1e1e2d] text-xs font-mono text-white focus:outline-none focus:border-emerald-500/50 min-w-[180px]"
            >
              {profiles.map(p => (
                <option key={p.id} value={p.id} disabled={p.id === profileAId}>{p.name} ({p.relationship})</option>
              ))}
            </select>
          </div>
        </div>

        <button
          onClick={handleCompute}
          disabled={!profileAId || !profileBId || profileAId === profileBId}
          className="w-full md:w-auto px-5 py-2.5 rounded-lg bg-emerald-500/10 hover:bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 text-xs font-mono font-medium transition-all"
        >
          Compute Relational Synergy
        </button>
      </div>

      {synthesis && pA && pB && (
        <div className="space-y-6 animate-fadeIn">
          
          {/* Synergy Score & Macro Resonance */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            
            {/* Synergy Score meter */}
            <div className="md:col-span-1 rounded-xl border border-[#1b1b2a] bg-[#0c0c14] p-5 flex flex-col items-center justify-center text-center space-y-3">
              <span className="text-[10px] font-mono text-zinc-500 uppercase tracking-wider block">
                Relational Synergy Score
              </span>
              <div className="relative flex items-center justify-center">
                {/* Score Big Circle */}
                <div className="h-28 w-28 rounded-full border-4 border-emerald-500/20 flex flex-col items-center justify-center shadow-[0_0_20px_rgba(16,185,129,0.1)]">
                  <span className="text-3xl font-black font-mono text-white">{synthesis.overallSynergyScore}%</span>
                  <span className="text-[9px] font-mono text-emerald-400 uppercase font-semibold">Resonance</span>
                </div>
              </div>
              <span className="text-[10px] font-mono text-zinc-400">
                Calculated over {pA.placements.length + pB.placements.length} astronomical coordinates
              </span>
            </div>

            {/* Cognitive Resonance explanation */}
            <div className="md:col-span-2 rounded-xl border border-[#1b1b2a] bg-[#0c0c14] p-5 space-y-3.5">
              <span className="text-[10px] font-mono text-emerald-400 uppercase tracking-wider block">
                Macro Cognitive Alignment
              </span>
              <h3 className="text-base font-semibold text-white tracking-tight">
                {pA.name} ({pA.cognitiveVector.primaryArchetype}) ⟷ {pB.name} ({pB.cognitiveVector.primaryArchetype})
              </h3>
              <p className="text-sm text-zinc-300 leading-relaxed font-sans">
                {synthesis.cognitiveResonance}
              </p>
              
              <div className="grid grid-cols-2 gap-3 text-xs font-mono pt-2 border-t border-[#181825]">
                <div className="space-y-1">
                  <span className="text-zinc-500 block">Leadership Dynamic:</span>
                  <span className="text-zinc-200">{synthesis.leadershipCompatibility.decisionMakingDynamic}</span>
                </div>
                <div className="space-y-1">
                  <span className="text-zinc-500 block">Conflict Default:</span>
                  <span className="text-zinc-200">{synthesis.leadershipCompatibility.conflictResolutionRule}</span>
                </div>
              </div>
            </div>

          </div>

          {/* Communication Bridge & Translation Rules */}
          <div className="rounded-xl border border-[#1b1b2a] bg-[#0c0c14] p-5 space-y-4">
            <h3 className="text-sm font-semibold text-white flex items-center gap-1.5 font-mono uppercase tracking-wider">
              <TrendingUp className="h-4 w-4 text-emerald-400" />
              Communication Translator Bridge
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="p-4 rounded-lg bg-[#0e0e16] border border-[#1a1a26] space-y-2">
                <span className="text-[10px] text-emerald-400 font-bold block uppercase font-mono">
                  How {pA.name} Should Communicate to {pB.name}
                </span>
                <p className="text-xs text-zinc-300 leading-relaxed font-sans">
                  {synthesis.communicationBridge.howAToB}
                </p>
              </div>

              <div className="p-4 rounded-lg bg-[#0e0e16] border border-[#1a1a26] space-y-2">
                <span className="text-[10px] text-cyan-400 font-bold block uppercase font-mono">
                  How {pB.name} Should Communicate to {pA.name}
                </span>
                <p className="text-xs text-zinc-300 leading-relaxed font-sans">
                  {synthesis.communicationBridge.howBToA}
                </p>
              </div>
            </div>

            <div className="bg-[#07070b] border border-[#181825] p-3.5 rounded-lg text-xs font-mono space-y-2">
              <span className="text-zinc-500 uppercase block tracking-wider font-bold text-[10px]">
                Translation Playbook Rules
              </span>
              <ul className="space-y-1.5">
                {synthesis.communicationBridge.translationRules.map((rule, idx) => (
                  <li key={idx} className="text-zinc-300 flex items-start gap-2">
                    <span className="text-emerald-400 shrink-0">✦</span>
                    <span>{rule}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Friction Hotspots details */}
          <div className="rounded-xl border border-[#1b1b29] bg-[#0c0c14] p-5 space-y-4">
            <h3 className="text-sm font-semibold text-white flex items-center gap-1.5 font-mono uppercase tracking-wider">
              <AlertTriangle className="h-4 w-4 text-amber-500" />
              Friction Hotspots & Escalation Loops
            </h3>

            <div className="space-y-4">
              {synthesis.frictionHotspots.map((hot, idx) => (
                <div key={idx} className="p-4 rounded-lg bg-[#0e0e16] border border-[#1a1a26] space-y-3">
                  <div className="flex items-center justify-between gap-2 border-b border-[#181825] pb-2">
                    <span className="font-bold text-white text-xs">{hot.area}</span>
                    <span className={`px-2 py-0.5 rounded text-[10px] font-mono font-semibold uppercase ${
                      hot.severity === 'high' || hot.severity === 'critical'
                        ? 'bg-rose-500/10 text-rose-400 border border-rose-500/20'
                        : 'bg-amber-500/10 text-amber-400 border border-amber-500/20'
                    }`}>
                      {hot.severity} Severity
                    </span>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs font-mono">
                    <div className="space-y-1">
                      <span className="text-zinc-500 block">Trigger Context:</span>
                      <p className="text-zinc-300 font-sans">{hot.trigger}</p>
                    </div>
                    <div className="space-y-1">
                      <span className="text-zinc-500 block">Mitigation Protocol:</span>
                      <p className="text-emerald-400 font-sans">{hot.mitigationStrategy}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Live Scenario Simulator Dialogue */}
          <SimulateDialog profileA={pA} profileB={pB} />

        </div>
      )}

    </div>
  );
}
