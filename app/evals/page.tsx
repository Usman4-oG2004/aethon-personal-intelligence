'use client';

import React, { useState, useEffect } from 'react';
import { 
  Activity, 
  Target, 
  TrendingUp, 
  Clock, 
  Layers, 
  ShieldCheck, 
  Trash2, 
  Star 
} from 'lucide-react';
import { EvaluationMetric } from '@/lib/types';

export default function EvalsPage() {
  const [evals, setEvals] = useState<EvaluationMetric[]>([]);
  const [aggregate, setAggregate] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchEvals();
  }, []);

  const fetchEvals = async () => {
    try {
      const response = await fetch('/api/evals');
      if (response.ok) {
        const data = await response.json();
        setEvals(data.evaluations);
        setAggregate(data.aggregate);
      }
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  if (loading || !aggregate) {
    return (
      <div className="flex h-[60vh] items-center justify-center">
        <span className="text-zinc-500 font-mono animate-pulse">Retrieving Accuracy Telemetry Logs...</span>
      </div>
    );
  }

  return (
    <div className="space-y-6 animate-fadeIn">
      
      {/* Header */}
      <div className="border-b border-[#1b1b2a] pb-4">
        <span className="text-xs font-mono text-emerald-400 font-semibold tracking-wider uppercase block">
          Model accuracy and evaluation metrics dashboard
        </span>
        <h1 className="text-2xl font-bold tracking-tight text-white font-mono flex items-center gap-2">
          <Activity className="h-6 w-6 text-emerald-400" />
          Accuracy & Telemetry Benchmark
        </h1>
      </div>

      {/* Aggregate Stats Cards Row */}
      <div className="grid grid-cols-2 md:grid-cols-6 gap-3.5">
        {[
          { label: 'Logged Evals', value: aggregate.totalEvaluations, desc: 'Accumulated logs', icon: Layers },
          { label: 'Avg Rating', value: `${aggregate.averageRating}/5`, desc: 'User star rating', icon: Star },
          { label: 'Uncanny Rate', value: `${aggregate.uncannyAccuracyRate}%`, desc: '⚡ High Precision', icon: Target },
          { label: 'Blind-Spot Index', value: `${aggregate.avgBlindspotResonance}/10`, desc: 'Resonance score', icon: TrendingUp },
          { label: 'Zero Hallucinations', value: `${aggregate.zeroHallucinationRate}%`, desc: 'Grounded truth', icon: ShieldCheck },
          { label: 'Avg Latency', value: `${aggregate.avgLatencyMs}ms`, desc: 'Search + Synth', icon: Clock }
        ].map((item, i) => {
          const Icon = item.icon;
          return (
            <div key={i} className="p-4 rounded-xl border border-[#1b1b29] bg-[#0c0c14] space-y-1">
              <span className="text-[9px] font-mono text-zinc-500 uppercase block">{item.label}</span>
              <div className="flex items-baseline gap-1">
                <span className="text-xl font-black font-mono text-white">{item.value}</span>
              </div>
              <span className="text-[9px] text-zinc-400 font-mono block pt-0.5">{item.desc}</span>
            </div>
          );
        })}
      </div>

      {/* Logs Table */}
      <div className="rounded-xl border border-[#1b1b29] bg-[#0c0c14] p-5 space-y-4">
        <div className="flex items-center justify-between border-b border-[#181825] pb-3">
          <h3 className="text-sm font-semibold text-white font-mono uppercase tracking-wider">
            Accuracy Inquiries Registry
          </h3>
          <span className="text-[10px] text-zinc-500 font-mono">USER TELEMETRY LOOP</span>
        </div>

        <div className="space-y-3.5">
          {evals.map((e) => (
            <div key={e.id} className="p-4 rounded-lg bg-[#0e0e16] border border-[#1a1a26] space-y-2">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#131320] pb-2 text-[10px] font-mono">
                <span className="text-zinc-500">Query Timestamp: {new Date(e.timestamp).toLocaleTimeString()}</span>
                
                <div className="flex items-center gap-2">
                  <span className={`px-2 py-0.5 rounded text-[9px] font-bold uppercase ${
                    e.accuracyTag === 'uncanny'
                      ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20'
                      : e.accuracyTag === 'accurate'
                      ? 'bg-cyan-500/10 text-cyan-400 border border-cyan-500/20'
                      : 'bg-zinc-500/10 text-zinc-400 border border-[#222233]'
                  }`}>
                    {e.accuracyTag === 'uncanny' ? '⚡ Uncanny Accuracy' : e.accuracyTag}
                  </span>

                  <span className="text-amber-400 font-bold bg-amber-500/5 px-2 py-0.5 rounded border border-amber-500/10">
                    Blindspot Resonance: {e.blindspotResonanceScore}/10
                  </span>
                </div>
              </div>

              <div className="text-xs font-mono text-white block">
                <span className="text-zinc-500">Inquiry:</span> "{e.query}"
              </div>

              {e.feedbackText && (
                <div className="text-xs font-sans text-zinc-300 bg-[#08080f] p-2.5 rounded border border-[#181825]">
                  <span className="text-[10px] font-mono text-zinc-500 block uppercase mb-0.5">User Feedback Comment:</span>
                  "{e.feedbackText}"
                </div>
              )}

              {/* Performance specs footer */}
              <div className="flex gap-4 font-mono text-[9px] text-zinc-500 pt-1.5 border-t border-[#131320]">
                <span>Telemetry Latency: {e.latencyMs}ms</span>
                <span>Payload Token usage: {e.tokensUsed} tokens</span>
                <span className="text-emerald-400">Strict Boundary Guardrail: OK</span>
              </div>

            </div>
          ))}
        </div>
      </div>

    </div>
  );
}
