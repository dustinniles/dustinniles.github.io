# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

Personal hub for Dustin Niles at https://dustinniles.com: one static page (intro, work, interests, photographs, contact) built with Next.js (App Router, static export), TypeScript and Tailwind CSS 4, hosted on GitHub Pages.

## Commands

```bash
npm run dev      # Development server at http://localhost:3000
npm run build    # Static site in out/, then scripts/add-csp.mjs runs as postbuild
npm run lint     # ESLint
```

## Architecture

```
app/
  content.ts        # All editable content: intro, work, interests, photos, links, form address
  page.tsx          # The whole page
  layout.tsx        # Metadata, skip link
  globals.css       # Colors (light and dark) and fonts
  not-found.tsx     # 404 page
scripts/add-csp.mjs # Adds a hash-based Content Security Policy to the exported HTML
public/images/      # Headshot and photos/
originals/          # Full-size source files that shouldn't be published
```

- **Missing content:** `null` values in `content.ts` render as dashed "Add ..." slots. Never fill them with invented text, images or facts.
- **CSP:** the policy allows no inline styles, so don't use the `style` prop or `next/image`. Inline scripts are allowed by hash, added after the build.
- **Contact form:** a plain HTML form that posts to Formspree. The owner asked for it, as an exception to the "no forms" rule in `.specify/memory/constitution.md`. Keep the owner's email address out of the site and the repo.

## Design

An all-around personal and professional hub, not a photography portfolio: work comes first and photos are one small section. Quiet and neutral, with lots of space, small type and uncropped photos. IBM Plex Sans, self-hosted. Supports light and dark mode.

`specs/001-website-frontend/`, `WebsiteFlow.md`, `SpecQ&A.md` and the wireframe describe an earlier multi-page design that this one replaced.

## Deployment

Pushing to `main` runs `.github/workflows/deploy.yml`. The repo's Pages source must be set to "GitHub Actions"; if it's set to a branch, GitHub publishes the README instead.
