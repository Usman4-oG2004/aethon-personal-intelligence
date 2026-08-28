export type RelationshipCategory = 'self' | 'cofounder' | 'team' | 'candidate' | 'partner' | 'advisor';

export interface BirthData {
  date: string; // YYYY-MM-DD
  time: string; // HH:mm (24hr)
  latitude: number;
  longitude: number;
  locationName: string;
  timezone: string; // e.g. "America/New_York"
  utcOffset: number; // in hours
}

export type CelestialBodyName = 
  | 'Sun' 
  | 'Moon' 
  | 'Mercury' 
  | 'Venus' 
  | 'Mars' 
  | 'Jupiter' 
  | 'Saturn' 
  | 'Uranus' 
  | 'Neptune' 
  | 'Pluto' 
  | 'Ascendant' 
  | 'Midheaven'
  | 'NorthNode';

export type ZodiacSign = 
  | 'Aries' | 'Taurus' | 'Gemini' | 'Cancer' 
  | 'Leo' | 'Virgo' | 'Libra' | 'Scorpio' 
  | 'Sagittarius' | 'Capricorn' | 'Aquarius' | 'Pisces';

export interface PlanetaryPlacement {
  body: CelestialBodyName;
  sign: ZodiacSign;
  degree: number; // 0..29
  minute: number; // 0..59
  house: number; // 1..12
  isRetrograde: boolean;
  rawLongitude: number; // 0..359.99
  archetypalSymbol: string;
  domainSignificance: string;
}

export interface HouseCusp {
  house: number; // 1..12
  sign: ZodiacSign;
  degree: number;
  rawLongitude: number;
  lifeDomain: string;
}

export type AspectType = 'conjunction' | 'opposition' | 'trine' | 'square' | 'sextile' | 'quincunx';

export interface Aspect {
  body1: CelestialBodyName;
  body2: CelestialBodyName;
  type: AspectType;
  exactAngle: number;
  actualAngle: number;
  orb: number;
  nature: 'harmonious' | 'dynamic_tension' | 'synthetic' | 'friction';
  cognitiveImpact: string;
}

export interface ElementalBalance {
  fire: number; // percentage 0-100
  earth: number;
  air: number;
  water: number;
  dominantElement: 'Fire' | 'Earth' | 'Air' | 'Water';
  deficiency: string;
}

export interface ModalityBalance {
  cardinal: number; // percentage 0-100 (Initiation)
  fixed: number; // percentage 0-100 (Execution / Persistence)
  mutable: number; // percentage 0-100 (Adaptation / Synthesis)
  dominantModality: 'Cardinal' | 'Fixed' | 'Mutable';
}

export interface CognitiveVector {
  primaryArchetype: string;
  secondaryArchetype: string;
  dominantFunction: string;
  auxiliaryFunction: string;
  decisionVelocity: number; // 0-100 (Deliberative <-> Instantaneous)
  stressThreshold: number; // 0-100
  riskTolerance: number; // 0-100
  systemicThinking: number; // 0-100
  emotionalAttunement: number; // 0-100
  conflictStyle: 'Direct-Confrontational' | 'Analytical-Detached' | 'Diplomatic-Harmonizing' | 'Strategic-Calculated';
}

export interface CognitiveTrait {
  id: string;
  title: string;
  category: 'cognitive' | 'decision' | 'communication' | 'shadow' | 'environment';
  score: number; // 0-100
  confidence: number; // 0-100
  summary: string;
  deterministicBasis: string;
  strategicAdvice: string;
  shadowWarning: string;
}

export interface Profile {
  id: string;
  name: string;
  title?: string;
  relationship: RelationshipCategory;
  birthData: BirthData;
  placements: PlanetaryPlacement[];
  houseCusps: HouseCusp[];
  aspects: Aspect[];
  elementalBalance: ElementalBalance;
  modalityBalance: ModalityBalance;
  cognitiveVector: CognitiveVector;
  traits: CognitiveTrait[];
  executiveSummary: string;
  createdAt: string;
}

export interface FrictionHotspot {
  area: string;
  severity: 'low' | 'moderate' | 'high' | 'critical';
  trigger: string;
  personAResponse: string;
  personBResponse: string;
  mitigationStrategy: string;
}

export interface RelationalSynthesis {
  id: string;
  profileAId: string;
  profileBId: string;
  overallSynergyScore: number; // 0-100
  cognitiveResonance: string;
  frictionHotspots: FrictionHotspot[];
  communicationBridge: {
    howAToB: string;
    howBToA: string;
    translationRules: string[];
  };
  leadershipCompatibility: {
    decisionMakingDynamic: string;
    executionSpeedAlignment: string;
    conflictResolutionRule: string;
  };
  simulationScenarios: {
    scenarioTitle: string;
    expectedOutcome: string;
    frictionVector: string;
    tacticalPlaybook: string;
  }[];
}

export interface RAGChunk {
  id: string;
  title: string;
  category: 'archetype' | 'decision_science' | 'interpersonal_dynamics' | 'shadow_work' | 'leadership' | 'stress_adaptation';
  tags: string[];
  content: string;
  sourceCitation: string;
  relevanceScore?: number;
}

export interface GroundingCitation {
  source: string;
  relevance: number;
  snippet: string;
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'assistant' | 'system';
  content: string;
  timestamp: string;
  profileId?: string;
  citations?: GroundingCitation[];
  deterministicFactsUsed?: string[];
  confidenceScore?: number;
}

export interface EvaluationMetric {
  id: string;
  timestamp: string;
  query: string;
  profileId: string;
  rating: number; // 1-5
  accuracyTag: 'uncanny' | 'accurate' | 'partially_accurate' | 'inaccurate';
  blindspotResonanceScore: number; // 1-10
  feedbackText?: string;
  latencyMs: number;
  tokensUsed: number;
  hallucinationDetected: boolean;
}
