# the vibe check ✦

A one-page, Gen Z–styled contact form built with Next.js 16 and React 19. Submissions are validated in a Server Action and forwarded to an [n8n](https://n8n.io) webhook.

## Getting started

```bash
npm install
cp .env.example .env.local   # then fill in your n8n webhook URL
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Configuration

Set these in `.env.local`. They are server-only, so they never reach the browser.

| Variable | Required | Description |
| --- | --- | --- |
| `N8N_WEBHOOK_URL` | yes | URL of your n8n Webhook node (HTTP method: POST). Use the `/webhook-test/...` URL while testing in the n8n editor. |
| `N8N_WEBHOOK_AUTH_HEADER` | no | Header name, if the Webhook node uses Header Auth. |
| `N8N_WEBHOOK_AUTH_VALUE` | no | Header value. It is sent only when both auth variables are set. |

If `N8N_WEBHOOK_URL` is missing, valid submissions show an error in the form and the server logs the reason.

### Webhook payload

Each valid submission is sent as JSON:

```json
{
  "name": "alex",
  "email": "alex@example.com",
  "vibe": "chill",
  "message": "hello there",
  "submittedAt": "2026-12-18T12:00:00.000Z",
  "source": "next-form"
}
```

`vibe` is one of `chill`, `chaotic`, `main character` or `npc`.

## Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the dev server |
| `npm run build` | Production build |
| `npm start` | Serve the production build |
| `npm run lint` | Run ESLint |

## Project structure

```
src/app/
  page.tsx       page layout and decorative stickers (Server Component)
  vibe-form.tsx  the form UI (Client Component, useActionState)
  actions.ts     submitVibe Server Action: validation and the n8n webhook call
  globals.css    Tailwind v4 theme, animations and the dotted background
```

## Tech

- Next.js 16 (App Router, Server Actions, Turbopack)
- React 19
- Tailwind CSS v4, loaded through `@tailwindcss/turbopack`
- Bricolage Grotesque font from `next/font/google`
