# Securityrapport – pentest 19-12-2026 03:38 (Europe/Brussels)
**Type run:** volledig (nachtelijke run)
**Repository:** `yannickgijbelsdev/Koodh_Media_Group_Release` (publiek) – gescand op commit `433fddc6a54930a049bf3acc9e7179c91e30f3c0`
**Branch met fixes:** `security/pentest-2026-12-19-0338`

## Samenvatting
| Ernst | Aantal | Opgelost in deze branch |
|---|---|---|
| Kritiek | 0 | 0 |
| Hoog | 0 | 0 |
| Middel | 0 | 0 |
| Laag | 5 | 3 |
| Info | 2 | 0 |

Geen gelekte secrets: gitleaks (volledige historie, alle branches) vond niets, en een eigen zoektocht naar wachtwoorden, MongoDB-URL's met inloggegevens, JWT-secrets, standaard admin-accounts, private keys en ooit gecommitte `.env`-bestanden ook niet. De backend op `main` heeft geen login, geen admin-endpoints en geen uploads.

Let op: `main` bevat nog de oude React/FastAPI-site. De branches `nextjs-rebrand` en `nextjs-redesign` bevatten de nieuwe Next.js-site (zie bevinding 7).

## Bevindingen

### 1. [Laag] Artikel-id werd ongecodeerd doorgegeven aan de Clara-API – OPGELOST
- **Bestand:** `backend/server.py` regel 92–98 (`news_article`), cache op regel 75
- **Wat is het risico?** `/api/news/articles/{article_id}` plakte het id rechtstreeks in de URL naar `clr.koodh.com`. Met een gecodeerd `?`, `#` of `..` (bv. `%3F`, `%2E%2E`) kon een bezoeker een andere URL of andere parameters op de Clara-API laten opvragen door de server. Elke variant die een geldig antwoord geeft, komt ook in de geheugencache `_news_cache`, die geen limiet heeft.
- **Hoe zou een aanvaller dit gebruiken (concept):** via de site andere openbare Clara-nieuwsendpoints laten opvragen, of met duizenden querystring-varianten het geheugen van het backendproces laten groeien.
- **Fix:** het id wordt nu gecodeerd met `quote(article_id, safe='')` en een id dat alleen uit punten bestaat geeft 404. Lokaal getest: `/api/news/articles/%2E%2E` → 404 zonder uitgaand verzoek.
- **Aanbeveling:** zet een maximumgrootte op `_news_cache` (bv. de oudste items weggooien boven 500).

### 2. [Laag] Open template-endpoint `/api/status` schrijft zonder login naar MongoDB – AANBEVELING
- **Bestand:** `backend/server.py` regel 45–67
- **Wat is het risico?** `POST /api/status` slaat zonder login of limiet een document op in MongoDB, en `GET /api/status` geeft tot 1000 documenten terug. Het is een overblijfsel van het Emergent-template; de frontend gebruikt het niet.
- **Hoe zou een aanvaller dit gebruiken (concept):** massaal POST-verzoeken sturen om de database te vullen of de lijst met willekeurige tekst te misbruiken.
- **Fix (aanbevolen):** beide endpoints (en de MongoDB-koppeling, als die verder niet nodig is) verwijderen. Niet automatisch gedaan omdat het een functionele wijziging aan de API is.

### 3. [Laag] CORS stond credentials toe met standaard origin `*` – OPGELOST
- **Bestand:** `backend/server.py` regel 103–110
- **Wat is het risico?** Zonder `CORS_ORIGINS` valt de backend terug op `*` met `allow_credentials=True`, waarbij Starlette de origin van elke site weerkaatst. Er is geen login, dus de impact is nu klein.
- **Hoe zou een aanvaller dit gebruiken (concept):** als er later een endpoint met cookies bijkomt, kan een kwaadaardige site die antwoorden uitlezen.
- **Fix:** `allow_credentials=False` (de frontend stuurt geen credentials).

### 4. [Laag] Kwetsbare frontend-bibliotheken (react-router, follow-redirects) – OPGELOST
- **Bestand:** `frontend/package.json` regel 53, 99, 105
- **Wat is het risico?** react-router 7.18.4: DoS via route-matching en prototype pollution (opgelost in 7.18.5). follow-redirects 1.16.0: headers met inloggegevens kunnen bij een cross-origin redirect blijven staan (opgelost in 1.16.2).
- **Hoe zou een aanvaller dit gebruiken (concept):** een gemanipuleerde URL laat de router veel rekenwerk doen in de browser van de bezoeker.
- **Fix:** patch-updates naar 7.18.7 en 1.16.3. De build slaagt.

