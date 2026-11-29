# ZAIMAH Technologies — zaimahtech.ae

Marketing site for ZAIMAH Technologies. Next.js 16 (App Router) · TypeScript · hand-rolled CSS design system · optional Claude-powered chat assistant.
Served at `zaimahtech.ae`, port 3001, Docker on Hetzner behind system nginx.

---

## Where things live

| Path | Purpose |
| --- | --- |
| `src/lib/site.ts` | **Every fact about the company** (name, address, hours, products, services, stats, testimonials, FAQ). Edit here; metadata, JSON-LD, the chatbot prompt and legal pages all derive from it. |
| `src/lib/blog.ts` | Blog posts (HTML authored in-repo). Dates are ISO `YYYY-MM-DD`. |
| `src/app/globals.css` | The design system: colour tokens declared once with `light-dark()`, a 4-size body type scale plus 3 fluid heading steps, 8px spacing scale, 44px tap targets, and all component styles. No Tailwind, no inline styles in components. |
| `src/components/ui/Constellation.tsx` | Static SVG node-constellation (brand motif). Hero backdrop on phones and reduced-motion; faint backdrop on sections. |
| `src/components/ui/HeroBackdrop.tsx` | Loads the animated canvas only on desktop with motion allowed, after the page is idle. |
| `src/components/sections/*` | Homepage sections, all server components. |
| `src/components/ui/*` | Client components: hero canvas, contact form, chat widget, scroll-reveal. |
| `src/app/api/contact` | Contact form endpoint: validation, honeypot, rate limit, Resend email + JSONL fallback. |
| `src/app/api/chat` | Chat endpoint (Anthropic SDK). Only mounted when `ANTHROPIC_API_KEY` is set. |
| `src/app/opengraph-image.tsx` | Generated social share image (no PNG to maintain). |

Dark mode: `[data-theme="dark"]` on `<html>` when the visitor chooses; otherwise the OS preference applies via `prefers-color-scheme`.

---

## Local development

```bash
cp .env.local.example .env.local   # fill in what you have; everything is optional locally
npm install
PORT=3001 npm run dev               # http://localhost:3001
npm run lint && npx tsc --noEmit    # must be clean before pushing
npm run build && npm start          # production smoke test
```

Contact-form submissions in development are appended to `data/leads.jsonl` (git-ignored).

---

## Environment variables

| Variable | Required | Notes |
| --- | --- | --- |
| `NEXT_PUBLIC_SITE_URL` | build-time | Canonical URL. Baked in at build; the Dockerfile sets the production default. |
| `ANTHROPIC_API_KEY` | optional | Enables the chat widget. Without it the widget is not rendered. |
| `SMTP_USER`, `SMTP_PASS` | recommended | Sends each enquiry through your Zoho mailbox. Use a Zoho app password, not your login password. |
| `SMTP_HOST`, `SMTP_PORT` | optional | Default `smtp.zoho.com` and `587` (STARTTLS). Hetzner blocks outbound 465, so keep 587. |
| `RESEND_API_KEY` | optional | HTTPS delivery via [Resend](https://resend.com). Tried when SMTP is unset or fails. Required on Hetzner until its outbound-mail block is lifted. |
| `RESEND_FROM` | optional | Sender for Resend. `onboarding@resend.dev` works without domain verification but only to your Resend account email. |
| `CONTACT_TO` | optional | Recipient for enquiries. Defaults to the email in `site.ts`. |
| `CONTACT_FROM` | optional | Sender shown on enquiry emails. For Zoho this must be the SMTP_USER address or one of its aliases. |
| `LEADS_FILE` | optional | JSONL fallback path. Defaults to `data/leads.jsonl` (the `leads` named volume in production). |

If neither email nor the file write succeeds, the form tells the visitor to email directly instead of faking success.

---

## Deployment (Docker Compose on the server)

```bash
ssh root@62.238.22.128
cd /home/zaimah-landing
git pull origin main
nano .env.local                     # see table above
docker compose up -d --build
docker compose logs -f web          # watch the first boot
```

`docker-compose.yml` stores leads in a named Docker volume (`leads`) and loads `.env.local`. The container runs as a non-root user and exposes port 3001 only to the host.

### Reading stored leads

```bash
docker compose exec web cat /app/data/leads.jsonl | jq .
# or copy them out:
docker compose cp web:/app/data/leads.jsonl ./leads-backup.jsonl
```

If the primary file is ever unwritable, the API falls back to `/tmp/zaimah-leads.jsonl` inside the container and prints the full lead to the logs (`docker compose logs web | grep "LEAD STORED"`), so a submission is never lost silently.

---

## Nginx (system nginx on the server)

`/etc/nginx/sites-available/zaimahtech.ae`:

```nginx
server {
    listen 80;
    server_name zaimahtech.ae www.zaimahtech.ae;
    return 301 https://$host$request_uri;
}

server {
    listen 443 ssl http2;
    server_name zaimahtech.ae www.zaimahtech.ae;

    ssl_certificate     /etc/letsencrypt/live/zaimahtech.ae/fullchain.pem;
    ssl_certificate_key /etc/letsencrypt/live/zaimahtech.ae/privkey.pem;

    location / {
        proxy_pass         http://localhost:3001;
        proxy_http_version 1.1;
        proxy_set_header   Host $host;
        proxy_set_header   X-Real-IP $remote_addr;
        proxy_set_header   X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header   X-Forwarded-Proto $scheme;
    }
}
```

`X-Forwarded-For` is what the rate limiter keys on, so keep that header.

---

## Content checklist before publishing changes

- Every stat in `STATS`, every badge in `TRUST_BADGES` and every testimonial in `TESTIMONIALS` is a public claim. Keep only what you can evidence; testimonials need the client's permission.
- Product names and status (`Live`, `Early access`) live in `PRODUCTS`. Keep them in sync with the product sites.
- If the legal entity, licence or working hours change, update `COMPANY` once and rebuild.
