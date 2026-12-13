# Satyendra Kumar — Portfolio v2 (Next.js)

Stack: Next.js 15 (App Router) · React 19 · TypeScript · motion · Radix Dialog · cmdk · sonner · self-hosted fonts (Fontsource).

## Run
npm install && npm run dev      # http://localhost:3000
npm run build && npm start

## Edit your content
- data/portfolio.ts  -> CONFIG (links, email, repo/live-demo URLs per project, resume path) and DATA (all text)
- lib/brief.ts       -> UPDATED date shown in the 1-Page Brief
- public/            -> og-preview.png, llms.txt, Satyendra_Kumar_Resume_v2.pdf (add your PDF here)

## Deploy
Push to GitHub -> import in Vercel (framework auto-detected). vercel.json adds security + cache headers.
