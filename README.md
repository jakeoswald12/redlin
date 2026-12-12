# redlīn website

Marketing site for **redlīn** (pronounced "redline"), AI QA/QC for architecture teams. Live domain: redlin.io.

Next.js (App Router), static, deploys on Vercel with no extra config.

```bash
npm install
npm run dev     # http://localhost:3100
npm run build
```

## Brand
- Wordmark uses the hard ī (U+012B, uppercase Ī U+012A).

## Open items in this draft
- Life Time pilot volume stats (sheets checked, findings caught) are placeholders marked with `*`. The $1.2M/yr figure is real.
- Demo form posts to `NEXT_PUBLIC_DEMO_ENDPOINT` (e.g. a Formspree URL). Until that env var is set in Vercel, submitting shows a "requests open soon" note.
- Team photos: initials avatars for now.
