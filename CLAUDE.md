# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

@AGENTS.md

## Important: this Next.js version differs from training data

Next.js 16.5 / React 19.3. Read the relevant guide in `node_modules/next/dist/docs/` before writing Next.js code, and heed deprecation notices (see AGENTS.md, which `next dev` regenerates). `next.config.ts` enables `cacheComponents` and `partialPrefetching`; layouts use the global `LayoutProps<"/">` type helper rather than hand-written props.

## Commands

- `npm run dev`: dev server at http://localhost:3000
- `npm run build` / `npm start`: production build and serve
- `npm run lint`: ESLint (flat config in `eslint.config.mjs`, core-web-vitals + typescript)
- Type check: `npx tsc --noEmit`

There is no test framework set up.

## Architecture

A single-page "vibe check" contact form that forwards submissions to an n8n webhook.

- `src/app/page.tsx`: Server Component with the page shell and decorative stickers; renders `<VibeForm />`.
- `src/app/vibe-form.tsx`: Client Component. Uses `useActionState(submitVibe, initialState)`. Inputs are **uncontrolled** (`defaultValue`/`defaultChecked`), repopulated from `state.values` after a failed submit. "Run it back" after success works by storing the success state object in `dismissed` and comparing by reference, not by resetting action state.
- `src/app/actions.ts`: `"use server"` action `submitVibe`. It validates on the server (the form uses `noValidate`, so this is the only validation), returns a `FormState` with per-field `errors`, and then POSTs JSON (`...values, submittedAt, source: "next-form"`) to n8n with a 10s timeout.
- The vibe options are defined twice: `VIBES` in `actions.ts` is the allow-list, and `VIBES` in `vibe-form.tsx` has the labels and emoji. Keep them in sync.
- All user-facing copy (errors, success messages) is deliberately written in Gen Z slang. Keep that tone.

## Environment

Copy `.env.example` to `.env.local`. These variables are server-only. Don't add a `NEXT_PUBLIC_` prefix.
- `N8N_WEBHOOK_URL` (required): the n8n Webhook node URL (POST). Use `/webhook-test/...` while testing in the n8n editor. If it is unset, every valid submission fails with a generic error and the server logs the reason.
- `N8N_WEBHOOK_AUTH_HEADER` / `N8N_WEBHOOK_AUTH_VALUE` (optional): sent only when both are set, for n8n "Header Auth".

## Styling

Tailwind CSS v4 runs through the `@tailwindcss/turbopack` loader configured in `next.config.ts`. There is no PostCSS config. Theme tokens, custom animations (`animate-float`, `animate-pop`) and the `bg-dots` utility live in `src/app/globals.css` (`@theme inline`, `@utility`). The visual style is neo-brutalist: 3px black borders, hard offset `shadow-[Npx_Npx_0_0_#000]` shadows and hex color arbitrary values. The Bricolage Grotesque font comes from `next/font`.