### 5. [Laag] Verouderde Python-pakketten – AANBEVELING
- **Bestand:** `backend/requirements.txt` (`fastapi==0.110.1` → starlette 0.37.2, `pymongo==4.18.2`, `python-jose`, `ecdsa`)
- **Wat is het risico?** pip-audit: 18 adviezen in 4 pakketten. starlette 0.37.2 heeft 14 adviezen (o.a. een `Host`-header die niet gevalideerd wordt en DoS-problemen); pymongo 4.18.2 heeft een fout in de BSON-decoder (opgelost in 4.18.3); python-jose/ecdsa hebben adviezen zonder fix en worden niet gebruikt. `emergentintegrations` staat niet op PyPI en kon niet gecontroleerd worden.
- **Fix (aanbevolen):** `pymongo` naar 4.18.3, ongebruikte pakketten (python-jose, passlib, boto3, pandas, …) verwijderen en fastapi upgraden naar een versie met starlette ≥ 1.0.1. Dat laatste is een grote sprong en is daarom niet automatisch gedaan.

### 6. [Info] Overige npm-audit-meldingen zitten in build-tooling – AANBEVELING
- **Bestand:** `frontend/package.json` (`react-scripts` 5.0.1, `zod` 3.24.4)
- **Wat is het risico?** Na de fix blijven 56 meldingen over (1 kritiek, 9 hoog), bijna allemaal in `react-scripts`/webpack-devserver. Die draaien alleen tijdens het bouwen of ontwikkelen, niet bij bezoekers. `zod` wordt niet gebruikt.
- **Fix (aanbevolen):** de Next.js-versie (bevinding 7) vervangt deze stack; anders migreren naar Vite.

### 7. [Info] Next.js-branches kort nagekeken – geen problemen gevonden
- **Bestand:** branch `nextjs-rebrand` (commit `b2945a58eed37b04fe5869eb1fc83f0ef542f4aa`): `app/api/contact/route.ts`, `lib/sanitize.ts`, `next.config.ts`, `Dockerfile`, `deploy/nginx.conf`
- **Wat is het risico?** Geen gevonden. Het contactformulier heeft een rate limit per IP (laatste `X-Forwarded-For`-adres, correct achter nginx), een maximale grootte, een honeypot en filtert regeleinden uit de naam (geen header-injectie). CMS-HTML gaat server-side door `sanitize-html` met een strikte allowlist. `next.config.ts` zet CSP, HSTS, `X-Frame-Options`, `Referrer-Policy` en `Permissions-Policy`. De Docker-image draait als niet-root-gebruiker. `npm audit --omit=dev` op die lockfile: 0 meldingen.
- **Fix:** geen. Deze branches vielen buiten de hoofdscope (alleen `main`) en zijn niet aangepast.

## Build- en testresultaten (na de fix)
- `python -m py_compile backend/server.py`: OK. Importcontrole met FastAPI TestClient (zonder database/netwerk): `/api/` → 200, `/api/news/articles/%2E%2E` → 404, CORS-preflight stuurt geen `Access-Control-Allow-Credentials` meer.
- Er zijn geen unit-tests in de repo (`tests/` is leeg).
- Frontend: geïnstalleerd in een kopie (zonder de twee `@emergentbase`-devpakketten, die van een niet-bereikbaar domein komen en alleen in de devserver gebruikt worden), `CI=true craco build`: **Compiled successfully**. Geïnstalleerde versies gecontroleerd: react-router 7.18.7, follow-redirects 1.16.3.
- npm audit (productie-dependencies, tijdelijk lockbestand): 61 → 56 meldingen.
- semgrep (lokale regels): 3 meldingen, allemaal vals alarm.

## Wat nog bij jou ligt
- Geen secrets om te roteren.
- Beslissen welke branch live staat. Als de Next.js-site de productieversie is, kan de oude backend op `main` (inclusief `/api/status` en MongoDB) uit productie.
- Aanbevelingen: `/api/status` verwijderen (bevinding 2), Python-pakketten opschonen (bevinding 5), cache begrenzen (bevinding 1).

---
⚠️ Niet mergen of deployen zonder akkoord van Yannick.
