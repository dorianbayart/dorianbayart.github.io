# Dorian Bayart

Personal website and portfolio built with Eleventy.

**Live site:** [dorianbayart.github.io](https://dorianbayart.github.io)

## Content

Everything the site says lives in one file: [`_data/profile.json`](_data/profile.json). The three pages are only layouts:

| Page | Template |
|---|---|
| `/` interactive terminal | `content/index.njk`, `public/js/terminal.js` |
| `/cv/` printable resume | `content/cv.njk` |
| `/man/` manual page | `content/man.njk` |

Built with [Eleventy](https://www.11ty.dev/), Nunjucks and [Sass](https://sass-lang.com/). Fonts are self-hosted.

## Development

```bash
# Install dependencies
npm install

# Start development server with live reload
npm start

# Build for production
npm run build
```

## Deployment

The site automatically deploys to GitHub Pages via GitHub Actions when pushing to the `master` branch.
