# Design: Deploy www.metanoiaunlimited.com to GitHub + Cloudflare Pages

**Date:** 2026-03-17
**Project:** Metanoia Unlimited LLC — main company website
**Repo path:** `C:\Users\chaza\metanoia-cloudflare`

## Context

Metanoia Unlimited LLC owns `www.metanoiaunlimited.com`. The website is a Next.js 14
App Router project with 6 pages (Home, Vision, Metaverse, Leviathan of HaShem, Shop,
Contact), Framer Motion animations, cosmic/Kabbalistic theme, and Shopify integration.
The project lives at `C:\Users\chaza\metanoia-cloudflare` and has one local git commit
(static HTML layer). The Next.js source layer is uncommitted.

Leviathan is a separate software product deployed at `leviathan.metanoiaunlimited.com`
(Cloudflare Pages project `leviathan-app`). It is NOT touched by this plan.

## Architecture

```
www.metanoiaunlimited.com
  └── Cloudflare Pages project: metanoia-www
        Build command:  npm run build
        Output dir:     out/
        Source:         github.com/metanoiaunlimited/metanoia-unlimited-www
        Branch:         main

leviathan.metanoiaunlimited.com  ← UNTOUCHED
  └── Cloudflare Pages project: leviathan-app (existing)
```

## Implementation Steps

1. **Update `.gitignore`** — add `.next/`, `out/`, `.wrangler/`, `.vscode/`
2. **Commit all Next.js source** — `src/`, `public/`, `next.config.js`, `tailwind.config.ts`,
   `package.json`, `postcss.config.js`, `tsconfig.json`, docs/
3. **Create GitHub repo** — `metanoiaunlimited/metanoia-unlimited-www` (private or public)
   via GitHub API using a Personal Access Token (PAT)
4. **Push** — set remote origin, push `main` branch
5. **Deploy to Cloudflare Pages** — `npx wrangler pages project create metanoia-www`,
   then `npx wrangler pages deploy out/ --project-name=metanoia-www`
6. **Add custom domain** — `www.metanoiaunlimited.com` via Cloudflare API
7. **Add DNS CNAME** — `www` → `metanoia-www.pages.dev` (proxied)

## Constraints

- **No deletions** — all existing files preserved, only additions
- `.next/`, `out/`, `node_modules/` stay out of git (build artifacts)
- Cloudflare build will run `npm run build` on every GitHub push (auto-deploy)
- `leviathan-app` and `leviathan-site` are completely unaffected

## GitHub Accounts

User has: `chaza41892-gif` (personal) and `metanoiaunlimited` (business org).
Repo will be created under `metanoiaunlimited`.
