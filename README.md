# Indian Digital Frauds Automation

Researches India-focused digital fraud news via RSS, generates concise posts and images, and publishes via Buffer.

## Quick start

```bash
npm install
npm run dev
```

Open http://localhost:3000 and click "Run automation now". Without Buffer/OpenAI keys, it will safely produce a preview and skip publishing.

## Environment

Copy `.env.example` to `.env.local` and fill as needed:

- OPENAI_API_KEY: optional for higher-quality post generation
- BUFFER_ACCESS_TOKEN: required to publish to Buffer
- BUFFER_PROFILE_ID: Buffer profile ID to post to
- RUN_SECRET: optional header protection for `/api/run` (send `x-run-secret`)
- NEXT_PUBLIC_BASE_URL: public URL for image links (e.g. your Vercel URL)

## Endpoints

- `GET /api/research` – Fetch filtered RSS items
- `POST /api/generate-post` – Body: Research item; returns post text
- `GET /api/og-image?title=...&source=...` – Dynamic image
- `POST /api/publish-buffer` – Publish to Buffer
- `POST /api/run` – Orchestrate end-to-end

## Deploy

The app is Vercel-ready. Deploy with:

```bash
vercel deploy --prod --yes --token $VERCEL_TOKEN --name agentic-dff16c83
```

Set environment variables on Vercel for publishing.
