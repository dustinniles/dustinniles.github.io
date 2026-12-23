# dustinniles.com

Personal site: one static page built with Next.js and hosted on GitHub Pages.

## Editing the site

All the words, links and photos are listed in [`app/content.ts`](app/content.ts). Anything set to `null` shows on the page as a dashed "Add ..." slot.

**Photos:** export as sRGB JPEG, 2400 px on the long edge, with location metadata removed. Put them in `public/images/photos/`, then add the file name, pixel size and alt text to `photos` in `app/content.ts`.

**Contact form:** create a form at [formspree.io](https://formspree.io), restrict it to `dustinniles.com` in its settings, and paste its address into `formEndpoint`. Your email address stays in Formspree and never appears here.

## Running it

```bash
npm install
npm run dev     # http://localhost:3000
npm run lint
npm run build   # writes the finished site to out/
```

## Publishing

Pushing to `main` builds and publishes the site through `.github/workflows/deploy.yml`. This needs **Settings → Pages → Source** set to **GitHub Actions**. If it's set to a branch, GitHub publishes this README instead.
