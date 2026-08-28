import { NextRequest, NextResponse } from 'next/server';
import { globalProfileStore } from '@/lib/store/profileStore';

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { profileAId, profileBId } = body;

    if (!profileAId || !profileBId) {
      return NextResponse.json({ error: 'Both profileAId and profileBId are required' }, { status: 400 });
    }

    const synthesis = globalProfileStore.synthesizeRelationship(profileAId, profileBId);
    if (!synthesis) {
      return NextResponse.json({ error: 'One or both profiles not found' }, { status: 404 });
    }

    return NextResponse.json(synthesis);
  } catch (error: any) {
    return NextResponse.json({ error: error.message || 'Comparison error' }, { status: 500 });
  }
}
