import { NextRequest, NextResponse } from 'next/server';
import { synthesizePersonalIntelligence } from '@/lib/ai/synthesizer';
import { globalProfileStore } from '@/lib/store/profileStore';

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { query, profileId, secondaryProfileId, history } = body;

    if (!query) {
      return NextResponse.json({ error: 'Query is required' }, { status: 400 });
    }

    const profile = globalProfileStore.getProfileById(profileId) || globalProfileStore.getProfiles()[0];
    const secondaryProfile = secondaryProfileId ? globalProfileStore.getProfileById(secondaryProfileId) : undefined;

    const result = await synthesizePersonalIntelligence({
      query,
      profile,
      secondaryProfile,
      history
    });

    return NextResponse.json(result);
  } catch (error: any) {
    return NextResponse.json({ error: error.message || 'AI Synthesis error' }, { status: 500 });
  }
}
