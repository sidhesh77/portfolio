# Sidhesh Kumar — portfolio

Single-page Next.js App Router portfolio built with TypeScript and CSS. Fonts, artwork and the original résumé are served locally. No external API or environment variables are required.

## Local development

Use Node.js 24 and npm.

```sh
npm ci
npm run dev
```

The default address is [localhost:3000](http://localhost:3000). To use the review address, run `npm run dev -- --hostname 127.0.0.1 --port 3100`.

## Checks

```sh
npm run lint
npm run typecheck
npm run build
```

For a production preview, start the built app with `npm start`.

## Content

- Edit project summaries, repositories, demos and contact links in `app/profile.ts`.
- Edit the introduction, experience and skills in `app/page.tsx`.
- Replace `public/Sidhesh_Kumar_Resume.pdf` to update both résumé links. This file is publicly accessible on deployment.
- Project illustrations live in `app/art.tsx`. The interactive computer uses `app/computer.tsx` and `public/computer.webp`.

## Vercel

Import the repository with the Next.js preset and the repository root as the project directory. Use the default npm install and build settings.
