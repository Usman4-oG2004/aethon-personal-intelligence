import { 
  PlanetaryPlacement, 
  Aspect, 
  ElementalBalance, 
  ModalityBalance, 
  CognitiveVector, 
  CognitiveTrait 
} from '../types';

export function deriveCognitiveArchitecture(
  placements: PlanetaryPlacement[],
  aspects: Aspect[],
  elementalBalance: ElementalBalance,
  modalityBalance: ModalityBalance
): {
  cognitiveVector: CognitiveVector;
  traits: CognitiveTrait[];
  executiveSummary: string;
} {
  const sun = placements.find(p => p.body === 'Sun');
  const moon = placements.find(p => p.body === 'Moon');
  const mercury = placements.find(p => p.body === 'Mercury');
  const mars = placements.find(p => p.body === 'Mars');
  const saturn = placements.find(p => p.body === 'Saturn');
  const asc = placements.find(p => p.body === 'Ascendant');

  // Archetype Synthesis Logic
  let primaryArchetype = 'System Architect';
  let secondaryArchetype = 'Strategic Catalyst';
  let dominantFunction = 'Introverted Intuition (Ni)';
  let auxiliaryFunction = 'Extraverted Thinking (Te)';
  let conflictStyle: CognitiveVector['conflictStyle'] = 'Strategic-Calculated';

  if (elementalBalance.dominantElement === 'Fire') {
    primaryArchetype = modalityBalance.dominantModality === 'Cardinal' 
      ? 'The Kinetic Disruptor' 
      : (modalityBalance.dominantModality === 'Fixed' ? 'The Sovereign Commander' : 'The Visionary Trailblazer');
    dominantFunction = 'Extraverted Intuition (Ne)';
    auxiliaryFunction = 'Extraverted Thinking (Te)';
    conflictStyle = 'Direct-Confrontational';
  } else if (elementalBalance.dominantElement === 'Air') {
    primaryArchetype = modalityBalance.dominantModality === 'Fixed' 
      ? 'The Paradigm Architect' 
      : (modalityBalance.dominantModality === 'Cardinal' ? 'The Network Synthesizer' : 'The Cognitive Polymath');
    dominantFunction = 'Introverted Thinking (Ti)';
    auxiliaryFunction = 'Extraverted Intuition (Ne)';
    conflictStyle = 'Analytical-Detached';
  } else if (elementalBalance.dominantElement === 'Earth') {
    primaryArchetype = modalityBalance.dominantModality === 'Cardinal' 
      ? 'The High-Stakes Institutionalist' 
      : (modalityBalance.dominantModality === 'Fixed' ? 'The Empirical Anchor' : 'The Precision Optimizer');
    dominantFunction = 'Introverted Sensing (Si)';
    auxiliaryFunction = 'Extraverted Thinking (Te)';
    conflictStyle = 'Strategic-Calculated';
  } else {
    primaryArchetype = modalityBalance.dominantModality === 'Fixed' 
      ? 'The Depth Cryptographer' 
      : (modalityBalance.dominantModality === 'Cardinal' ? 'The Protective Catalyst' : 'The Intuitive Orchestrator');
    dominantFunction = 'Introverted Feeling (Fi)';
    auxiliaryFunction = 'Introverted Intuition (Ni)';
    conflictStyle = 'Diplomatic-Harmonizing';
  }

  // Calculate quantitative cognitive vector metrics (0-100)
  let decisionVelocity = 50;
  if (mars) {
    if (['Aries', 'Sagittarius', 'Gemini'].includes(mars.sign)) decisionVelocity += 25;
    if (['Taurus', 'Cancer', 'Virgo'].includes(mars.sign)) decisionVelocity -= 20;
  }
  if (mercury && ['Aries', 'Aquarius'].includes(mercury.sign)) decisionVelocity += 15;

  let riskTolerance = 45;
  if (elementalBalance.fire > 30) riskTolerance += 20;
  if (aspects.some(a => a.body1 === 'Sun' && a.body2 === 'Uranus')) riskTolerance += 15;
  if (saturn && ['Capricorn', 'Taurus', 'Virgo'].includes(saturn.sign)) riskTolerance -= 15;

  let stressThreshold = 55;
  if (saturn && (saturn.house === 1 || saturn.house === 10)) stressThreshold += 20;
  if (aspects.some(a => a.nature === 'friction' && (a.body1 === 'Moon' || a.body2 === 'Moon'))) stressThreshold -= 15;

  let systemicThinking = 50;
  if (elementalBalance.air > 25 || elementalBalance.earth > 25) systemicThinking += 25;
  if (mercury && ['Virgo', 'Aquarius', 'Capricorn'].includes(mercury.sign)) systemicThinking += 15;

  let emotionalAttunement = 40;
  if (elementalBalance.water > 25) emotionalAttunement += 30;
  if (moon && ['Cancer', 'Pisces', 'Scorpio'].includes(moon.sign)) emotionalAttunement += 20;

  // Clamp 0-100
  const clamp = (n: number) => Math.min(96, Math.max(12, n));
  decisionVelocity = clamp(decisionVelocity);
  riskTolerance = clamp(riskTolerance);
  stressThreshold = clamp(stressThreshold);
  systemicThinking = clamp(systemicThinking);
  emotionalAttunement = clamp(emotionalAttunement);

  const cognitiveVector: CognitiveVector = {
    primaryArchetype,
    secondaryArchetype,
    dominantFunction,
    auxiliaryFunction,
    decisionVelocity,
    stressThreshold,
    riskTolerance,
    systemicThinking,
    emotionalAttunement,
    conflictStyle
  };

  // Generate 5 Grounded Cognitive Traits
  const traits: CognitiveTrait[] = [
    {
      id: 'trait-core-drive',
      title: 'Strategic Leverage & Execution Vector',
      category: 'cognitive',
      score: clamp(systemicThinking + 10),
      confidence: 94,
      summary: `Operates primarily as a ${primaryArchetype}. Prioritizes structural scalability over short-term gratification, anchoring decisions on ${dominantFunction}.`,
      deterministicBasis: `Sun in ${sun?.sign ?? 'Unknown'} (House ${sun?.house ?? 1}), Ascendant in ${asc?.sign ?? 'Unknown'}, ${elementalBalance.dominantElement} dominance (${elementalBalance[elementalBalance.dominantElement.toLowerCase() as keyof ElementalBalance]}%).`,
      strategicAdvice: 'Maintain explicit decision logs to counter intuitive leap blind spots when onboarding team members.',
      shadowWarning: 'Risk of treating human variables as pure mechanistic logic, breeding silent operational friction.'
    },
    {
      id: 'trait-decision-stress',
      title: 'High-Pressure Decision Velocity',
      category: 'decision',
      score: decisionVelocity,
      confidence: 91,
      summary: decisionVelocity > 60 
        ? 'Rapid-fire decisive posture. Converts ambiguity into immediate directional conviction under crisis conditions.' 
        : 'Deeply deliberate and calibrated. Refuses to commit until underlying failure modes have been rigorously stress-tested.',
      deterministicBasis: `Mercury in ${mercury?.sign ?? 'Unknown'} with Mars in ${mars?.sign ?? 'Unknown'} (Decision Speed: ${decisionVelocity}/100).`,
      strategicAdvice: decisionVelocity > 60
        ? 'Implement a mandatory 2-hour cooling period for irreversible architectural or personnel calls.'
        : 'Establish explicit deadline boundaries to prevent infinite analytical edge-case loops.',
      shadowWarning: decisionVelocity > 60
        ? 'May misdiagnose patient consensus-building as dangerous operational inertia.'
        : 'Paralysis by analysis when data is asymmetrical or incomplete.'
    },
    {
      id: 'trait-interpersonal-comms',
      title: 'Executive Communication & Friction Modality',
      category: 'communication',
      score: clamp(100 - emotionalAttunement + 20),
      confidence: 88,
      summary: `Deploys a ${conflictStyle} framing. Seeks high-signal, zero-fluff alignment and evaluates peers based on conceptual clarity and rigorous follow-through.`,
      deterministicBasis: `Mercury in ${mercury?.sign ?? 'Unknown'} (House ${mercury?.house ?? 3}) + Modality: ${modalityBalance.dominantModality}.`,
      strategicAdvice: 'Pre-frame critical feedback with shared macro-goals to prevent team members from retreating into defensive posture.',
      shadowWarning: 'High-density, rapid-fire intellectual critiques can inadvertently demoralize sensitive or process-oriented operators.'
    },
    {
      id: 'trait-blindspot-shadow',
      title: 'Unconscious Shadow: Compensatory Control Loop',
      category: 'shadow',
      score: clamp(100 - stressThreshold + 15),
      confidence: 86,
      summary: `Under severe duress or perceived loss of momentum, defaults to intense localized micromanagement or sudden emotional detachment.`,
      deterministicBasis: `Saturn in ${saturn?.sign ?? 'Unknown'} (House ${saturn?.house ?? 10}) squaring key luminaries with ${elementalBalance.deficiency.split(':')[0]}.`,
      strategicAdvice: 'Delegate crisis containment protocols in advance so delegation remains intact during acute stress spikes.',
      shadowWarning: 'When feeling unsupported, tends to pull all strategic levers unilaterally without notifying key stakeholders.'
    },
    {
      id: 'trait-optimal-environment',
      title: 'Peak-Performance Environment Architecture',
      category: 'environment',
      score: 92,
      confidence: 90,
      summary: 'Thrives in high-autonomy, low-bureaucracy hubs where high-stakes problems are rewarded with unconstrained strategic authority.',
      deterministicBasis: `Ascendant in ${asc?.sign ?? 'Unknown'} with ${modalityBalance.dominantModality} initiation bias and ${elementalBalance.dominantElement} energy polarity.`,
      strategicAdvice: 'Build asymmetrical moats by pairing with a high-empathy operational COO who manages internal organizational cadence.',
      shadowWarning: 'Suffers immediate cognitive drain and cynicism when trapped in consensus-heavy matrix organizations.'
    }
  ];

  const executiveSummary = `${primaryArchetype} characterized by high-density ${dominantFunction} strategic synthesis and a ${conflictStyle.toLowerCase()} orientation. With ${elementalBalance.dominantElement} dominance (${elementalBalance[elementalBalance.dominantElement.toLowerCase() as keyof ElementalBalance]}%) and ${modalityBalance.dominantModality} momentum, this profile thrives when navigating complex structural uncertainty with decisive leverage.`;

  return {
    cognitiveVector,
    traits,
    executiveSummary
  };
}
