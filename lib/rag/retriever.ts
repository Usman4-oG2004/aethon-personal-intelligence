import { RAGChunk, Profile } from '../types';
import { PROPRIETARY_KNOWLEDGE_BASE } from '../knowledge/database';

export function retrieveRelevantKnowledge(
  query: string, 
  profile?: Profile,
  topK: number = 3
): RAGChunk[] {
  const normalizedQuery = query.toLowerCase();
  const queryTokens = normalizedQuery.split(/\W+/).filter(t => t.length > 2);

  const scoredChunks = PROPRIETARY_KNOWLEDGE_BASE.map(chunk => {
    let score = 0;

    // 1. Keyword / Token matching in title & content (BM25 surrogate)
    for (const token of queryTokens) {
      if (chunk.title.toLowerCase().includes(token)) score += 3.5;
      if (chunk.content.toLowerCase().includes(token)) score += 1.5;
      if (chunk.tags.some(tag => tag.toLowerCase().includes(token))) score += 4.0;
    }

    // 2. Profile context boosting
    if (profile) {
      const archetypeTokens = profile.cognitiveVector.primaryArchetype.toLowerCase().split(/\W+/);
      for (const t of archetypeTokens) {
        if (chunk.tags.includes(t) || chunk.content.toLowerCase().includes(t)) {
          score += 2.0;
        }
      }

      if (chunk.tags.includes(profile.elementalBalance.dominantElement.toLowerCase())) {
        score += 1.5;
      }
      if (chunk.tags.includes(profile.modalityBalance.dominantModality.toLowerCase())) {
        score += 1.5;
      }
    }

    return {
      ...chunk,
      relevanceScore: Math.min(0.98, Number((score / (queryTokens.length * 5 + 1)).toFixed(2)))
    };
  });

  return scoredChunks
    .sort((a, b) => (b.relevanceScore || 0) - (a.relevanceScore || 0))
    .slice(0, topK);
}
