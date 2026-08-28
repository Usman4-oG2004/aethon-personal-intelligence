import { NextRequest, NextResponse } from 'next/server';
import { globalEvalStore } from '@/lib/evals/benchmark';

export async function GET() {
  return NextResponse.json({
    evaluations: globalEvalStore.getAllEvals(),
    aggregate: globalEvalStore.getAggregateMetrics()
  });
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { query, profileId, rating, accuracyTag, blindspotResonanceScore, feedbackText, latencyMs, tokensUsed, hallucinationDetected } = body;

    const logged = globalEvalStore.logEvaluation({
      query,
      profileId,
      rating,
      accuracyTag,
      blindspotResonanceScore,
      feedbackText,
      latencyMs: latencyMs || 250,
      tokensUsed: tokensUsed || 300,
      hallucinationDetected: hallucinationDetected || false
    });

    return NextResponse.json(logged);
  } catch (error: any) {
    return NextResponse.json({ error: error.message || 'Error logging evaluation' }, { status: 500 });
  }
}
