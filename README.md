# perez-studio

The portfolio site of Kevin Perez. Start with `CLAUDE.md` and `docs/PLAN.md`.

## Setup

Requires [Bun](https://bun.com) 1.4.2 or later.

```bash
bun install
cp .env.example .env
bun run dev
```

## Commands

```bash
bun run dev        # development server
bun run build      # production build into build/
bun run start      # serve the build with server.ts; SITE_URL must use https
bun run typecheck  # route types, then TypeScript
bun run lint       # Biome
bun run format     # Biome, fixing what it can
bun run test       # build, then bun test
```

Use `bun run test` rather than `bun test` alone, because the tests run against the production build.

## Hosting

Coolify builds from GitHub with `bun run build` and serves with `bun run start`. The settings are in `docs/PLAN.md`, under Launch.
