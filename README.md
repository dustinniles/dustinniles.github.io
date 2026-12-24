# dustinniles.com

Personal site: one static page built with Next.js and hosted on GitHub Pages.

## Editing the site

The site is a simple landing page: name, headshot and links. The links are in [`app/content.ts`](app/content.ts). A link set to `null` stays off the page until you add its address. To add a new platform, put its logo in [`app/logos.tsx`](app/logos.tsx) first. The headshot is `public/images/headshot.jpg` (square, sRGB, location metadata removed).

A fuller one-page version with work, interests, photos and a contact form is saved in the git history at commit `5e90ee9`.

## Running it

```bash
npm install
npm run dev     # http://localhost:3000
npm run lint
npm run build   # writes the finished site to out/
```

## Publishing

Pushing to `main` builds and publishes the site through `.github/workflows/deploy.yml`. This needs **Settings → Pages → Source** set to **GitHub Actions**. If it's set to a branch, GitHub publishes this README instead.
