# Git workflow

## Branches

| Branch | Purpose |
| --- | --- |
| `coming-soon` | **Archive / fallback.** The original "Coming Soon" landing page, preserved exactly as it was when the full site work began. Never edit, merge into, or delete this branch. |
| `main` | Production branch. Deploy from here. |
| `feat/full-website` | The full multi-page ViharYatra site (this work). Merged into `main` via pull request when ready to launch. |

## Using the `coming-soon` fallback

If you ever need to put the landing page back live (for example, during a relaunch or an incident):

- Point the host's production branch at `coming-soon` (Netlify / Vercel / Cloudflare Pages: Settings -> Production branch), **or**
- Deploy a preview from `coming-soon` and attach the domain to it.

Switch the production branch back to `main` to restore the full site. No history needs rewriting.

To inspect it locally without disturbing your work:

```bash
git worktree add ../viharyatra-coming-soon coming-soon
```

## Managing future releases

1. Branch from `main`: `git checkout -b feat/<short-name>` (or `fix/...`, `content/...`).
2. Open a pull request into `main`; use the host's preview deploy to review.
3. Merge to `main`; production deploys from `main`.
4. Tag notable releases: `git tag -a v1.0.0 -m "Full website launch" && git push --tags`.

Content-only changes (publishing a journey, switching on the Journal) need no code branch beyond a small PR:

- Journey on/off or pause: edit `enabled` / `status` in `src/content/journeys/<file>.md`.
- Page or menu on/off: edit `pages` / `navItems` in `src/data/siteConfig.ts`.

## Launching the full site

```bash
git checkout main
git merge --no-ff feat/full-website   # or merge the PR on GitHub
git push origin main
```

`coming-soon` is untouched by this.
