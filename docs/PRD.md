# Product Requirements Document

## Product

**Killswitch** — a live competitive vibe-coding arena where developers race to ship working software while viewers influence the match and AI commentary makes the action understandable.

## ICP

1. **Primary viewer:** 18–38-year-old developer, CS student, indie hacker, or AI builder who already watches Twitch/YouTube tech content and follows AI coding tools.
2. **Contestant:** coding creator, hackathon regular, open-source maintainer, or fast AI-assisted builder seeking audience growth and status.
3. **Sponsor buyer:** developer-tool, cloud, AI coding, API, bootcamp, or recruiting brand that already buys conference booths, creator sponsorships, newsletter ads, or hackathon sponsorships.

## Jobs to be Done

- Viewer: “When I want tech entertainment that actually teaches me, help me watch builders compete so I learn tactics and feel the tension.”
- Contestant: “When I want visibility, help me prove I can ship under pressure and convert that performance into followers, gigs, or reputation.”
- Sponsor: “When I need credible developer attention, help me place my brand inside an event developers choose to watch.”

## MVP promise

A weekly live coding show where 4 contestants solve product-style challenges in 45-minute heats. Viewers vote on twists, an AI caster explains key moves, and the result is clipped into replay content.

## MVP scope

### Must have

- Event landing page with upcoming bracket, contestants, sponsor slots, and call-to-action.
- Lightweight match-control dashboard for producer: contestant cards, timer, challenge, voting prompts, winner state.
- Audience voting widget usable during stream via web and chat commands.
- AI commentator panel that ingests contestant commits/test output/transcripts and generates plain-English explanations.
- Replay pages with key moments, leaderboard, code links, and sponsor reporting.
- Manual admin tooling for contestant onboarding and match setup.

### Should have

- Twitch/YouTube chat bot for vote collection and command prompts.
- OBS/browser overlay scenes for scoreboard, votes, timer, and “AI explains” callouts.
- Public leaderboard by contestant, team, challenge type, and fastest clean ship.
- Sponsor dashboard with impressions, watch time, clicks, and replay views.

### Not in MVP

- Browser-based IDE.
- Automated anti-cheat beyond disclosure and screen sharing.
- Payments for viewer subscriptions.
- Fully self-serve tournament creation.

## Success metrics

- Average live watch time: target ≥ 15 minutes by event 4.
- Mid-match retention: ≥ 45% of peak concurrent viewers still watching at minute 25.
- Voting participation: ≥ 20% of live viewers cast at least one vote.
- Clip yield: ≥ 8 reusable clips per event.
- Sponsor interest: 5 qualified sponsor conversations by event 4.
- Conversion: ≥ 5% of viewers join email/Discord after watching.

## Functional requirements

- Create/edit match: title, challenge, contestants, sponsors, stream URL, start time.
- Trigger voting rounds with options, duration, and result lock.
- Display overlays: timer, votes, contestant status, AI commentary, sponsor bumpers.
- Store events, users, votes, contestants, challenge outcomes, clips, and sponsor metrics.
- Generate AI commentary from structured events and optional transcript snippets.
- Publish replay recap with embedded video link, timeline, winner, metrics, and calls-to-action.

## Trust and safety

- Contestants consent to screen capture and code publication rules.
- No private credentials on stream; provide preconfigured throwaway challenge repos.
- Delay stream by 10–30 seconds for moderation once scale warrants it.
- Clear AI-generated commentary label.
