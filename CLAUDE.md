# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

This is a personal portfolio website built with Eleventy (11ty) static site generator, hosted on GitHub Pages. The site uses Nunjucks templates, SCSS for styling, and AlpineJS for client-side interactivity.

## Build Commands

```bash
# Build the static site (outputs to _site/)
npm run build

# Development with live reload (builds, watches, and serves with browser-sync)
npm start

# Development with Eleventy's built-in server
npm run watch
```

Note: The site requires Node.js version specified in `.nvmrc`.

## Architecture

### Static Site Generation Flow

1. **Pre-build phase** (`eleventy.before` hook in [eleventy.config.js](eleventy.config.js)):
   - Cleans the `_site` output directory
   - Compiles `_styles/styles.scss` → `_site/css/styles.css` (compressed)
   - Copies static assets from `public/` to `_site/`

2. **Build phase**:
   - Processes markdown content from `content/` directory (set as input directory)
   - Renders Nunjucks templates from `_includes/`
   - Applies layouts and includes navigation data
   - Outputs HTML to `_site/`

3. **Watch targets**: Changes to `_styles/` and `public/` trigger rebuilds

### Directory Structure

- **`content/`** - Markdown source files with frontmatter (layout, navigation metadata)
- **`_includes/`** - Nunjucks template files:
  - `default.njk` - Base HTML layout (includes nav, footer, Alpine/FontAwesome)
  - `homepage.njk`, `about.njk`, `post.njk`, `gallery.njk`, `tumblr.njk` - Page-specific layouts
  - `nav.njk`, `footer.njk`, `social.njk` - Reusable components
- **`_styles/`** - SCSS modules:
  - `styles.scss` - Main entry point that imports all other modules
  - Individual modules: `variables.scss`, `main.scss`, `nav.scss`, `homepage.scss`, `utils.scss`
- **`public/`** - Static assets (images, etc.) copied directly to output root
- **`_site/`** - Generated output directory (git-ignored)

### Key Dependencies

- **@11ty/eleventy** - Static site generator (ES modules configuration)
- **@11ty/eleventy-navigation** - Plugin for hierarchical navigation (used in frontmatter)
- **sass** - SCSS compilation (programmatic API, not CLI)
- **AlpineJS** (CDN) - Reactive JavaScript framework for UI interactions
- **Font Awesome** (CDN) - Icon library

## Content Creation

To add a new page:

1. Create a markdown file in `content/` with frontmatter:
```yaml
---
layout: default  # or homepage, about, post, gallery
lang: en-US
eleventyNavigation:
  key: unique-key
  title: Display Title
  order: 1  # Navigation order
---
```

2. Create a custom layout in `_includes/` if needed (must extend `default.njk`)

## Styling

The SCSS architecture uses modular files imported into `styles.scss`. To add styles:

1. Edit existing module files in `_styles/` (e.g., `main.scss` for general styles)
2. Or create a new `.scss` file and import it in `styles.scss`
3. The `eleventy.before` hook automatically compiles SCSS before each build

## Deployment

The site deploys to GitHub Pages automatically via GitHub Actions ([.github/workflows/deploy.yml](.github/workflows/deploy.yml)):

1. **Trigger**: Pushes to `master` branch or manual workflow dispatch
2. **Build job**:
   - Checks out code
   - Sets up Node.js (uses LTS version from `.nvmrc`)
   - Installs dependencies with `npm ci`
   - Runs `npm run build` to generate the site
   - Uploads `_site/` directory as deployment artifact
3. **Deploy job**: Deploys the artifact to GitHub Pages environment

**GitHub Pages Configuration**: Repository settings must enable GitHub Actions as the deployment source. The `.nojekyll` file disables Jekyll processing since this is an Eleventy site.

## Special Files

- **`.eleventyignore`** - Files/directories excluded from Eleventy processing
- **`.nojekyll`** - Tells GitHub Pages not to process the site with Jekyll
- **`sitemap.xml`** - Static sitemap file
- **`googlee5d2cf5a8d20cedf.html`** - Google Search Console verification
