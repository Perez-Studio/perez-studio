# Build plan: kevinperezut.me on Bun + React Router

Updated December 31, 2026. Phases 1 to 4 are in review. The launch setup is ready.

**Goal:** rebuild the site to match the [mockup](https://claude.ai/artifact/CBQpXizdBG9PhrxA6JDicW) in `Perez-Studio/perez-studio`, replacing SvelteKit with Bun + React Router.

**Visual spec:** the mockup. Where this plan and the mockup disagree, the mockup wins.

## Where things stand

| Item            | Today                                                                                       |
| --------------- | ------------------------------------------------------------------------------------------- |
| Git remote      | Already `Perez-Studio/perez-studio`, and its `main` matches local `main`. Nothing to change |
| Repo visibility | **Public**. Private project names and Memoji images stay out of it                          |
| Live site       | `kevinperezut.me`, SvelteKit, behind Cloudflare                                             |
| Images          | 325 MB in `static/` on `main`. This stack replaces them with 3 MB of masters                |

## Setup

### The stack

| Part            | Setup                                                                                                                       |
| --------------- | --------------------------------------------------------------------------------------------------------------------------- |
| Runtime         | Bun 1.4.2 or later for everything. No npm, npx, yarn or pnpm. Only `bun.lock` is committed                                  |
| Framework       | React Router 8 in framework mode, routes listed in `app/routes.ts`                                                          |
| Rendering       | Every page renders on the server (`ssr: true`). No `clientLoader`, no client-only pages                                     |
| Server          | `server.ts` on Bun: static files, caching, security headers                                                                 |
| UI              | React 19.3, TypeScript 7 in strict mode, `~/*` pointing at `app/`                                                           |
| Layout styling  | Tailwind 4 utilities for layout, spacing and type. Tailwind's default palette is off                                        |
| Breakpoints     | Phone first, `tablet:` from 601 px, `desktop:` from 1025 px                                                                 |
| Copy            | Typed files in `app/content/`. Components hold no text of their own                                                         |
| Lint and format | Biome                                                                                                                       |
| Hosting         | Coolify, from GitHub through its GitHub App. No Dockerfile. Settings are under Launch                                       |
| Scripts         | `dev`, `build`, `start`, `typecheck`, `lint`, `format`, `test`, `images`, `images:character`, `images:share`, `toolkit:css` |

### Choices for this site

| Part                      | Choice                                        | Why                                                       |
| ------------------------- | --------------------------------------------- | --------------------------------------------------------- |
| Database, email, waitlist | Left out                                      | The site stores nothing. Contact is an email link         |
| Environment variables     | Only `PORT` and `SITE_URL`                    | Nothing else to configure                                 |
| Tests                     | Bun's own test runner, not Vitest             | One less tool. See Tests below                            |
| Colors                    | Hand-written CSS tokens, not a Tailwind theme | Light, dark and auto come from one file. See Colors below |
| Font                      | Inter, served from the site itself            | It is part of the brand                                   |
| Light, dark and auto      | Included, with a switch in the footer         | Everyone gets the one they prefer                         |
| Icons                     | Opal                                          | See below                                                 |

### Colors

The mockup's `tokens.css` is the source. It moves over as `app/styles/tokens.css`, unchanged.

- Each color is named by its job (`--page`, `--surface`, `--text-quiet`) and written once as `light-dark(light, dark)`.
- The mode only sets `color-scheme` on `<html>`. No component needs to know which mode is on, and there are no `dark:` classes.
- Tailwind gets a short list of names that point at the tokens, so `bg-page` and `text-quiet` work in class names. It holds no color values of its own.
- A test fails if a color value appears anywhere outside `tokens.css`, apart from the browser toolbar colors (kept equal by a test) and the illustration on Home.
- The current `CLAUDE.md` asks for Tailwind's palette and discourages custom colors. Phase 1 updates that rule.

**The switch**

| Behavior              | How                                                                                                                                                |
| --------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------- |
| Light, Dark, Auto     | Three radio buttons in the footer. Auto is the default and follows the device, live                                                                |
| Remembering           | A `mode` cookie holding only `light` or `dark`, set by the server because Safari forgets script-set cookies after a week. Choosing Auto deletes it |
| No flash on load      | The server reads the cookie and sends the right mode in the first HTML. No inline script is needed                                                 |
| Without JavaScript    | The site follows the device, and the switch is hidden                                                                                              |
| Browser toolbar color | `theme-color` changes with the mode                                                                                                                |
| Caching               | Pages depend on the cookie, so Cloudflare must not cache the HTML                                                                                  |

### Tests

`bun run test` builds the site, then runs `bun test`. Test files sit beside the code.

- **Logic and content:** plain unit tests.
- **Pages:** send requests to the real `server.ts` handler, using that build, and check the HTML, redirects, headers and axe results.

Testing the real build matters. Bun's test runner loads modules differently from Vite, so tests on source files can pass while the built pages fail.

### Icons

Use `@perez-studio/opal-icons-react`. It lives on GitHub Packages, so your computer, CI and Coolify each need a token with read access. The published 0.0.1 doesn't have the social logos yet.

Don't wait for it. Start with a local `icons.tsx` holding the roughly 30 icons the mockup uses, under the same names. Switch after [Opal PR 27](https://github.com/Perez-Studio/opal-icons/pull/27) is merged and a new version is released.

## Structure

```
app/
  root.tsx              document shell, metadata, error and 404 page
  entry.server.tsx      streams the HTML
  routes.ts
  routes/
    site-layout.tsx     header, footer, skip link
    home.tsx  projects.tsx  project.tsx  about.tsx  contact.tsx
    healthz.ts  robots.ts  sitemap.ts
  components/           Band, ProjectCard, NextProject, Toolkit, IdeaBox, …
  content/              site.ts  projects.ts  about.ts  tools.ts  contact.ts
  lib/                  seo.ts  cx.ts  request-context.ts
  styles/               app.css  tokens.css  base.css  classes.ts
server/
  env.ts  redirects.ts  security/headers.ts
server.ts
scripts/                image export, share images
public/                 final, compressed images only
docs/PLAN.md            this plan, kept up to date
```

### Pages and redirects

| New page                            | Old addresses that redirect to it (301) |
| ----------------------------------- | --------------------------------------- |
| `/`                                 | `/sales`                                |
| `/projects`                         |                                         |
| `/projects/admiral`                 | `/projects/admiral-ai`                  |
| `/projects/contest-every-race`      | `/projects/cer-website`                 |
| `/projects/swiftflow`               | Unchanged                               |
| `/projects/hispanic-heritage-month` | Unchanged                               |
| `/about`                            | `/tools` and every `/tools/…` page      |
| `/contact`                          | Unchanged                               |
| `/`                                 | `/blog` and its four posts              |

## Phases

Done so far: 1 to 4, and the setup for 5. Next: review the site locally, then launch.

The whole refactor is a stack of pull requests, one per phase, each built on the one before:

`redesign/1-setup` → `redesign/2-foundation` → `redesign/3-pages` → `redesign/4-images-search` → `redesign/5-launch`

**Nothing merges until the whole stack is ready**, because `main` may deploy automatically. Then the stack merges from the bottom up.

A phase is finished when `bun run typecheck`, `bun run lint` and `bun run test` pass, and the page matches the mockup at 1440, 834 and 390 px in light and dark.

### 1. Set up

- Remove the SvelteKit code and add the new setup. The old images stay in `static/` until phase 4.
- Rewrite `CLAUDE.md` for the new stack. Keep the interface guidelines.
- Add the redirects, `/healthz`, and tests for both.
- Add this plan as `docs/PLAN.md`.

### 2. Foundation

- Color tokens and the light, dark and auto switch, with contrast tests in both modes.
- Header, footer, skip link, focus styles, buttons, icons and section bands.
- Copy for the shared parts in `app/content/`. Each page's copy moves with the page.

### 3. Pages

One commit each, in this order:

1. **Projects and project pages.** These matter most and use the most components.
2. **Home.**
3. **About.**
4. **Contact.**

Parts that need more than a straight copy:

| Part                       | Approach                                                                                                                                                                                    |
| -------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Toolkit grid               | A small script picks the best column count for each width and writes it as CSS container queries. A test fails if the file is out of date. No layout jump, and new tools rebalance the grid |
| Inline styles              | The security policy blocks them, so anything the mockup sets with `style` becomes a class                                                                                                   |
| "I'm building ___" box     | A form that posts to Contact, which puts the words in the email link. They stay out of the URL, nothing is stored, and it works without JavaScript                                          |
| Page transitions           | React Router's `viewTransition` links, with each project cover named in CSS, so it grows into its page. Works with the security policy                                                      |
| Project filters            | Keep the choice in the URL (`/projects?kind=apps`), so it can be linked and works without JavaScript                                                                                        |
| Copy email                 | Fall back to selecting the address when the browser refuses                                                                                                                                 |
| Character                  | A still picture in the server's HTML on Home, About and Contact. On Home, a live 3D version takes over once the page is quiet, and waves. See Character below                               |
| Logo and typing animations | Off when the visitor prefers reduced motion                                                                                                                                                 |

The pages leave out two things from the mockup until the real ones exist: the portrait frame and the "Kevin to add" boxes. The questions from those boxes are under "What I need from you".

**Character**

- He comes from Face Studio, and is drawn in code with three.js. `app/character/rig.js` is the studio's code, trimmed to what the site shows. It uses three.js 0.128, the version it was made for; later versions change its colors and shaders.
- Home shows him twice: peeking over the top section's bottom edge, and as a still on the "More about me" card.
- `bun run images:character` draws the stills with that same code, so the still and the live version line up. It needs Chrome.
- The 3D code is one file of about 146 KB compressed. It loads only on Home, after the page, and never when the visitor prefers reduced motion. Without a graphics chip, the still stays.
- He waves for 3.8 seconds when he comes into view or the pointer reaches him, then nothing runs.
- The security policy needed no change.

### 4. Images, search and sharing

- One master per picture in `images/`. `bun run images` writes the WebP sizes and `app/content/images.ts`. The old originals in `static/` are gone from the site, but stay in the Git history.
- Titles, descriptions, canonical links, `robots.txt` and `sitemap.xml`. `bun run images:share` draws the share images and app icons.
- The server compresses pages, scripts and styles.
- Remove Vercel Analytics, since the site no longer runs there.
- Target: main content visible in under 2 seconds on a mid-range phone, with no visible layout shift. Measured on a simulated slow phone: 0.9 to 1.7 seconds, with a layout shift of 0.02 or less.

### 5. Launch

**Coolify settings.** Change these on the existing application at launch. There is no test deployment; review happens locally.

| Setting         | Value                                                                                    |
| --------------- | ---------------------------------------------------------------------------------------- |
| Source          | This repository, through the GitHub App                                                  |
| Branch          | `main`                                                                                   |
| Build pack      | Railpack. It reads the Bun version from `package.json`                                   |
| Install command | `bun install --frozen-lockfile`                                                          |
| Build command   | `bun run build`                                                                          |
| Start command   | `bun run start`                                                                          |
| Port            | `3000`                                                                                   |
| Health check    | `/`, as it is now. The old site answers there too, so a rollback still passes            |
| `SITE_URL`      | `https://kevinperezut.me`. The site won't start without it, and forms fail if it's wrong |

Start with `bun run start`, not `bun run dev`. The dev server skips the redirects, security headers and compression.

**Steps**

1. Review the site from a local production build (`bun run build`, then `bun run start`), in Safari on a Mac and a phone.
2. Add the missing answers and portrait, or launch without them. Replace the stand-in images.
3. Tag the last SvelteKit commit `sveltekit-final`.
4. Merge the stack into `main` from the bottom up. Turn off automatic deploys of `main` first.
5. Change the Coolify settings above, redirect `www` to the main address, deploy, then turn automatic deploys back on. If the build or health check fails, Coolify keeps the old site running.
6. Make sure Cloudflare doesn't cache pages. They depend on the light and dark cookie.
7. Check every page, every redirect, the 404 page and the email link on `kevinperezut.me`.
8. Submit `sitemap.xml` in Google Search Console.
9. Update the homepage link on GitHub, which still points to a dead Vercel address.

**To roll back:** redeploy the previous image from the application's Rollback page in Coolify. If it's no longer listed, deploy `sveltekit-final` with the old npm commands. There is no database, so nothing else needs undoing.

## Checks to carry over from the mockup

**As Bun tests**

- Every page's full text is in the server's HTML, and an unknown address returns a real 404
- Every redirect
- Headings in order, a name on every icon-only link, and no axe problems
- Toolkit: fewest possible empty spots for 1 to 23 tools
- "I'm building" text reaches the email, and an empty box still goes to Contact
- Next project order and project filters
- The mode cookie sets the right mode in the HTML, and any other value is treated as Auto

**In a browser, at the three widths**

- No sideways scrolling, broken images or neighboring sections that blend together
- Touch targets of at least 44 px
- Toolkit icons all the same size, with names on one line
- Copy button, including when the browser refuses
- The light, dark and auto switch: by mouse and keyboard, after a reload, and when the device changes while on Auto
- Back, Forward and scroll position, and no errors when switching pages quickly

## What I need from you

### Before launch

| Needed                                                      | Why                                                                              |
| ----------------------------------------------------------- | -------------------------------------------------------------------------------- |
| A portrait photo                                            | About has a place for one beside Experience                                      |
| Fresh Admiral screenshots                                   | The current ones show an old name                                                |
| Final SwiftFlow icon                                        | It looks a lot like Apple's Swift logo                                           |
| Proper Contest Every Race and Hispanic Heritage Month icons | The current ones are cropped from artwork                                        |
| Answers to the four questions below                         | Each adds a line to a project's "One hard decision". The text works without them |

The four questions:

1. **Admiral:** what did giving every chat its own process cost you? A bug, a rewrite, or something you cut to make it work.
2. **Contest Every Race:** how did you make the case for Webflow, and who needed convincing?
3. **SwiftFlow:** what got harder because it shows SwiftUI? Perhaps something beginners struggled with.
4. **Hispanic Heritage Month:** what did you give up to make time for the badges?

### Optional

- Résumé PDF for the footer
- TelemetryDeck page views
- Civics Lab as a fifth project
- Redirecting `perez.studio`, which is still an older, separate site

## Not in this plan

- **A blog.** Decided against for launch. The four old posts are dropped, and their addresses lead to the home page.
- **Shrinking the Git history.** Old images make it about 455 MB. Fixing that means rewriting shared history, so it should be its own decision.
