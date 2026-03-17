# www.metanoiaunlimited.com — GitHub + Cloudflare Deploy Plan

> **For Claude:** REQUIRED SUB-SKILL: Use superpowers:executing-plans to implement this plan task-by-task.

**Goal:** Commit the Next.js 14 Metanoia Unlimited website to a new GitHub repo under `metanoiaunlimited` org, then deploy it to Cloudflare Pages at `www.metanoiaunlimited.com`.

**Architecture:** Static Next.js export (`output: 'export'`) builds to `out/`. Cloudflare Pages hosts the `out/` folder. GitHub repo is source of truth; Cloudflare auto-deploys on every push. The `leviathan-app` and `leviathan-site` are completely untouched.

**Tech Stack:** Next.js 14, React 18, Framer Motion, Tailwind CSS 3, TypeScript, Cloudflare Pages, wrangler 4, GitHub API

**Project root:** `C:\Users\chaza\metanoia-cloudflare`

---

## PREREQUISITE: GitHub Personal Access Token

Before starting, the user must:
1. Go to https://github.com/settings/tokens/new (classic)
2. Set note: `metanoia-deploy`
3. Set expiration: 90 days
4. Check scope: `repo` (full repo access)
5. Click **Generate token** — copy it immediately
6. Provide the token — it will be used as `GITHUB_PAT` in Task 3

---

### Task 1: Update `.gitignore` and stage all source files

**Files:**
- Modify: `C:\Users\chaza\metanoia-cloudflare\.gitignore`

**Step 1: Write the new .gitignore (ADD to existing, never remove lines)**

Replace contents of `.gitignore` with:

```
# dependencies
node_modules/
npm-debug.log*

# Next.js build output — Cloudflare Pages builds this, don't commit
.next/
out/

# Cloudflare
.wrangler/

# Editor
.vscode/
.idea/

# OS
.DS_Store
Thumbs.db

# env
.env
.env.local
.env*.local
```

**Step 2: Verify git status shows correct untracked files**

```bash
cd /c/Users/chaza/metanoia-cloudflare
git status --short
```

Expected: `M .gitignore`, `?? src/`, `?? public/`, `?? next.config.js`, `?? package.json`, `?? tailwind.config.ts`, `?? tsconfig.json`, `?? postcss.config.js`, `?? copilot_readme.json`, `?? docs/`, `?? next-env.d.ts`
NOT expected: `.next/`, `out/`, `node_modules/` should NOT appear (gitignored)

**Step 3: Stage all source files (not build artifacts)**

```bash
cd /c/Users/chaza/metanoia-cloudflare
git add .gitignore
git add src/
git add public/
git add next.config.js
git add package.json
git add package-lock.json
git add tailwind.config.ts
git add tsconfig.json
git add postcss.config.js
git add next-env.d.ts
git add copilot_readme.json
git add docs/
git add css/ js/ pages/ portals/ index.html assets/discord_qr.png assets/discord_qr_new.png
```

Note: Skip `assets/blended_video_final.mp4` if it's very large — we'll handle that separately.

**Step 4: Check the video file size**

```bash
ls -lh /c/Users/chaza/metanoia-cloudflare/assets/blended_video_final.mp4 2>/dev/null || echo "no assets/video"
ls -lh /c/Users/chaza/metanoia-cloudflare/public/blended_video_final.mp4 2>/dev/null || echo "no public/video"
```

If file is under 50MB: `git add assets/ public/blended_video_final.mp4`
If file is over 50MB: skip it (GitHub rejects files over 100MB, and 50MB+ slows clone)

**Step 5: Commit**

```bash
cd /c/Users/chaza/metanoia-cloudflare
git commit -m "feat: add Next.js 14 source layer — pages, components, assets, config

Co-Authored-By: Claude Sonnet 4.6 <noreply@anthropic.com>"
```

Expected: commit succeeds, shows N files changed

---

### Task 2: Verify build works locally

**Step 1: Install deps if node_modules is missing**

```bash
cd /c/Users/chaza/metanoia-cloudflare
ls node_modules 2>/dev/null || npm install
```

**Step 2: Run the build**

```bash
cd /c/Users/chaza/metanoia-cloudflare
npm run build 2>&1
```

Expected: `Export successful`, `out/` directory created with `index.html`, `vision/index.html`, `metaverse/index.html`, etc.
If it fails: note the error and fix before continuing.

**Step 3: Verify out/ has the key pages**

```bash
ls /c/Users/chaza/metanoia-cloudflare/out/
```

Expected directories: `contact/`, `leviathan-of-hashem/`, `metaverse/`, `shop/`, `vision/`
Expected files: `index.html`, `404.html`

---

### Task 3: Create GitHub repo and push

**Prerequisite:** Have the GitHub PAT ready (see top of this doc).

**Step 1: Create the repo via GitHub API**

```bash
GITHUB_PAT="PASTE_TOKEN_HERE"

curl -s -X POST "https://api.github.com/orgs/metanoiaunlimited/repos" \
  -H "Authorization: Bearer $GITHUB_PAT" \
  -H "Accept: application/vnd.github+json" \
  -H "Content-Type: application/json" \
  --data '{
    "name": "metanoia-unlimited-www",
    "description": "Metanoia Unlimited LLC — main company website (Next.js 14, Cloudflare Pages)",
    "private": false,
    "auto_init": false
  }' 2>&1
```

Expected: JSON response with `"full_name": "metanoiaunlimited/metanoia-unlimited-www"`

