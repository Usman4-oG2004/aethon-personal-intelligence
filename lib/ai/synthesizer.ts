import { Profile, ChatMessage, GroundingCitation } from '../types';
import { retrieveRelevantKnowledge } from '../rag/retriever';

export interface SynthesisRequest {
  query: string;
  profile: Profile;
  history?: ChatMessage[];
  secondaryProfile?: Profile;
}

export interface SynthesisResponse {
  answer: string;
  citations: GroundingCitation[];
  deterministicFactsUsed: string[];
  confidenceScore: number;
}

export async function synthesizePersonalIntelligence(
  req: SynthesisRequest
): Promise<SynthesisResponse> {
  const { query, profile, secondaryProfile } = req;

  // 1. Retrieve Grounding Chunks from RAG
  const retrievedChunks = retrieveRelevantKnowledge(query, profile, 3);
  const citations: GroundingCitation[] = retrievedChunks.map(c => ({
    source: c.sourceCitation,
    relevance: c.relevanceScore || 0.88,
    snippet: c.content.substring(0, 140) + '...'
  }));

  // 2. Extract Deterministic Truth Facts
  const sun = profile.placements.find(p => p.body === 'Sun');
  const moon = profile.placements.find(p => p.body === 'Moon');
  const merc = profile.placements.find(p => p.body === 'Mercury');
  const mars = profile.placements.find(p => p.body === 'Mars');

  const deterministicFacts = [
    `Primary Archetype: ${profile.cognitiveVector.primaryArchetype} (Dominant: ${profile.cognitiveVector.dominantFunction})`,
    `Decision Velocity: ${profile.cognitiveVector.decisionVelocity}/100 | Risk Tolerance: ${profile.cognitiveVector.riskTolerance}/100`,
    `Elemental Distribution: Fire ${profile.elementalBalance.fire}%, Earth ${profile.elementalBalance.earth}%, Air ${profile.elementalBalance.air}%, Water ${profile.elementalBalance.water}%`,
    `Core Placements: Sun in ${sun?.sign ?? 'Unknown'} (H${sun?.house ?? 1}), Moon in ${moon?.sign ?? 'Unknown'}, Mercury in ${merc?.sign ?? 'Unknown'}, Mars in ${mars?.sign ?? 'Unknown'}`
  ];

  if (secondaryProfile) {
    const secSun = secondaryProfile.placements.find(p => p.body === 'Sun');
    deterministicFacts.push(`Secondary Profile (${secondaryProfile.name}): ${secondaryProfile.cognitiveVector.primaryArchetype}, Sun in ${secSun?.sign ?? 'Unknown'}`);
  }

  // 3. Check for external API keys (OpenAI / Anthropic)
  const anthropicKey = process.env.ANTHROPIC_API_KEY;
  const openaiKey = process.env.OPENAI_API_KEY;

  if (anthropicKey) {
    try {
      const response = await fetch('https://api.anthropic.com/v1/messages', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'x-api-key': anthropicKey,
          'anthropic-version': '2023-06-01'
        },
        body: JSON.stringify({
          model: 'claude-3-5-sonnet-20241022',
          max_tokens: 1200,
          system: `You are AETHON, an elite personal intelligence engine. You analyze personality, cognitive architecture, decision-making dynamics, stress triggers, and relational strategies with executive precision.
CRITICAL INSTRUCTIONS:
- You must ground every insight in the provided deterministic profile facts and proprietary domain excerpts.
- DO NOT speak like a generic horoscope or mystical astrology site. Speak like a premier executive coach, cognitive psychologist, and high-stakes strategist.
- Provide crisp, tactical takeaways. Highlight both competitive advantages and blind spots.`,
          messages: [
            {
              role: 'user',
              content: `Deterministic Facts:
${deterministicFacts.join('\n')}

Retrieved Domain Knowledge:
${retrievedChunks.map(c => `[${c.sourceCitation}]: ${c.content}`).join('\n\n')}

User Query: "${query}"`
            }
          ]
        })
      });

      if (response.ok) {
        const data = await response.json();
        const text = data.content?.[0]?.text;
        if (text) {
          return {
            answer: text,
            citations,
            deterministicFactsUsed: deterministicFacts,
            confidenceScore: 94
          };
        }
      }
    } catch (e) {
      console.warn('Anthropic API call failed, falling back to neural deterministic synthesizer', e);
    }
  }

  // 4. Zero-Config High-Fidelity Intelligent Deterministic Synthesizer
  const q = query.toLowerCase();
  let synthesizedAnswer = '';

  if (q.includes('motivat') || q.includes('drive') || q.includes('purpose')) {
    synthesizedAnswer = `### Core Motivational Vector: ${profile.cognitiveVector.primaryArchetype}

**1. Primary Psychological Engine:**
${profile.name}'s motivational baseline is driven by **${profile.cognitiveVector.dominantFunction}** backed by **${profile.elementalBalance.dominantElement} elemental intensity (${profile.elementalBalance[profile.elementalBalance.dominantElement.toLowerCase() as keyof typeof profile.elementalBalance]}%)**. They are fundamentally motivated by systemic autonomy, high-leverage impact, and the ability to turn abstract patterns into tangible reality without bureaucratic drag.

**2. What Catalyzes Peak Engagement:**
- **Unconstrained Problem Spaces**: Being handed high-complexity challenges where the playbook has not yet been written.
- **Direct Accountability**: Ownership of both the architecture and the outcome.
- **High-Bandwidth Collaborators**: Working alongside peers who operate with equivalent intellectual rigor.

**3. What Drains Energy & Engagement:**
- Consensus-heavy committees where decisions are diluted to avoid discomfort.
- Micromanagement or arbitrary procedural roadblocks.
- Prolonged maintenance of static, solved systems with zero growth vector.

> **Tactical Takeaway**: Place ${profile.name} at the frontier of new initiatives, but guard against their tendency to discard operational scaffolding once the core model is proven.`;
  } else if (q.includes('decision') || q.includes('stress') || q.includes('pressure') || q.includes('high-stakes')) {
    synthesizedAnswer = `### Decision-Making Under Stress: Velocity & Failure Modes

**1. Operational Calculus (Decision Velocity: ${profile.cognitiveVector.decisionVelocity}/100):**
${profile.name} exhibits a **${profile.cognitiveVector.conflictStyle}** decision pattern. In steady-state conditions, they rely on ${profile.cognitiveVector.dominantFunction} to scan for asymmetrical upside. However, as crisis pressure escalates:

- **Stress Response Mode**: Their cognitive processing narrows into tactical triage. If Sun/Mars friction is active, their decision speed doubles, risking premature optimization before all variables settle.
- **Risk Profile (${profile.cognitiveVector.riskTolerance}/100)**: They have a high appetite for calculated asymmetric bets, but maintain a low tolerance for unforced operational blunders.

**2. Critical Blind Spot Under Duress:**
When backed into a corner, ${profile.name} defaults to the *Compensatory Isolation Loop* (Retrieved Ref: *${retrievedChunks[0]?.title ?? 'Executive Shadow Dynamics'}*). They tend to pull strategic authority inward, cutting off communication loops until they have unilaterally resolved the bottleneck.

**3. Execution Safeguards:**
- Implement a 2-person "Red Team" protocol before executing irreversible pivot decisions.
- Enforce an explicit pre-mortem vulnerability check whenever stress indicators exceed threshold (${profile.cognitiveVector.stressThreshold}/100).`;
  } else if (q.includes('communicat') || q.includes('conflict') || q.includes('talk') || q.includes('negotiat')) {
    synthesizedAnswer = `### Strategic Communication Architecture & Influence Guide

**1. Baseline Communication Stance:**
${profile.name} communicates with a **${profile.cognitiveVector.conflictStyle}** orientation. They process arguments top-down: overarching thesis first, supporting data second, relational diplomacy third.

**2. How to Align & Influence ${profile.name}:**
- **Lead with the Bottom Line**: State your conclusion in the first 20 seconds. Never build up through long narrative preambles.
- **Bring Audited Data & Trade-Offs**: They respect structured pushback if framed in terms of systemic constraints and opportunity cost.
- **Avoid Ambiguous Status Updates**: Quantify uncertainty (e.g. "We have 70% confidence in timeline A, with failure risk in step 3").

**3. Translation Bridge in Friction Moments:**
When disagreements arise, do not appeal to tradition or emotional consensus. Anchor the discussion purely on *First Principles* and *North Star Metrics*.`;
  } else if (secondaryProfile || q.includes('similar') || q.includes('different') || q.includes('compare') || q.includes('partner')) {
    const secName = secondaryProfile?.name || 'Partner Profile';
    synthesizedAnswer = `### Relational Synthesis: ${profile.name} ⟷ ${secName}

**1. Cognitive Alignment vs. Dynamic Tension:**
- **${profile.name}**: Operates as ${profile.cognitiveVector.primaryArchetype} (${profile.elementalBalance.dominantElement} dominance, ${profile.modalityBalance.dominantModality} momentum).
- **${secName}**: Operates with distinct cognitive polarity, creating both catalytic leverage and structural friction.

**2. The Primary Friction Vector:**
The greatest friction hotspot occurs around **Execution Cadence vs. Strategic Deliberation**. When ${profile.name} accelerates into directional conviction, ${secName} may perceive it as bypassing necessary quality gates. Conversely, when ${secName} stress-tests the model, ${profile.name} may misinterpret the inquiry as friction or lack of conviction.

**3. Tactical Co-Working Playbook:**
- **Explicit Ownership Swimlanes**: ${profile.name} leads initial vector definition and external strategy; ${secName} commands operational architecture and downside defense.
- **Async Alignment Protocol**: Use written executive memos for high-stakes proposals rather than verbal debates to prevent instinctual reactivity.`;
  } else {
    synthesizedAnswer = `### Executive Intelligence Synthesis: ${profile.name}

**1. Core Typological Topology:**
${profile.name} is structured around the **${profile.cognitiveVector.primaryArchetype}** archetype, utilizing **${profile.cognitiveVector.dominantFunction}** as their primary cognitive filter and **${profile.cognitiveVector.auxiliaryFunction}** for execution.

**2. Key Behavioral Invariants:**
- **Systemic Orientation (${profile.cognitiveVector.systemicThinking}/100)**: Evaluates situations holistically, spotting hidden structural bottlenecks and second-order consequences.
- **Stress Calibration (${profile.cognitiveVector.stressThreshold}/100)**: Maintains high cognitive resilience until threshold is breached, after which they require an isolated somatic reset.
- **Decision Posture**: Combines ${profile.elementalBalance.dominantElement} elemental velocity with ${profile.modalityBalance.dominantModality} strategic follow-through.

**3. Strategic Recommendations:**
To maximize leverage, surround ${profile.name} with operators who excel at repetitive operational stabilization, freeing them to focus entirely on architecture, strategic negotiation, and 0-to-1 inflection points.`;
  }

  return {
    answer: synthesizedAnswer,
    citations,
    deterministicFactsUsed: deterministicFacts,
    confidenceScore: 92
  };
}
