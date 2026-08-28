import { 
  BirthData, 
  CelestialBodyName, 
  PlanetaryPlacement, 
  HouseCusp, 
  Aspect, 
  AspectType, 
  ZodiacSign, 
  ElementalBalance, 
  ModalityBalance 
} from '../types';

const ZODIAC_SIGNS: ZodiacSign[] = [
  'Aries', 'Taurus', 'Gemini', 'Cancer',
  'Leo', 'Virgo', 'Libra', 'Scorpio',
  'Sagittarius', 'Capricorn', 'Aquarius', 'Pisces'
];

const SIGN_ELEMENTS: Record<ZodiacSign, 'Fire' | 'Earth' | 'Air' | 'Water'> = {
  Aries: 'Fire', Leo: 'Fire', Sagittarius: 'Fire',
  Taurus: 'Earth', Virgo: 'Earth', Capricorn: 'Earth',
  Gemini: 'Air', Libra: 'Air', Aquarius: 'Air',
  Cancer: 'Water', Scorpio: 'Water', Pisces: 'Water'
};

const SIGN_MODALITIES: Record<ZodiacSign, 'Cardinal' | 'Fixed' | 'Mutable'> = {
  Aries: 'Cardinal', Cancer: 'Cardinal', Libra: 'Cardinal', Capricorn: 'Cardinal',
  Taurus: 'Fixed', Leo: 'Fixed', Scorpio: 'Fixed', Aquarius: 'Fixed',
  Gemini: 'Mutable', Virgo: 'Mutable', Sagittarius: 'Mutable', Pisces: 'Mutable'
};

// Calculate Julian Day Number from UTC
export function calculateJulianDay(year: number, month: number, day: number, hour: number, minute: number): number {
  let y = year;
  let m = month;
  if (m <= 2) {
    y -= 1;
    m += 12;
  }
  const a = Math.floor(y / 100);
  const b = 2 - a + Math.floor(a / 4);
  const dayFraction = day + (hour + minute / 60.0) / 24.0;
  return Math.floor(365.25 * (y + 4716)) + Math.floor(30.6001 * (m + 1)) + dayFraction + b - 1524.5;
}

// Convert absolute longitude (0..360) to Sign, Degree, Minute
export function longitudeToSign(lon: number): { sign: ZodiacSign; degree: number; minute: number } {
  let norm = ((lon % 360) + 360) % 360;
  const signIndex = Math.floor(norm / 30);
  const degInSign = norm - signIndex * 30;
  const degree = Math.floor(degInSign);
  const minute = Math.floor((degInSign - degree) * 60);
  return {
    sign: ZODIAC_SIGNS[signIndex % 12],
    degree,
    minute
  };
}