If org API fails (user is not an org admin for `metanoiaunlimited`), try personal account:
```bash
curl -s -X POST "https://api.github.com/user/repos" \
  -H "Authorization: Bearer $GITHUB_PAT" \
  -H "Content-Type: application/json" \
  --data '{
    "name": "metanoia-unlimited-www",
    "description": "Metanoia Unlimited LLC — main company website",
    "private": false,
    "auto_init": false
  }' 2>&1
```

**Step 2: Add remote and push**

```bash
cd /c/Users/chaza/metanoia-cloudflare
GITHUB_PAT="PASTE_TOKEN_HERE"

# Try org first, fall back to personal if needed
git remote add origin "https://metanoiaunlimited:$GITHUB_PAT@github.com/metanoiaunlimited/metanoia-unlimited-www.git" 2>/dev/null \
  || git remote set-url origin "https://metanoiaunlimited:$GITHUB_PAT@github.com/metanoiaunlimited/metanoia-unlimited-www.git"

git branch -M main
git push -u origin main 2>&1
```

Expected: `Branch 'main' set up to track remote branch 'main' from 'origin'.`

**Step 3: Verify on GitHub**

Open in browser (or curl):
```bash
curl -s "https://api.github.com/repos/metanoiaunlimited/metanoia-unlimited-www" \
  -H "Authorization: Bearer $GITHUB_PAT" | grep '"full_name"'
```

Expected: `"full_name": "metanoiaunlimited/metanoia-unlimited-www"`

---

### Task 4: Deploy to Cloudflare Pages

**Step 1: Create the Pages project**

```bash
cd /c/Users/chaza/metanoia-cloudflare
npx wrangler pages project create metanoia-www --production-branch=main 2>&1
```

Expected: `Successfully created the 'metanoia-www' project. It will be available at https://metanoia-www.pages.dev/`

**Step 2: Deploy the built output**

```bash
cd /c/Users/chaza/metanoia-cloudflare
npx wrangler pages deploy out/ --project-name=metanoia-www --branch=main --commit-dirty=true 2>&1
```

Expected: `Deployment complete! Take a peek over at https://XXXXXXXX.metanoia-www.pages.dev`

**Step 3: Verify the deployment**

```bash
curl -s -o /dev/null -w "%{http_code}" https://metanoia-www.pages.dev/
```

Expected: `200`

Also check the key pages:
```bash
curl -s -o /dev/null -w "%{http_code}" https://metanoia-www.pages.dev/vision/
curl -s -o /dev/null -w "%{http_code}" https://metanoia-www.pages.dev/metaverse/
```

---

### Task 5: Add custom domain `www.metanoiaunlimited.com`

**Step 1: Add domain to Pages project via Cloudflare API**

```bash
TOKEN=$(grep oauth_token ~/.wrangler/config/default.toml | cut -d'"' -f2)
ACCOUNT_ID="37c17f5823f739544c366a8c0789c110"

curl -s -X POST "https://api.cloudflare.com/client/v4/accounts/$ACCOUNT_ID/pages/projects/metanoia-www/domains" \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer $TOKEN" \
  --data '{"name":"www.metanoiaunlimited.com"}' 2>&1
```

Expected: `"status": "initializing"` with a `zone_tag` present

**Step 2: Add CNAME in Cloudflare DNS**

Zone ID for `metanoiaunlimited.com`: `3fc5da2059298b8d93c5b039f671caa2`

Manually in Cloudflare Dashboard → DNS → metanoiaunlimited.com → Records:
- Type: `CNAME`
- Name: `www`
- Target: `metanoia-www.pages.dev`
- Proxy: ✅ Proxied (orange cloud ON)

**Step 3: Verify domain becomes active**

Wait 60 seconds, then:
```bash
TOKEN=$(grep oauth_token ~/.wrangler/config/default.toml | cut -d'"' -f2)
ACCOUNT_ID="37c17f5823f739544c366a8c0789c110"

curl -s "https://api.cloudflare.com/client/v4/accounts/$ACCOUNT_ID/pages/projects/metanoia-www/domains" \
  -H "Authorization: Bearer $TOKEN" 2>&1
```

Expected: `"status": "active"` for `www.metanoiaunlimited.com`

**Step 4: Test live site**

```bash
curl -s -o /dev/null -w "%{http_code}" https://www.metanoiaunlimited.com/
```

Expected: `200`

---

### Task 6: Final commit and summary

**Step 1: Commit the design docs**

```bash
cd /c/Users/chaza/metanoia-cloudflare
git add docs/
git commit -m "docs: add deployment design docs

Co-Authored-By: Claude Sonnet 4.6 <noreply@anthropic.com>"
git push origin main 2>&1
```

**Step 2: Summary of live URLs**

| Site | URL | Cloudflare Project |
|------|-----|--------------------|
| Company website | https://www.metanoiaunlimited.com | metanoia-www |
| Leviathan software | https://leviathan.metanoiaunlimited.com | leviathan-app |

---

## Notes

- The `metanoia-cloudflare` project has `output: 'export'` in `next.config.js` — it produces pure static HTML, perfect for Cloudflare Pages.
- The `src/lib/config.ts` has placeholder values (`PASTE_DISCORD_LINK_HERE`, etc.) — the user can update these in VS Code and push to auto-redeploy.
- Images in `public/` (hero-metanoia.png, hero-leviathan.png, etc.) are already committed to git via this plan.
- The video `blended_video_final.mp4` is in `public/` and `assets/` — if too large for GitHub, host it on Cloudflare R2 or keep in `public/` (Cloudflare Pages serves it from the CDN directly).
