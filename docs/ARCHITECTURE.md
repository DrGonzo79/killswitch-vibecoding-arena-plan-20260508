# Architecture

## Architectural bet

Start as a production/event stack, not a full SaaS platform. Use proven broadcast tools and a thin web layer until retention and sponsor demand justify custom infrastructure.

## System components

1. **Public web app** — schedule, live event page, replay pages, leaderboards, voting widget.
2. **Producer console** — match setup, timer control, vote prompts, overlay controls, AI commentary queue.
3. **Overlay renderer** — browser-source pages for OBS/StreamYard: scoreboard, vote bars, sponsor cards, AI explainer.
4. **Chat bot** — Twitch/YouTube commands, vote ingestion, moderation hooks.
5. **Event bus** — normalized stream of match events: vote opened, vote cast, tests passed, compile failed, winner declared.
6. **AI commentator** — summarizes code/test events into short, non-hallucinated explainers.
7. **Replay engine** — turns match events and timestamps into recap pages and clip briefs.
8. **Sponsor reporting** — event-level metrics, click tracking, CTA performance, replay analytics.

## Suggested stack

- Frontend: Next.js or Remix, Tailwind, shadcn/ui, lightweight animations.
- Backend: Node.js/TypeScript API routes or Fastify.
- Database: Postgres with Prisma/Drizzle.
- Realtime: Pusher/Ably/Supabase Realtime to avoid premature infra.
- Auth: Clerk or Supabase Auth for producers and contestants; anonymous signed sessions for viewers.
- Chat integrations: Twitch IRC/EventSub first, YouTube LiveChat second.
- Video: Twitch/YouTube embeds for MVP; do not host video initially.
- Observability: PostHog for product analytics, Sentry for errors, structured event logs.

## Data model

```text
User(id, role, handle, email, createdAt)
Contestant(id, userId, displayName, bio, socials, skillTags)
Sponsor(id, name, url, logoUrl, packageTier, contact)
Event(id, title, slug, startsAt, status, streamUrl, replayUrl, sponsorId)
Challenge(id, title, prompt, repoUrl, difficulty, tags, timeLimitMinutes)
Match(id, eventId, challengeId, roundNumber, status, winnerContestantId)
MatchContestant(id, matchId, contestantId, repoUrl, screenLabel, score)
VotePrompt(id, matchId, question, optionsJson, opensAt, closesAt, winningOption)
Vote(id, promptId, viewerId/sessionId, option, source, createdAt)
MatchEvent(id, matchId, type, payloadJson, occurredAt, source)
AICommentary(id, matchEventId, audienceLevel, text, approvedByProducer, createdAt)
Clip(id, eventId, title, startTime, endTime, description, sponsorSafe)
SponsorMetric(id, sponsorId, eventId, impressions, clicks, avgWatchMinutes, reportJson)
```

## AI/model strategy

### Inputs

- Structured event feed from producer actions and chat/vote events.
- Test output and commit messages from throwaway challenge repos.
- Optional speech-to-text transcript from contestants/commentators.
- Challenge prompt and scoring rubric.

### Outputs

- 1–2 sentence live explanations: “Maya just switched from hand-rolled auth to OAuth because the bonus objective rewards shipping speed over customization.”
- Audience-level toggles: beginner, engineer, sponsor-safe recap.
- Replay summaries and clip titles.
- Sponsor report narrative: “Audience engagement peaked during the API integration twist.”

### Guardrails

- AI explains only observed events; no claims about hidden intent.
- Producer approval for on-screen AI commentary in first events.
- Prompt includes challenge, current scoreboard, recent logs, and “unknown if not observed.”
- Use cheaper fast models for live comments; stronger model for post-event recaps.

## Security

- Contestants use throwaway repos and pre-provisioned API keys scoped to challenge sandboxes.
- Secret scanning on repos before publication.
- Producer-only controls behind auth.
- Rate-limit voting and bind votes to session/chat user.

## Build sequence

1. Static event page + manual overlays.
2. Voting widget + producer console.
3. Twitch bot and realtime overlays.
4. AI commentary queue.
5. Replay/sponsor reporting.
6. Viewer accounts and premium replay archive.
