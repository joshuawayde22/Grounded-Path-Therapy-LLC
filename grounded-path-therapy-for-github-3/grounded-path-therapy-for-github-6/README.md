# Grounded Path Therapy, PLLC

Marketing site for **Grounded Path Therapy, PLLC** — Joshua Koch, LMFTA, Certified Life Coach.

Understanding your patterns. Strengthening your relationships. Finding your own direction.

## Stack

- Next.js (App Router) + TypeScript
- Tailwind CSS + shadcn/ui
- Postgres for blog signups + light page views (PGlite locally)

## Run locally

```bash
npm install
npm run dev
```

Open [http://127.0.0.1:43123](http://127.0.0.1:43123).

## Go live checklist

### A. Shareable Cursor URL (already published)

Live app: [https://grounded-path-therapy.apps.grok.bot](https://grounded-path-therapy.apps.grok.bot)

1. Open the app’s **Publish Settings** in Cursor.
2. Set **Who can access** → **Public** (so clients don’t need a Cursor login).
3. On Teams plans, an admin may need to allow public apps first.

This URL works immediately for sharing. Cursor Apps do **not** currently support pointing a custom domain at `apps.grok.bot`.

### B. Your GoDaddy domain (`groundedpaththerapy.org`)

To serve the practice on your own domain, host the same site on **Vercel** (or Netlify / Cloudflare Pages), then update GoDaddy DNS.

**1. Deploy to Vercel**

```bash
npm i -g vercel
vercel login
vercel
vercel --prod
```

Or import the GitHub/Origin repo in the [Vercel dashboard](https://vercel.com/new).

**2. Add the domain in Vercel**

Project → Settings → Domains → add:

- `groundedpaththerapy.org`
- `www.groundedpaththerapy.org`

Vercel will show the exact DNS records to use.

**3. Update GoDaddy DNS** (keep Squarespace until the new site looks right)

Typical records (confirm in Vercel):

| Type  | Name | Value |
|-------|------|--------|
| A     | `@`  | `76.76.21.21` (Vercel apex) |
| CNAME | `www`| `cname.vercel-dns.com` |

Remove or replace Squarespace A/CNAME/forwarding records that currently send traffic there.

**4. Wait for DNS** (often minutes, sometimes up to 24–48 hours), then verify:

- https://groundedpaththerapy.org
- https://www.groundedpaththerapy.org

**5. After cutover**

- Turn off Squarespace when you’re happy with the new site.
- Keep the GoDaddy domain registration active (only DNS changes).

### Optional: Postgres on Vercel

Blog email signup + page views need a database in production. Options:

- Use Vercel Postgres / Neon and set `DATABASE_URL`
- Or keep using the Cursor-hosted app for those features and treat Vercel as the public marketing host

## Pages

| Path | Purpose |
|------|---------|
| `/` | Home |
| `/approach` | Therapeutic philosophy |
| `/about` | Josh’s story |
| `/services` | Individuals, couples, families |
| `/blog` | Writing |
| `/resources` | Workbook |
| `/contact` | Consultation form |

### Contact form email (replaces Squarespace forms)

The consultation form posts to `/api/contact`. Add **one** of these in the Vercel project → **Settings → Environment Variables** (Production):

**Option A — Formspree (simplest)**  
1. Create a form at [formspree.io](https://formspree.io)  
2. Set `FORMSPREE_FORM_ID` to the form id (the `xyzabc` in `https://formspree.io/f/xyzabc`)

**Option B — Resend**  
1. Create an API key at [resend.com](https://resend.com)  
2. Set `RESEND_API_KEY`  
3. Optional: `CONTACT_TO_EMAIL` (defaults to JoshuaKoch@groundedpaththerapy.org)  
4. Optional: `CONTACT_FROM_EMAIL` after you verify your domain in Resend

Redeploy after saving env vars.

## Notes

- Contact form emails Josh when Formspree or Resend is configured; otherwise it asks visitors to email directly.
- Signup and page-view APIs are rate-limited.
