import { EvaluationMetric } from '../types';

export const INITIAL_EVALUATIONS: EvaluationMetric[] = [
  {
    id: 'eval-001',
    timestamp: new Date(Date.now() - 3600000 * 5).toISOString(),
    query: 'How does Alex Vance handle high-stakes product decisions under stress?',
    profileId: 'prof-self-01',
    rating: 5,
    accuracyTag: 'uncanny',
    blindspotResonanceScore: 9,
    feedbackText: 'The observation about isolating and pulling strategic authority inward during crisis is 100% accurate. Blew my mind.',
    latencyMs: 340,
    tokensUsed: 420,
    hallucinationDetected: false
  },
  {
    id: 'eval-002',
    timestamp: new Date(Date.now() - 3600000 * 18).toISOString(),
    query: 'What is the primary friction point between Alex and Elena in sprint planning?',
    profileId: 'prof-cofounder-02',
    rating: 5,
    accuracyTag: 'accurate',
    blindspotResonanceScore: 8,
    feedbackText: 'The communication bridge gave us exact wording to stop arguing over status reports.',
    latencyMs: 410,
    tokensUsed: 512,
    hallucinationDetected: false
  },
  {
    id: 'eval-003',
    timestamp: new Date(Date.now() - 3600000 * 36).toISOString(),
    query: 'Evaluate VP candidate Marcus Thorne for risk tolerance and execution velocity',
    profileId: 'prof-team-03',
    rating: 4,
    accuracyTag: 'accurate',
    blindspotResonanceScore: 7,
    feedbackText: 'Very helpful framing for executive hiring interviews.',
    latencyMs: 295,
    tokensUsed: 380,
    hallucinationDetected: false
  }
];

class EvaluationBenchmarkStore {
  private evals: EvaluationMetric[] = [...INITIAL_EVALUATIONS];

  getAllEvals(): EvaluationMetric[] {
    return this.evals;
  }

  logEvaluation(metric: Omit<EvaluationMetric, 'id' | 'timestamp'>): EvaluationMetric {
    const newEval: EvaluationMetric = {
      ...metric,
      id: `eval-${Date.now()}`,
      timestamp: new Date().toISOString()
    };
    this.evals.unshift(newEval);
    return newEval;
  }

  getAggregateMetrics() {
    if (this.evals.length === 0) {
      return {
        totalEvaluations: 0,
        averageRating: 0,
        uncannyAccuracyRate: 0,
        avgBlindspotResonance: 0,
        avgLatencyMs: 0,
        zeroHallucinationRate: 100
      };
    }

    const total = this.evals.length;
    const avgRating = this.evals.reduce((acc, e) => acc + e.rating, 0) / total;
    const uncannyCount = this.evals.filter(e => e.accuracyTag === 'uncanny').length;
    const avgBlindspot = this.evals.reduce((acc, e) => acc + e.blindspotResonanceScore, 0) / total;
    const avgLatency = this.evals.reduce((acc, e) => acc + e.latencyMs, 0) / total;
    const noHallucination = this.evals.filter(e => !e.hallucinationDetected).length;

    return {
      totalEvaluations: total,
      averageRating: Number(avgRating.toFixed(2)),
      uncannyAccuracyRate: Math.round((uncannyCount / total) * 100),
      avgBlindspotResonance: Number(avgBlindspot.toFixed(1)),
      avgLatencyMs: Math.round(avgLatency),
      zeroHallucinationRate: Math.round((noHallucination / total) * 100)
    };
  }
}

export const globalEvalStore = new EvaluationBenchmarkStore();