// Low-precision Keplerian orbital elements model for deterministic high-speed positioning
export function calculateCelestialPlacements(birthData: BirthData): {
  placements: PlanetaryPlacement[];
  houseCusps: HouseCusp[];
  aspects: Aspect[];
  elementalBalance: ElementalBalance;
  modalityBalance: ModalityBalance;
} {
  const [year, month, day] = birthData.date.split('-').map(Number);
  const [hour, minute] = birthData.time.split(':').map(Number);

  // Convert to UTC
  const utcHour = (hour - birthData.utcOffset + 24) % 24;
  const jd = calculateJulianDay(year, month, day, utcHour, minute);
  const t = (jd - 2451545.0) / 36525.0; // Julian centuries since J2000.0
  const d = jd - 2451545.0; // Days since J2000.0

  // 1. Sun Longitude
  const l0 = (280.46646 + 36000.76983 * t) % 360;
  const mSun = (357.52911 + 35999.05029 * t) % 360;
  const mSunRad = (mSun * Math.PI) / 180;
  const cSun = (1.914602 - 0.004817 * t) * Math.sin(mSunRad) + (0.019993 - 0.000101 * t) * Math.sin(2 * mSunRad);
  const sunLon = ((l0 + cSun) % 360 + 360) % 360;

  // 2. Moon Longitude
  const lMoon = (218.316 + 13.176396 * d) % 360;
  const mMoon = (134.963 + 13.064993 * d) % 360;
  const fMoon = (93.272 + 13.229350 * d) % 360;
  const moonLon = ((lMoon + 6.289 * Math.sin((mMoon * Math.PI) / 180) - 1.274 * Math.sin(((mMoon - 2 * (lMoon - sunLon)) * Math.PI) / 180)) % 360 + 360) % 360;

  // 3. Mercury
  const mercMean = (252.2509 + 149472.6746 * t) % 360;
  const mercLon = ((mercMean + 23.44 * Math.sin(((mercMean - sunLon) * Math.PI) / 180)) % 360 + 360) % 360;

  // 4. Venus
  const venMean = (181.9798 + 58517.8156 * t) % 360;
  const venLon = ((venMean + 12.18 * Math.sin(((venMean - sunLon) * Math.PI) / 180)) % 360 + 360) % 360;

  // 5. Mars
  const marsMean = (355.433 + 19140.299 * t) % 360;
  const marsLon = ((marsMean + 10.69 * Math.sin(((marsMean - 336.06) * Math.PI) / 180)) % 360 + 360) % 360;

  // 6. Jupiter
  const jupMean = (34.35 + 3034.9 * t) % 360;
  const jupLon = ((jupMean + 5.55 * Math.sin(((jupMean - 14.33) * Math.PI) / 180)) % 360 + 360) % 360;

  // 7. Saturn
  const satMean = (50.08 + 1222.1 * t) % 360;
  const satLon = ((satMean + 6.35 * Math.sin(((satMean - 93.06) * Math.PI) / 180)) % 360 + 360) % 360;

  // 8. Uranus
  const uranLon = ((314.05 + 428.46 * t) % 360 + 360) % 360;

  // 9. Neptune
  const nepLon = ((304.35 + 218.49 * t) % 360 + 360) % 360;

  // 10. Pluto
  const pluLon = ((238.93 + 145.21 * t) % 360 + 360) % 360;

  // 11. North Node
  const nodeLon = ((125.04 - 1934.136 * t) % 360 + 360) % 360;

  // 12. Sidereal Time & Ascendant / Midheaven
  const gmst0 = (280.46061837 + 360.98564736629 * (jd - 2451545.0) + 0.000387933 * t * t) % 360;
  const lmst = ((gmst0 + birthData.longitude) % 360 + 360) % 360;
  const lmstRad = (lmst * Math.PI) / 180;
  const latRad = (birthData.latitude * Math.PI) / 180;
  const epsRad = (23.4392911 * Math.PI) / 180;

  // Midheaven
  const mcLon = ((Math.atan2(Math.sin(lmstRad), Math.cos(lmstRad) * Math.cos(epsRad)) * 180) / Math.PI + 360) % 360;

  // Ascendant
  const ascY = -Math.cos(lmstRad);
  const ascX = Math.sin(lmstRad) * Math.cos(epsRad) + Math.tan(latRad) * Math.sin(epsRad);
  const ascLon = ((Math.atan2(ascY, ascX) * 180) / Math.PI + 360) % 360;

  // House Cusps (Equal/Placidus approximation anchored on Ascendant)
  const houseCusps: HouseCusp[] = [];
  const houseDomains = [
    'Self-Identity & Cognitive Stance',
    'Resource Allocation & Value Systems',
    'Information Processing & Rapid Synthesis',
    'Psychological Foundations & Security',
    'Creative Generation & Risk-Taking',
    'Operational Systems & Work Discipline',
    'Relational Dynamics & Strategic Partnerships',
    'Crisis Navigation & Deep Transformation',
    'Mental Models, Philosophy & Vision',
    'Executive Authority & Public Output',
    'Network Ecosystems & Long-Term Impact',
    'Unconscious Architecture & Blind Spots'
  ];

  for (let i = 0; i < 12; i++) {
    const cuspLon = (ascLon + i * 30) % 360;
    const { sign, degree } = longitudeToSign(cuspLon);
    houseCusps.push({
      house: i + 1,
      sign,
      degree,
      rawLongitude: cuspLon,
      lifeDomain: houseDomains[i]
    });
  }

  // Determine House Placement for any longitude
  const getHouseForLon = (lon: number): number => {
    let diff = (lon - ascLon + 360) % 360;
    return Math.floor(diff / 30) + 1;
  };

  const rawBodies: { name: CelestialBodyName; lon: number; retro: boolean; symbol: string; significance: string }[] = [
    { name: 'Sun', lon: sunLon, retro: false, symbol: '☉', significance: 'Core Drive, Ego Architecture, Executive Vitality' },
    { name: 'Moon', lon: moonLon, retro: false, symbol: '☽', significance: 'Stress Response, Emotional Processing, Instinctive Baseline' },
    { name: 'Mercury', lon: mercLon, retro: false, symbol: '☿', significance: 'Cognitive Framing, Communication Pattern, Decision Logic' },
    { name: 'Venus', lon: venLon, retro: false, symbol: '♀', significance: 'Relational Resonance, Value Topology, Incentive Alignment' },
    { name: 'Mars', lon: marsLon, retro: false, symbol: '♂', significance: 'Execution Force, Aggression Management, Initiative' },
    { name: 'Jupiter', lon: jupLon, retro: false, symbol: '♃', significance: 'Strategic Expansion, Optimism Filter, Growth Calculus' },
    { name: 'Saturn', lon: satLon, retro: false, symbol: '♄', significance: 'Structural Discipline, Insecurity Hotspots, Rigor' },
    { name: 'Uranus', lon: uranLon, retro: false, symbol: '♅', significance: 'Disruption Quotient, Cognitive Divergence, Novelty Bias' },
    { name: 'Neptune', lon: nepLon, retro: false, symbol: '♆', significance: 'Intuitive Synthesis, Ideation, Susceptibility to Illusion' },
    { name: 'Pluto', lon: pluLon, retro: false, symbol: '♇', significance: 'Power Dynamics, High-Stakes Transformation, Control Instincts' },
    { name: 'Ascendant', lon: ascLon, retro: false, symbol: 'AC', significance: 'First-Impression Filter, Exterior Interface, Adaptive Mask' },
    { name: 'Midheaven', lon: mcLon, retro: false, symbol: 'MC', significance: 'Reputational Stance, Career Trajectory, Public Stance' },
    { name: 'NorthNode', lon: nodeLon, retro: true, symbol: '☊', significance: 'Growth Frontier, Evolutionary Tension, Unfamiliar Strengths' }
  ];

  const placements: PlanetaryPlacement[] = rawBodies.map(b => {
    const { sign, degree, minute } = longitudeToSign(b.lon);
    return {
      body: b.name,
      sign,
      degree,
      minute,
      house: getHouseForLon(b.lon),
      isRetrograde: b.retro,
      rawLongitude: b.lon,
      archetypalSymbol: b.symbol,
      domainSignificance: b.significance
    };
  });

  // Calculate Aspects
  const aspects: Aspect[] = [];
  const majorAspectDefinitions: { type: AspectType; angle: number; orb: number; nature: 'harmonious' | 'dynamic_tension' | 'synthetic' | 'friction' }[] = [
    { type: 'conjunction', angle: 0, orb: 7.0, nature: 'synthetic' },
    { type: 'opposition', angle: 180, orb: 7.0, nature: 'dynamic_tension' },
    { type: 'trine', angle: 120, orb: 6.5, nature: 'harmonious' },
    { type: 'square', angle: 90, orb: 6.5, nature: 'friction' },
    { type: 'sextile', angle: 60, orb: 4.5, nature: 'harmonious' },
    { type: 'quincunx', angle: 150, orb: 3.0, nature: 'friction' }
  ];

  for (let i = 0; i < placements.length; i++) {
    for (let j = i + 1; j < placements.length; j++) {
      const p1 = placements[i];
      const p2 = placements[j];

      // Exclude secondary calculated points from generating high noise
      if (p1.body === 'NorthNode' && p2.body === 'Midheaven') continue;

      let diff = Math.abs(p1.rawLongitude - p2.rawLongitude);
      if (diff > 180) diff = 360 - diff;

      for (const def of majorAspectDefinitions) {
        const delta = Math.abs(diff - def.angle);
        if (delta <= def.orb) {
          aspects.push({
            body1: p1.body,
            body2: p2.body,
            type: def.type,
            exactAngle: def.angle,
            actualAngle: Number(diff.toFixed(2)),
            orb: Number(delta.toFixed(2)),
            nature: def.nature,
            cognitiveImpact: `${p1.body} in ${p1.sign} ${def.type} ${p2.body} in ${p2.sign}: ${describeAspectCognition(p1.body, p2.body, def.type)}`
          });
          break;
        }
      }
    }
  }

  // Calculate Elemental & Modality Weights
  let firePoints = 0, earthPoints = 0, airPoints = 0, waterPoints = 0;
  let cardinalPoints = 0, fixedPoints = 0, mutablePoints = 0;

  // Weight primary lights higher
  placements.forEach(p => {
    let weight = 1;
    if (p.body === 'Sun' || p.body === 'Moon' || p.body === 'Ascendant') weight = 3;
    else if (p.body === 'Mercury' || p.body === 'Mars') weight = 2;

    const elem = SIGN_ELEMENTS[p.sign];
    const mod = SIGN_MODALITIES[p.sign];

    if (elem === 'Fire') firePoints += weight;
    if (elem === 'Earth') earthPoints += weight;
    if (elem === 'Air') airPoints += weight;
    if (elem === 'Water') waterPoints += weight;

    if (mod === 'Cardinal') cardinalPoints += weight;
    if (mod === 'Fixed') fixedPoints += weight;
    if (mod === 'Mutable') mutablePoints += weight;
  });

  const totalElem = firePoints + earthPoints + airPoints + waterPoints || 1;
  const elementalBalance: ElementalBalance = {
    fire: Math.round((firePoints / totalElem) * 100),
    earth: Math.round((earthPoints / totalElem) * 100),
    air: Math.round((airPoints / totalElem) * 100),
    water: Math.round((waterPoints / totalElem) * 100),
    dominantElement: getDominantElement(firePoints, earthPoints, airPoints, waterPoints),
    deficiency: getElementDeficiency(firePoints, earthPoints, airPoints, waterPoints)
  };

  const totalMod = cardinalPoints + fixedPoints + mutablePoints || 1;
  const modalityBalance: ModalityBalance = {
    cardinal: Math.round((cardinalPoints / totalMod) * 100),
    fixed: Math.round((fixedPoints / totalMod) * 100),
    mutable: Math.round((mutablePoints / totalMod) * 100),
    dominantModality: getDominantModality(cardinalPoints, fixedPoints, mutablePoints)
  };

  return {
    placements,
    houseCusps,
    aspects,
    elementalBalance,
    modalityBalance
  };
}

