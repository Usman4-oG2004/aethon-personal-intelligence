'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { useParams } from 'next/navigation';
import { 
  Brain, 
  ChevronLeft, 
  Activity, 
  ShieldAlert, 
  MessageCircle, 
  Layout, 
  Cpu, 
  Flame, 
  Compass,
  Download,
  Calendar,
  MapPin,
  Clock,
  Briefcase
} from 'lucide-react';
import { globalProfileStore } from '@/lib/store/profileStore';
import { Profile } from '@/lib/types';
import { RadarChart } from '@/components/RadarChart';
import { TraitCard } from '@/components/TraitCard';

export default function ProfileDossierPage() {
  const params = useParams();
  const id = params.id as string;

  const [profile, setProfile] = useState<Profile | null>(null);
  const [activeTab, setActiveTab] = useState<'topology' | 'cognitive' | 'decision' | 'comms' | 'shadow'>('topology');

  useEffect(() => {
    const prof = globalProfileStore.getProfileById(id);
    if (prof) setProfile(prof);
  }, [id]);

  if (!profile) {
    return (
      <div className="flex h-[60vh] items-center justify-center">
        <span className="text-zinc-500 font-mono animate-pulse">Loading Profile Dossier...</span>
      </div>
    );
  }

  const tabs = [
    { id: 'topology', label: 'Archetype Topology', icon: Compass },
    { id: 'cognitive', label: 'Cognitive Architecture', icon: Brain },
    { id: 'decision', label: 'Decision Dynamics', icon: Cpu },
    { id: 'comms', label: 'Communication & Leadership', icon: MessageCircle },
    { id: 'shadow', label: 'Shadow & Triggers', icon: ShieldAlert }
  ] as const;

  return (
    <div className="space-y-6 animate-fadeIn">
      
      {/* Header Back & Action Row */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#1b1b2a] pb-4">
        <div className="flex items-center gap-3">
          <Link
            href="/profiles"
            className="p-2 rounded bg-[#0d0d14] hover:bg-[#161623] border border-[#20202e] text-zinc-400 hover:text-zinc-200 transition-colors"
          >
            <ChevronLeft className="h-4 w-4" />
          </Link>
          <div>
            <div className="flex items-center gap-2">
              <span className="text-xs font-mono uppercase text-emerald-400 tracking-wider">
                System Subject Dossier
              </span>
            </div>
            <h1 className="text-2xl font-bold tracking-tight text-white font-mono flex items-center gap-2">
              {profile.name}
              <span className="text-xs px-2.5 py-0.5 rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 font-sans font-medium">
                {profile.relationship.toUpperCase()}
              </span>
            </h1>
          </div>
        </div>

        <div className="flex gap-2">
          <Link
            href={`/dossier/${profile.id}`}
            className="flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#0e0e15] hover:bg-[#161623] text-zinc-300 border border-[#20202f] text-xs font-mono transition-all"
          >
            <Download className="h-4 w-4" />
            Export Briefing
          </Link>
        </div>
      </div>

      {/* Meta Specs Box */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 p-4 rounded-xl border border-[#1b1b2a] bg-[#0c0c14] text-xs font-mono">
        <div className="space-y-1">
          <span className="text-zinc-500 block">Current Assignment</span>
          <span className="text-white font-semibold flex items-center gap-1.5">
            <Briefcase className="h-3.5 w-3.5 text-zinc-400" />
            {profile.title || 'Executive Subject'}
          </span>
        </div>
        <div className="space-y-1">
          <span className="text-zinc-500 block">Birth Epoch / Location</span>
          <span className="text-white font-semibold flex items-center gap-1.5">
            <MapPin className="h-3.5 w-3.5 text-zinc-400" />
            {profile.birthData.locationName}
          </span>
        </div>
        <div className="space-y-1">
          <span className="text-zinc-500 block">Birth Date Reference</span>
          <span className="text-white font-semibold flex items-center gap-1.5">
            <Calendar className="h-3.5 w-3.5 text-zinc-400" />
            {profile.birthData.date} @ {profile.birthData.time} LMT
          </span>
        </div>
        <div className="space-y-1">
          <span className="text-zinc-500 block">Timezone Registry</span>
          <span className="text-white font-semibold flex items-center gap-1.5">
            <Clock className="h-3.5 w-3.5 text-zinc-400" />
            {profile.birthData.timezone} (UTC{profile.birthData.utcOffset >= 0 ? `+${profile.birthData.utcOffset}` : profile.birthData.utcOffset})
          </span>
        </div>
      </div>

      {/* Tabs Selector Navigation */}
      <div className="flex border-b border-[#1b1b2a] overflow-x-auto gap-1">
        {tabs.map((tab) => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex items-center gap-2 px-4 py-2.5 text-xs font-mono border-b-2 whitespace-nowrap transition-all ${
                isActive
                  ? 'border-emerald-500 text-emerald-400 font-bold bg-[#0d0d17]/50'
                  : 'border-transparent text-zinc-400 hover:text-zinc-200 hover:bg-[#07070b]'
              }`}
            >
              <Icon className="h-4 w-4" />
              {tab.label}
            </button>
          );
        })}
      </div>

      {/* Tab Panels */}
      <div className="space-y-6">
        
        {activeTab === 'topology' && (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            
            {/* Left Radar Panel */}
            <div className="lg:col-span-1 rounded-xl border border-[#1b1b2a] bg-[#0c0c14] p-5 flex flex-col items-center">
              <span className="text-[10px] font-mono text-zinc-500 uppercase tracking-wider block mb-4">
                Vector Geometry Plot
              </span>
              <RadarChart vector={profile.cognitiveVector} size={280} />
            </div>

            {/* Right Archetype & Chemistry stats */}
            <div className="lg:col-span-2 space-y-6">
              
              {/* Archetypes Card */}
              <div className="rounded-xl border border-[#1b1b2a] bg-[#0c0c14] p-5 space-y-3.5 font-mono text-xs">
                <h3 className="text-sm font-semibold text-white tracking-tight font-sans">
                  Dual-Archetypal Polarization
                </h3>
                <div className="grid grid-cols-2 gap-4">
                  <div className="p-4 rounded-lg bg-[#0e0e16] border border-[#1a1a26]">
                    <span className="text-[10px] text-zinc-500 block uppercase">Primary Archetype</span>
                    <span className="text-base font-bold text-emerald-400 mt-1 block">
                      {profile.cognitiveVector.primaryArchetype}
                    </span>
                  </div>
                  <div className="p-4 rounded-lg bg-[#0e0e16] border border-[#1a1a26]">
                    <span className="text-[10px] text-zinc-500 block uppercase">Secondary Synthesis</span>
                    <span className="text-base font-bold text-cyan-400 mt-1 block">
                      {profile.cognitiveVector.secondaryArchetype}
                    </span>
                  </div>
                </div>
              </div>

              {/* Elements & Modalities Balance */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                
                {/* Elements */}
                <div className="rounded-xl border border-[#1b1b2a] bg-[#0c0c14] p-5 space-y-3 font-mono">
                  <h4 className="text-xs font-bold text-zinc-400 uppercase tracking-wider">
                    Elemental Balance Polarities
                  </h4>
                  <div className="space-y-2">
                    {[
                      { name: 'Fire (Initiative/Impulse)', val: profile.elementalBalance.fire, color: 'bg-emerald-500' },
                      { name: 'Earth (Stewardship/Rigor)', val: profile.elementalBalance.earth, color: 'bg-cyan-500' },
                      { name: 'Air (Synthesis/Objectivity)', val: profile.elementalBalance.air, color: 'bg-violet-500' },
                      { name: 'Water (Intuition/Resonance)', val: profile.elementalBalance.water, color: 'bg-rose-500' }
                    ].map((el, i) => (
                      <div key={i} className="space-y-1">
                        <div className="flex justify-between text-[10px]">
                          <span className="text-zinc-400">{el.name}</span>
                          <span className="font-bold text-white">{el.val}%</span>
                        </div>
                        <div className="w-full h-1.5 rounded bg-[#161623] overflow-hidden">
                          <div className={`h-full ${el.color}`} style={{ width: `${el.val}%` }} />
                        </div>
                      </div>
                    ))}
                  </div>
                  <div className="text-[10px] text-amber-400/90 pt-1.5 border-t border-[#181825]">
                    {profile.elementalBalance.deficiency}
                  </div>
                </div>

                {/* Modalities */}
                <div className="rounded-xl border border-[#1b1b2a] bg-[#0c0c14] p-5 space-y-3 font-mono">
                  <h4 className="text-xs font-bold text-zinc-400 uppercase tracking-wider">
                    Modality / Action Cadence
                  </h4>
                  <div className="space-y-2">
                    {[
                      { name: 'Cardinal (Initiation Velocity)', val: profile.modalityBalance.cardinal, color: 'bg-emerald-500' },
                      { name: 'Fixed (Operational Durability)', val: profile.modalityBalance.fixed, color: 'bg-cyan-500' },
                      { name: 'Mutable (Adaptive Synthesis)', val: profile.modalityBalance.mutable, color: 'bg-violet-500' }
                    ].map((mo, i) => (
                      <div key={i} className="space-y-1">
                        <div className="flex justify-between text-[10px]">
                          <span className="text-zinc-400">{mo.name}</span>
                          <span className="font-bold text-white">{mo.val}%</span>
                        </div>
                        <div className="w-full h-1.5 rounded bg-[#161623] overflow-hidden">
                          <div className={`h-full ${mo.color}`} style={{ width: `${mo.val}%` }} />
                        </div>
                      </div>
                    ))}
                  </div>
                  <div className="text-[10px] text-zinc-400 pt-1.5 border-t border-[#181825]">
                    Dominant Modality Bias: <span className="font-bold text-white">{profile.modalityBalance.dominantModality}</span>
                  </div>
                </div>

              </div>

            </div>

          </div>
        )}

        {/* Tab Panels: Traits Categories filter */}
        {activeTab === 'cognitive' && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {profile.traits.filter(t => t.category === 'cognitive' || t.category === 'environment').map(t => (
              <TraitCard key={t.id} trait={t} />
            ))}
          </div>
        )}

        {activeTab === 'decision' && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {profile.traits.filter(t => t.category === 'decision').map(t => (
              <TraitCard key={t.id} trait={t} />
            ))}
          </div>
        )}

        {activeTab === 'comms' && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {profile.traits.filter(t => t.category === 'communication').map(t => (
              <TraitCard key={t.id} trait={t} />
            ))}
          </div>
        )}

        {activeTab === 'shadow' && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {profile.traits.filter(t => t.category === 'shadow').map(t => (
              <TraitCard key={t.id} trait={t} />
            ))}
          </div>
        )}

      </div>

    </div>
  );
}
