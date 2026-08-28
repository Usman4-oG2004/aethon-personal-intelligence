import { NextRequest, NextResponse } from 'next/server';
import { calculateCelestialPlacements } from '@/lib/engine/astronomy';
import { deriveCognitiveArchitecture } from '@/lib/engine/archetypes';
import { BirthData } from '@/lib/types';

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const birthData: BirthData = body.birthData;

    if (!birthData || !birthData.date || !birthData.time) {
      return NextResponse.json({ error: 'Missing date or time in birthData' }, { status: 400 });
    }

    const astronomical = calculateCelestialPlacements(birthData);
    const cognitive = deriveCognitiveArchitecture(
      astronomical.placements,
      astronomical.aspects,
      astronomical.elementalBalance,
      astronomical.modalityBalance
    );

    return NextResponse.json({
      astronomical,
      cognitive
    });
  } catch (error: any) {
    return NextResponse.json({ error: error.message || 'Calculation error' }, { status: 500 });
  }
}
