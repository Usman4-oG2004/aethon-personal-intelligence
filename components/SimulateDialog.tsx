'use client';

import React, { useState } from 'react';
import { Play, Sparkles, AlertTriangle, ShieldCheck, RefreshCw } from 'lucide-react';
import { Profile } from '../lib/types';

interface SimulateDialogProps {
  profileA: Profile;
  profileB: Profile;
}

export function SimulateDialog({ profileA, profileB }: SimulateDialogProps) {
  const [selectedScenario, setSelectedScenario] = useState<string>('pivot');
  const [simulationState, setSimulationState] = useState<'idle' | 'running' | 'completed'>('idle');

  const scenarios = [
    {
      id: 'pivot',
      title: 'High-Stakes Strategic Pivot Under Runway Pressure',
      description: 'Runway is down to 5 months. Profile A proposes a complete AI architecture shift; Profile B demands continuing to optimize the legacy cash-flow product.'
    },
    {
      id: 'equity',
      title: 'Co-Founder Equity & Role Re-negotiation',
      description: 'Profile A has taken over fundraising and public leadership; Profile B manages entire technical stack. Negotiating milestone cliff reallocation.'
    },
    {
      id: 'hiring',
      title: 'Executive Hire Disagreement (VP of Sales)',
      description: 'Profile A wants a high-octane charismatic closer; Profile B wants an empirical, systems-driven sales ops leader.'
    }
  ];

  const handleRunSimulation = () => {
    setSimulationState('running');
    setTimeout(() => {
      setSimulationState('completed');
    }, 1200);
  };

  return (
    <div className="rounded-xl border border-[#1b1b29] bg-[#0c0c14] p-6 shadow-xl">
      <div className="flex items-center justify-between gap-4 mb-4">
        <div>
          <span className="text-xs font-mono text-emerald-400 font-semibold tracking-wider uppercase block">
            Neural Scenario Simulator
          </span>
          <h3 className="text-lg font-bold text-white tracking-tight">
            Simulate High-Stakes Interaction
          </h3>
        </div>
        <div className="text-xs font-mono px-2.5 py-1 rounded bg-[#161624] border border-[#26263a] text-zinc-300">
          {profileA.name} ⟷ {profileB.name}
        </div>
      </div>

      {/* Scenario Selector */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-2.5 mb-5">
        {scenarios.map((sc) => (
          <button
            key={sc.id}
            onClick={() => {
              setSelectedScenario(sc.id);
              setSimulationState('idle');
            }}
            className={`p-3 rounded-lg text-left transition-all border ${
              selectedScenario === sc.id
                ? 'bg-emerald-500/10 border-emerald-500/40 text-white'
                : 'bg-[#0e0e16] border-[#1c1c28] text-zinc-400 hover:text-zinc-200'
            }`}
          >
            <span className="text-xs font-semibold block mb-1">{sc.title}</span>
            <span className="text-[11px] text-zinc-400 line-clamp-2">{sc.description}</span>
          </button>
        ))}
      </div>

      {/* Run Action */}
      {simulationState === 'idle' && (
        <div className="text-center py-4">
          <button
            onClick={handleRunSimulation}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-gradient-to-r from-emerald-500 to-cyan-600 text-black font-semibold text-xs tracking-wide shadow-lg hover:brightness-110 transition-all font-mono"
          >
            <Play className="h-4 w-4 fill-current" />
            Execute Cognitive Simulation
          </button>
        </div>
      )}

      {simulationState === 'running' && (
        <div className="text-center py-6">
          <RefreshCw className="h-6 w-6 text-emerald-400 animate-spin mx-auto mb-2" />
          <span className="text-xs font-mono text-zinc-400">
            Synthesizing friction vectors, cognitive heuristics, and conversational dialogue...
          </span>
        </div>
      )}

      {simulationState === 'completed' && (
        <div className="space-y-4 animate-fadeIn">
          <div className="rounded-lg bg-[#07070b] border border-[#1b1b26] p-4 text-xs font-mono space-y-3">
            
            {/* Step 1: Initial Move */}
            <div className="border-l-2 border-emerald-500 pl-3">
              <span className="text-emerald-400 font-bold block mb-1">
                T+00:00 — {profileA.name} ({profileA.cognitiveVector.primaryArchetype}):
              </span>
              <p className="text-zinc-300 font-sans">
                "We need to execute the pivot now. Continuing to iterate on the legacy stack is burning 45 days of runway with zero multiple expansion. I am allocating 80% engineering to the AI engine on Monday."
              </p>
            </div>

            {/* Step 2: Friction Reaction */}
            <div className="border-l-2 border-amber-500 pl-3">
              <span className="text-amber-400 font-bold block mb-1">
                T+00:05 — {profileB.name} ({profileB.cognitiveVector.primaryArchetype}):
              </span>
              <p className="text-zinc-300 font-sans">
                "We haven't proven customer willingness-to-pay on the new architecture. Cutting legacy maintenance immediately risks our existing $40k MRR baseline. What is the explicit fall-back trigger if week 2 retention is sub-30%?"
              </p>
            </div>

            {/* Step 3: Synthesis & Tactical Resolution */}
            <div className="p-3.5 rounded bg-emerald-500/10 border border-emerald-500/30">
              <span className="text-emerald-400 font-bold flex items-center gap-1.5 mb-1.5 uppercase tracking-wider text-[11px]">
                <ShieldCheck className="h-4 w-4" />
                AI Tactical De-Escalation Playbook
              </span>
              <p className="text-zinc-200 font-sans leading-relaxed text-xs">
                To prevent deadlock: <strong>{profileA.name}</strong> must grant <strong>{profileB.name}</strong> full authority over the downside kill-switch criteria (e.g. if pilot retention is &lt;35% by Day 21, revert back). In return, <strong>{profileB.name}</strong> must unblock the 14-day prototype sprint without requiring preliminary SLA documentation.
              </p>
            </div>

          </div>

          <div className="flex justify-end">
            <button
              onClick={() => setSimulationState('idle')}
              className="text-xs font-mono text-zinc-400 hover:text-zinc-200 transition-colors"
            >
              ← Reset Scenario
            </button>
          </div>
        </div>
      )}

    </div>
  );
}
