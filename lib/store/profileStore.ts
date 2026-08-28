import { Profile, BirthData, RelationshipCategory, RelationalSynthesis } from '../types';
import { calculateCelestialPlacements } from '../engine/astronomy';
import { deriveCognitiveArchitecture } from '../engine/archetypes';

// Helper to construct a complete profile deterministically
export function buildProfileFromBirthData(
  id: string,
  name: string,
  relationship: RelationshipCategory,
  birthData: BirthData,
  title?: string
): Profile {
  const astronomicalData = calculateCelestialPlacements(birthData);
  const cognitiveData = deriveCognitiveArchitecture(
    astronomicalData.placements,
    astronomicalData.aspects,
    astronomicalData.elementalBalance,
    astronomicalData.modalityBalance
  );

  return {
    id,
    name,
    title: title || (relationship === 'self' ? 'Principal Profile' : `${relationship.toUpperCase()} Dossier`),
    relationship,
    birthData,
    placements: astronomicalData.placements,
    houseCusps: astronomicalData.houseCusps,
    aspects: astronomicalData.aspects,
    elementalBalance: astronomicalData.elementalBalance,
    modalityBalance: astronomicalData.modalityBalance,
    cognitiveVector: cognitiveData.cognitiveVector,
    traits: cognitiveData.traits,
    executiveSummary: cognitiveData.executiveSummary,
    createdAt: new Date().toISOString()
  };
}

// Initial Benchmark Profiles
export const INITIAL_PROFILES: Profile[] = [
  buildProfileFromBirthData(
    'prof-self-01',
    'Alex Vance',
    'self',
    {
      date: '1992-10-24',
      time: '08:45',
      latitude: 40.7128,
      longitude: -74.0060,
      locationName: 'New York, USA',
      timezone: 'America/New_York',
      utcOffset: -4
    },
    'Founder & Chief Architect'
  ),
  buildProfileFromBirthData(
    'prof-cofounder-02',
    'Elena Rostova',
    'cofounder',
    {
      date: '1994-04-12',
      time: '14:20',
      latitude: 37.7749,
      longitude: -122.4194,
      locationName: 'San Francisco, USA',
      timezone: 'America/Los_Angeles',
      utcOffset: -7
    },
    'Co-Founder & Head of Operations'
  ),
  buildProfileFromBirthData(
    'prof-team-03',
    'Marcus Thorne',
    'candidate',
    {
      date: '1990-08-18',
      time: '21:15',
      latitude: 51.5074,
      longitude: -0.1278,
      locationName: 'London, UK',
      timezone: 'Europe/London',
      utcOffset: 1
    },
    'VP Engineering Candidate'
  ),
  buildProfileFromBirthData(
    'prof-advisor-04',
    'Dr. Julian Sterling',
    'advisor',
    {
      date: '1985-01-29',
      time: '05:30',
      latitude: 47.3769,
      longitude: 8.5417,
      locationName: 'Zurich, Switzerland',
      timezone: 'Europe/Zurich',
      utcOffset: 1
    },
    'Strategic Capital Advisor'
  )
];

// In-Memory & LocalStorage synchronization store
class ProfileStore {
  private profiles: Profile[] = [...INITIAL_PROFILES];

  getProfiles(): Profile[] {
    return this.profiles;
  }

  getProfileById(id: string): Profile | undefined {
    return this.profiles.find(p => p.id === id);
  }

  createProfile(
    name: string,
    relationship: RelationshipCategory,
    birthData: BirthData,
    title?: string
  ): Profile {
    const id = `prof-${Date.now()}`;
    const newProfile = buildProfileFromBirthData(id, name, relationship, birthData, title);
    this.profiles.unshift(newProfile);
    return newProfile;
  }

  deleteProfile(id: string): boolean {
    const initialLen = this.profiles.length;
    this.profiles = this.profiles.filter(p => p.id !== id);
    return this.profiles.length < initialLen;
  }

