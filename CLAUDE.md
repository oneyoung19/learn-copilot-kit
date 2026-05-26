# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

```bash
# Start both UI (Next.js) and agent (Mastra) servers concurrently
pnpm dev

# Start servers separately
pnpm dev:ui       # Next.js on default port with Turbopack
pnpm dev:agent    # Mastra agent server

# Start with debug logging
pnpm dev:debug

# Production build
pnpm build
```

Requires `OPENAI_API_KEY` in `.env`.

## Architecture

This is a Next.js + Mastra + CopilotKit starter with two concurrent servers:

- **UI server** (`next dev`): Serves the React frontend
- **Agent server** (`mastra dev`): Runs Mastra agents, started separately from Next.js

### Data flow

```
Browser (React) → CopilotKit provider → /api/copilotkit → CopilotRuntime → MastraAgent → weatherAgent
```

**`src/app/layout.tsx`** wraps the app in `<CopilotKit runtimeUrl="/api/copilotkit" agent="weatherAgent">`, binding the frontend to the `weatherAgent` by default.

**`src/app/api/copilotkit/[[...slug]]/route.ts`** is a catch-all Hono route that bridges CopilotRuntime and Mastra agents via `@ag-ui/mastra`.

**`src/mastra/index.ts`** instantiates the `Mastra` instance with agents and in-memory LibSQL storage.

**`src/mastra/agents/index.ts`** defines `weatherAgent` with an `AgentState` (Zod schema) that holds `proverbs: string[]`. The agent uses per-thread working memory backed by LibSQL.

**`src/mastra/tools/index.ts`** defines `weatherTool` which calls the open-meteo geocoding + forecast APIs (no API key required).

### Key CopilotKit patterns used in `src/app/page.tsx`

| Hook | Purpose |
|---|---|
| `useAgent` | Reads and writes `weatherAgent`'s shared `AgentState` (proverbs) |
| `useFrontendTool` | Registers frontend-callable tools (`setThemeColor`, `weatherTool` render) |
| `useHumanInTheLoop` | Pauses agent execution for user confirmation (`go_to_moon`) |

### Shared state type

`src/lib/types.ts` exports `AgentState`. This must stay in sync with the Zod schema in `src/mastra/agents/index.ts` (`AgentState` defined there with `z.object`).

### TypeScript note

`next.config.ts` sets `typescript.ignoreBuildErrors: true` because `@mastra/memory` beta packages have unstable types. Strict type errors in Mastra-related code may be expected.
