# Implementation Scaffold

This repo currently ships a static prototype. A production implementation can start with:

```text
/src
  /app          # Next.js routes: live, replay, leaderboard, sponsor report
  /components   # scoreboard, vote widget, overlay cards, contestant panes
  /server       # event APIs, Twitch bot workers, AI commentator jobs
  /db           # Prisma/Drizzle schema and migrations
  /integrations # Twitch, YouTube, PostHog, Sentry, model providers
```

First engineering spike: build the voting widget + OBS overlay as a thin realtime vertical slice.
