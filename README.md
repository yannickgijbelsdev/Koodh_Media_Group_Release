# koodhmediagroup.com

Website of Koodh Media Group (audio branding and event photography), built with Next.js (App Router). Pages are rendered on the server, so search engines get finished HTML with titles, descriptions and structured data.

## Structure

| Path | What |
| --- | --- |
| `/` | Home: audio branding and photography, recent work, how a project goes |
| `/audio-branding`, `/photography` | One page per discipline |
| `/work`, `/nieuws/[slug]` | Projects from the Clara API, refreshed every 60 seconds (ISR) |
| `/sitemap.xml`, `/robots.txt`, `/llms.txt` | Generated sitemap including every project |

Texts live in `lib/site.ts`. Projects come from Clara (`lib/clara.ts`, site `koodh-media-group`, category `homepagina`); article HTML is sanitised on the server (`lib/sanitize.ts`) and audio fragments get the branded player (`components/AudioPlayers.tsx`). Old `/work/<id>` links redirect to `/nieuws/<slug>`.

Clara is fetched server-side, so the missing CORS header for koodhmediagroup.com on the Clara API no longer matters.

## Run locally

```bash
npm install
npm run dev        # http://localhost:3000
```

## Production

```bash
docker build -t kmg-web .
docker run -d --name kmg-web --restart unless-stopped -p 127.0.0.1:3001:3000 kmg-web
```

Put nginx in front (see `deploy/nginx.conf`). Security headers are set in `next.config.ts`. Optional environment variables: `CLARA_API_BASE`, `CLARA_SITE`, `CLARA_CATEGORY`.
