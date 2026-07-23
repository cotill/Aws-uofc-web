# AWS Student Builder Club

Marketing site for the AWS Student Builder Club — a student community that learns
cloud computing by building real projects, running hackathons and earning AWS
certifications.

Built with **Vite + React + TypeScript**, **Tailwind CSS v4**, and an animated
**Three.js** hero scene (via `@react-three/fiber` and `@react-three/drei`).

## Getting started

```bash
npm install
npm run dev      # start the dev server
npm run build    # type-check + production build
npm run preview  # preview the production build
npm run lint     # run oxlint
```

## Project structure

```
src/
  three/
    HeroScene.tsx     # animated Three.js background (particles + floating nodes)
  components/
    Navbar.tsx        # sticky nav with mobile menu
    Hero.tsx          # landing hero over the Three.js canvas
    About.tsx         # mission pillars + stats
    Tracks.tsx        # learning tracks (cloud / serverless-AI / devops)
    Events.tsx        # upcoming events list
    Team.tsx          # exec team grid
    Join.tsx          # email sign-up call to action
    Footer.tsx
    Reveal.tsx        # scroll-reveal wrapper
    ...
  hooks/
    useReveal.ts      # IntersectionObserver reveal hook
  data.ts             # all editable site content (nav, stats, tracks, events, team)
  index.css           # Tailwind import + theme tokens
```

## Editing content

Most copy — nav links, stats, tracks, events and team members — lives in
`src/data.ts`, so you can update the site without touching component markup.
Brand colors are defined as theme tokens in `src/index.css` (`--color-aws-*`).