  synthesizeRelationship(idA: string, idB: string): RelationalSynthesis | null {
    const pA = this.getProfileById(idA);
    const pB = this.getProfileById(idB);
    if (!pA || !pB) return null;

    // Calculate Synergy Score
    let synergy = 72;
    if (pA.elementalBalance.dominantElement === pB.elementalBalance.dominantElement) synergy += 10;
    if (Math.abs(pA.cognitiveVector.decisionVelocity - pB.cognitiveVector.decisionVelocity) < 20) synergy += 8;
    else synergy -= 6;

    synergy = Math.min(95, Math.max(45, synergy));

    return {
      id: `rel-${idA}-${idB}`,
      profileAId: idA,
      profileBId: idB,
      overallSynergyScore: synergy,
      cognitiveResonance: `${pA.name} (${pA.cognitiveVector.primaryArchetype}) brings high-density ${pA.cognitiveVector.dominantFunction} vision, while ${pB.name} (${pB.cognitiveVector.primaryArchetype}) anchors execution on ${pB.cognitiveVector.dominantFunction}.`,
      frictionHotspots: [
        {
          area: 'Strategic Prioritization & Execution Speed',
          severity: Math.abs(pA.cognitiveVector.decisionVelocity - pB.cognitiveVector.decisionVelocity) > 25 ? 'high' : 'moderate',
          trigger: `When roadmap timelines are compressed or pivot decisions occur without comprehensive documentation.`,
          personAResponse: `${pA.name} accelerates into directional conviction and demands immediate alignment.`,
          personBResponse: `${pB.name} raises structural edge cases and slows execution to prevent asymmetric downside.`,
          mitigationStrategy: `Institute an asynchronous 24-hour RFC window for architectural shifts above severity level 2.`
        },
        {
          area: 'Conflict De-Escalation & Direct Feedback',
          severity: 'moderate',
          trigger: `Direct public critique during team-wide sprint planning or board updates.`,
          personAResponse: `${pA.name} views direct debate as high-integrity alignment.`,
          personBResponse: `${pB.name} requires 1-on-1 private context before accepting public course corrections.`,
          mitigationStrategy: `Pre-align on contentious agenda items in private 15-minute syncs prior to group meetings.`
        }
      ],
      communicationBridge: {
        howAToB: `Frame all requests with explicit business rationale and quantitative impact metrics. Avoid emotional pleading.`,
        howBToA: `Deliver conclusions and executive summaries first. Reserve methodological caveats for appendix sections.`,
        translationRules: [
          `When ${pA.name} says "This is urgent", translate to: "Let's align on whether this affects Q3 North Star metrics."`,
          `When ${pB.name} says "We need more data", translate to: "Let's define the minimum viable test to validate assumptions."`
        ]
      },
      leadershipCompatibility: {
        decisionMakingDynamic: `Complementary Asymmetry: High potential if strategic veto rights are clearly partitioned.`,
        executionSpeedAlignment: `${pA.cognitiveVector.decisionVelocity > pB.cognitiveVector.decisionVelocity ? `${pA.name} leads vector velocity` : `${pB.name} leads vector velocity`}.`,
        conflictResolutionRule: `Strict First-Principles Rule: In disputes, default to the party with direct operational domain ownership.`
      },
      simulationScenarios: [
        {
          scenarioTitle: 'Co-Founder Equity & Resource Allocation Dispute',
          expectedOutcome: `High probability of constructive resolution (85%) if anchored on milestones rather than historical tenure.`,
          frictionVector: `Risk of ${pA.name} perceiving requests for formal equity vesting cliffs as distrust.`,
          tacticalPlaybook: `Deploy a 4-year milestone-based vesting schedule with explicit operational KPI triggers.`
        },
        {
          scenarioTitle: 'High-Stakes Product Pivot Under Rapid Market Contraction',
          expectedOutcome: `Decisive execution with zero hesitation once the new thesis satisfies downside boundaries.`,
          frictionVector: `Initial 48-hour analytical friction while ${pB.name} audits customer churn data.`,
          tacticalPlaybook: `Authorize ${pA.name} to run a 14-day rapid prototype sprint while ${pB.name} protects the core runway.`
        }
      ]
    };
  }
}

export const globalProfileStore = new ProfileStore();
