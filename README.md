# Zelo — Cinematic Redesign (standalone)

Cinematic redesign of the ZeloAI website: original AI-core / energy-cube / HUD
visual system (no DC/Marvel characters or likeness), **light theme by default**
with a dark toggle in the nav (sun/moon, remembered in `localStorage`),
animated hero core + particle swarm, GSAP ScrollTrigger + Lenis motion,
prerendered SEO routes preserved (32 routes, React + Vite).

This is a standalone copy — it does not touch or deploy to the live site.

## Run with Docker (Debian)

### 1. Install Docker (once)

```bash
sudo apt update
sudo apt install -y docker.io docker-compose-plugin unzip
sudo systemctl enable --now docker
# optional: run docker without sudo (log out/in after this)
sudo usermod -aG docker $USER
```

> If `docker-compose-plugin` is not in your Debian release, install Docker
> Engine + Compose plugin from Docker's official Debian repository instead,
> or use the plain `docker build` / `docker run` alternative below
> (that only needs `docker.io`).

### 2. Unzip and start

```bash
unzip zelo-cinematic.zip
cd zelo-cinematic
docker compose up --build
```

Then open **http://localhost:8080**

(If you skipped the `usermod` step, prefix docker commands with `sudo`.)

### 3. Stop

Press `Ctrl+C`, then:

```bash
docker compose down
```

## Alternative: plain Docker (no Compose)

```bash
cd zelo-cinematic
docker build -t zelo-cinematic .
docker run --rm -p 8080:80 --name zelo-web zelo-cinematic
# open http://localhost:8080 ; stop with Ctrl+C
```

## Run without Docker (Node 20+)

```bash
cd frontend
npm install
npm run dev        # dev server
npm run build      # production build + prerender 32 routes into frontend/dist
npm run preview    # preview the production build
npm run lint
npm run seo:check  # validates prerendered routes (run after build)
```

## Structure

- `Dockerfile` — multi-stage: `node:20-alpine` builds `frontend/`, `nginx:alpine` serves it
- `docker-compose.yml` — service `zelo-web`, host port **8080** → container 80
- `nginx.conf` — SPA fallback, prerendered-route serving, `/api/og` → `/og-image.png`
- `frontend/` — React + Vite app (routes: Home, Services + details, Work + details,
  Demo, About, Insights + articles, Contact, Indore, Privacy, Terms, 404)
- `docs/` — redesign plan + SEO notes carried over from the source project

## Notes

- Frontend-only: no backend, no environment variables. The contact form opens
  the visitor's email app prefilled to **partners@zeloai.com**; the Live Demo is
  a clearly-labelled front-end simulation.
- Theme: light (cream `#FAF9F6`, ink, orange `#FF4D00`, blue `#2F5BFF`) is the
  default for every visitor; dark (void black + glow) only after toggling.
- Motion respects `prefers-reduced-motion`; particles pause offscreen and
  heavy effects are reduced on mobile.