function getDominantElement(f: number, e: number, a: number, w: number): 'Fire' | 'Earth' | 'Air' | 'Water' {
  const max = Math.max(f, e, a, w);
  if (max === f) return 'Fire';
  if (max === e) return 'Earth';
  if (max === a) return 'Air';
  return 'Water';
}

function getElementDeficiency(f: number, e: number, a: number, w: number): string {
  const min = Math.min(f, e, a, w);
  if (min === f) return 'Low Fire: Potential inertia in taking uncalculated risks; needs external catalysts for raw initiation.';
  if (min === e) return 'Low Earth: Susceptible to structural disorganization and tactical fatigue; requires systems to ground vision.';
  if (min === a) return 'Low Air: Prone to contextual tunnel-vision; benefits from external objective sounding boards.';
  return 'Low Water: May overlook emotional undercurrents or interpersonal friction until acute eruption occurs.';
}

function getDominantModality(c: number, f: number, m: number): 'Cardinal' | 'Fixed' | 'Mutable' {
  const max = Math.max(c, f, m);
  if (max === c) return 'Cardinal';
  if (max === f) return 'Fixed';
  return 'Mutable';
}

function describeAspectCognition(b1: CelestialBodyName, b2: CelestialBodyName, type: AspectType): string {
  if (b1 === 'Sun' && b2 === 'Mars') {
    return type === 'square' || type === 'opposition' 
      ? 'High friction drive: Tendency to interpret delays as existential threats; rapid tactical counter-punching.'
      : 'Harmonious execution velocity: High alignment between intent and physical output.';
  }
  if (b1 === 'Mercury' && b2 === 'Saturn') {
    return type === 'square' || type === 'opposition'
      ? 'Rigorous hyper-critical filter: Perfectionist paralysis or intense analytical scrutiny before validation.'
      : 'Structured logical architecture: Methodical, resilient problem-solving and institutional memory.';
  }
  if (b1 === 'Moon' && b2 === 'Pluto') {
    return 'Hyper-vigilant psychological sensor: High sensitivity to hidden motives, subtext, and power dynamics under pressure.';
  }
  if (b1 === 'Sun' && b2 === 'Uranus') {
    return 'Cognitive divergence: Unconventional mental heuristics; high resistance to bureaucratic conformity.';
  }
  return `Synthesizes ${b1} core impulse with ${b2} archetype in a ${type} configuration.`;
}
