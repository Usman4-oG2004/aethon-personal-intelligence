# AETHON: High-Precision Personal Intelligence Platform MVP

AETHON is a high-precision, production-grade personal intelligence MVP that translates astronomical birth coordinates into deterministic psychological profiles, decision-making dynamics, relational synergy models, and conversational RAG exploration. Designed with a sleek, obsidian black matte aesthetic.

## Key Capabilities & Features
1. **Deterministic Ephemeris Engine (`/lib/engine/`)**: Mathematical astronomical algorithms (Julian Day calculations, celestial longitude, ascendant / house cusps, harmonic aspects) with zero LLM hallucination.
2. **Cognitive Vector Synthesis (`/lib/engine/archetypes.ts`)**: Derives decision velocity, stress threshold, risk tolerance, systemic thinking, and emotional attunement from astronomical calculations.
3. **Structured Hybrid RAG (`/lib/rag/`)**: Query-aware vector cosine similarity + keyword matching against a proprietary structured knowledge base of leadership, communication, and decision science.
4. **AI Conversation & Grounding (`/lib/ai/`)**: Anthropic Claude & OpenAI API support with a high-fidelity intelligent deterministic fallback simulator for instant zero-config testing.
5. **Relational Synthesis Matrix (`/app/compare/`)**: Computes synergy scores, friction triggers, communication bridges, and simulated live interaction scenarios between profiles.
6. **Accuracy Telemetry Bench (`/app/evals/`)**: Tracks star ratings, accuracy tags (Uncanny/Accurate/Neutral/Inaccurate), and blindspot resonance feedback to systematically measure output quality.
7. **Executive Dossier PDF Export (`/app/dossier/`)**: Clean printer-friendly executive briefing document.

## Architecture Pipeline
```
1. Input: Birth Data (Date, Time, Coordinates)
       ↓
2. Deterministic Ephemeris Math (Zero Hallucination Astronomical Longitudes)
       ↓
3. Cognitive Archetype & Trait Mapping (Pure TypeScript Matrix)
       ↓
4. Hybrid Vector RAG Retrieval (Query-Aware Cosine Similarity Match)
       ↓
5. LLM Context Assembler & Streaming Synthesis (Grounded Context Boundary)
```

## Quick Start / Setup

### Prerequisites
- Node.js >= 18
- npm or yarn

### Installation
1. Clone the repository
2. Install dependencies:
   ```bash
   npm install
   ```
3. Set your environment keys (optional, high-fidelity mock engine operates automatically as fallback):
   ```bash
   export ANTHROPIC_API_KEY="your-anthropic-key"
   export OPENAI_API_KEY="your-openai-key"
   ```
4. Start the local server:
   ```bash
   npm run dev
   ```
5. Open [http://localhost:3000](http://localhost:3000) to view the platform.

## Folder Directory
- `app/` — Next.js App Router endpoints, pages, and API routes.
- `components/` — UI components (Radar Charts, Trait Cards, Feedback Widget, Simulation dialogue).
- `lib/` — Domain Types, Deterministic Math Engine, RAG retriever, and store managers.
- `lib/store/profileStore.ts` — Pre-loaded benchmark profiles (Alex Vance - Founder & Chief Architect, Elena Rostova - COO Co-Founder).
