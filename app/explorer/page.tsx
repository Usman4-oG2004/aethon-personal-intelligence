'use client';

import React, { useState, useEffect, useRef } from 'react';
import { useSearchParams } from 'next/navigation';
import { 
  MessageSquareCode, 
  Send, 
  RefreshCw, 
  Users, 
  HelpCircle, 
  Sparkles,
  Play,
  CornerDownLeft,
  ChevronRight,
  ShieldAlert
} from 'lucide-react';
import { globalProfileStore } from '@/lib/store/profileStore';
import { Profile, ChatMessage, GroundingCitation } from '@/lib/types';
import { CitationBadge } from '@/components/CitationBadge';
import { FeedbackWidget } from '@/components/FeedbackWidget';

function ExplorerContent() {
  const searchParams = useSearchParams();
  const initialQuery = searchParams.get('q') || '';
  const initialProfileId = searchParams.get('profileId') || '';

  const [profiles, setProfiles] = useState<Profile[]>([]);
  const [profileId, setProfileId] = useState('');
  const [secondaryProfileId, setSecondaryProfileId] = useState('');

  const [query, setQuery] = useState('');
  const [loading, setLoading] = useState(false);
  const [chatLog, setChatLog] = useState<ChatMessage[]>([]);

  // Telemetry state tracking for feedback widgets
  const [lastExecutedQuery, setLastExecutedQuery] = useState('');
  const [feedbackPromptOpen, setFeedbackPromptOpen] = useState(false);

  useEffect(() => {
    const list = globalProfileStore.getProfiles();
    setProfiles(list);
    if (list.length > 0) {
      setProfileId(initialProfileId || list[0].id);
    }

    if (initialQuery) {
      setQuery(initialQuery);
    }
  }, [initialQuery, initialProfileId]);

  const handleSend = async (e?: React.FormEvent, customQuery?: string) => {
    if (e) e.preventDefault();
    const queryText = customQuery || query;
    if (!queryText || !profileId) return;

    setLoading(true);
    setQuery('');
    setFeedbackPromptOpen(false);

    // Append User message
    const userMsg: ChatMessage = {
      id: `msg-user-${Date.now()}`,
      role: 'user',
      content: queryText,
      timestamp: new Date().toISOString()
    };
    setChatLog(prev => [...prev, userMsg]);

    try {
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          query: queryText,
          profileId,
          secondaryProfileId: secondaryProfileId || undefined,
          history: chatLog
        })
      });

      if (response.ok) {
        const data = await response.json();
        const assistantMsg: ChatMessage = {
          id: `msg-assistant-${Date.now()}`,
          role: 'assistant',
          content: data.answer,
          citations: data.citations,
          deterministicFactsUsed: data.deterministicFactsUsed,
          confidenceScore: data.confidenceScore,
          timestamp: new Date().toISOString()
        };

        setChatLog(prev => [...prev, assistantMsg]);
        setLastExecutedQuery(queryText);
        setFeedbackPromptOpen(true);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const sampleInquiries = [
    { label: 'Decision Heuristics under extreme crisis', q: 'How does my profile handle decision making and risk allocation under acute stress or crisis conditions?' },
    { label: 'Blind-spots & shadow compensatory behaviors', q: 'What are my primary shadow behaviors and counter-intuitive blind spots in founder-operator relationships?' },
    { label: 'Founder-COO alignment matrix synthesis', q: 'Simulate a co-working dynamic comparing my communication style with my co-founder Elena Vance.' },
    { label: 'Optimal team collaboration protocol', q: 'What specific organizational environments and communication frequencies bring out my best execution capabilities?' }
  ];

  const activeProf = profiles.find(p => p.id === profileId);

  return (
    <div className="space-y-6 animate-fadeIn">
      
      {/* Header */}
      <div className="border-b border-[#1b1b2a] pb-4 flex flex-wrap items-center justify-between gap-4">
        <div>
          <span className="text-xs font-mono text-emerald-400 font-semibold tracking-wider uppercase block">
            Neural Retrieval & Inquiry Bench
          </span>
          <h1 className="text-2xl font-bold tracking-tight text-white font-mono flex items-center gap-2">
            <MessageSquareCode className="h-6 w-6 text-emerald-400" />
            Neural Conversational Explorer
          </h1>
        </div>

        {/* Profile Context Selectors */}
        <div className="flex flex-wrap items-center gap-3">
          <div className="flex items-center gap-2">
            <span className="text-xs font-mono text-zinc-500">Grounding Profile:</span>
            <select
              value={profileId}
              onChange={(e) => setProfileId(e.target.value)}
              className="px-3 py-1.5 rounded bg-[#0f0f18] border border-[#202030] text-xs font-mono text-white focus:outline-none focus:border-emerald-500/50"
            >
              {profiles.map(p => (
                <option key={p.id} value={p.id}>{p.name} ({p.relationship})</option>
              ))}
            </select>
          </div>

          <div className="flex items-center gap-2">
            <span className="text-xs font-mono text-zinc-500">Compare With (Optional):</span>
            <select
              value={secondaryProfileId}
              onChange={(e) => setSecondaryProfileId(e.target.value)}
              className="px-3 py-1.5 rounded bg-[#0f0f18] border border-[#202030] text-xs font-mono text-white focus:outline-none focus:border-emerald-500/50"
            >
              <option value="">[None]</option>
              {profiles.map(p => (
                <option key={p.id} value={p.id} disabled={p.id === profileId}>{p.name} ({p.relationship})</option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {/* Main Conversation Window */}
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        
        {/* Left Column: Sample prompts and specs */}
        <div className="lg:col-span-1 space-y-4">
          <div className="rounded-xl border border-[#1b1b29] bg-[#0c0c14] p-4 space-y-3 font-mono text-xs">
            <h3 className="text-zinc-400 font-bold uppercase tracking-wider text-[11px] flex items-center gap-1.5">
              <Sparkles className="h-3.5 w-3.5 text-emerald-400" />
              Suggested Inquiries
            </h3>
            <p className="text-zinc-500 leading-relaxed text-[11px]">
              Select a strategic prompt or write your own below to query the retrieval engine:
            </p>
            <div className="space-y-2">
              {sampleInquiries.map((sa, idx) => (
                <button
                  key={idx}
                  onClick={() => handleSend(undefined, sa.q)}
                  className="w-full text-left p-2.5 rounded bg-[#07070b] hover:bg-[#12121c] border border-[#1a1a26] hover:border-emerald-500/30 text-zinc-300 transition-all font-mono text-[11px] flex items-start gap-1"
                >
                  <ChevronRight className="h-3.5 w-3.5 text-emerald-500 shrink-0 mt-0.5" />
                  <span>{sa.label}</span>
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Right Column: Chat logs */}
        <div className="lg:col-span-3 flex flex-col justify-between rounded-xl border border-[#1b1b29] bg-[#0c0c14] h-[650px]">
          
          {/* Scrollable messages container */}
          <div className="flex-1 overflow-y-auto p-5 space-y-4">
            {chatLog.length === 0 ? (
              <div className="h-full flex flex-col items-center justify-center text-center p-8 space-y-3 font-mono">
                <div className="h-10 w-10 rounded-lg bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 flex items-center justify-center shadow-[0_0_15px_rgba(16,185,129,0.1)]">
                  Æ
                </div>
                <h4 className="text-sm font-semibold text-zinc-300">Aethon Neural Explorer Ready</h4>
                <p className="text-xs text-zinc-500 max-w-sm leading-relaxed">
                  Query is grounded in the active birth ephemeris and proprietary knowledge database of <span className="text-emerald-400">{activeProf?.name}</span>.
                </p>
              </div>
            ) : (
              chatLog.map((msg, i) => (
                <div 
                  key={msg.id}
                  className={`flex flex-col space-y-1.5 animate-fadeIn max-w-[90%] ${
                    msg.role === 'user' ? 'self-end ml-auto' : 'self-start mr-auto'
                  }`}
                >
                  {/* Speaker */}
                  <span className={`text-[10px] font-mono uppercase tracking-wider ${
                    msg.role === 'user' ? 'text-zinc-500 text-right' : 'text-emerald-400'
                  }`}>
                    {msg.role === 'user' ? 'Operator' : 'Aethon Intelligence'}
                  </span>

                  {/* Bubble content */}
                  <div className={`p-4 rounded-xl border leading-relaxed text-sm ${
                    msg.role === 'user'
                      ? 'bg-[#151522] border-[#252538] text-zinc-100 font-sans'
                      : 'bg-[#0b0b11] border-[#1b1b27] text-zinc-200'
                  }`}>
                    {msg.role === 'user' ? (
                      <p>{msg.content}</p>
                    ) : (
                      <div className="space-y-4 font-sans">
                        {/* Custom markdown parsing helper simulation (keeps layout nice) */}
                        <div className="space-y-3 text-xs leading-relaxed text-zinc-300" dangerouslySetInnerHTML={{
                          __html: msg.content
                            .replace(/### (.*)/g, '<span class="text-sm font-bold text-white font-mono uppercase tracking-wider block mt-2">$1</span>')
                            .replace(/\*\*(.*?)\*\*/g, '<strong class="text-emerald-400 font-semibold">$1</strong>')
                            .replace(/> (.*)/g, '<div class="pl-3 border-l-2 border-emerald-500 text-zinc-400 font-mono py-0.5">$1</div>')
                        }} />
                        
                        {/* Citations & Ephemeris Grounding facts */}
                        <CitationBadge 
                          citations={msg.citations || []} 
                          deterministicFacts={msg.deterministicFactsUsed} 
                        />
                      </div>
                    )}
                  </div>
                </div>
              ))
            )}

            {/* Simulated Live Feedback logging anchor */}
            {feedbackPromptOpen && lastExecutedQuery && activeProf && (
              <div className="animate-fadeIn max-w-[85%] self-start mr-auto">
                <FeedbackWidget 
                  query={lastExecutedQuery} 
                  profileId={activeProf.id} 
                  onSubmitted={() => setFeedbackPromptOpen(false)}
                />
              </div>
            )}

            {loading && (
              <div className="flex items-center gap-2 text-zinc-500 font-mono text-xs p-3">
                <RefreshCw className="h-3.5 w-3.5 text-emerald-500 animate-spin" />
                Retrieving local chunks & running synthesis...
              </div>
            )}
          </div>

          {/* Form input bar */}
          <form onSubmit={handleSend} className="p-4 border-t border-[#1b1b2a] bg-[#09090e] rounded-b-xl flex gap-2">
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={`Ask about ${activeProf?.name}'s cognitive architecture, decision logic, or stress limits...`}
              className="flex-1 px-4 py-2.5 rounded-lg bg-[#050508] border border-[#1c1c2b] text-sm text-zinc-200 placeholder:text-zinc-600 focus:outline-none focus:border-emerald-500/50"
            />
            <button
              type="submit"
              disabled={loading || !query}
              className="px-4 py-2.5 rounded-lg bg-emerald-500/10 hover:bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 font-mono text-xs font-semibold flex items-center gap-1.5 transition-all shadow-[0_0_10px_rgba(16,185,129,0.05)]"
            >
              Send <Send className="h-3.5 w-3.5" />
            </button>
          </form>

        </div>

      </div>

    </div>
  );
}

export default function ExplorerPage() {
  return (
    <React.Suspense fallback={
      <div className="flex h-[60vh] items-center justify-center">
        <span className="text-zinc-500 font-mono animate-pulse">Initializing Neural Explorer...</span>
      </div>
    }>
      <ExplorerContent />
    </React.Suspense>
  );
}
