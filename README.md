# Aaditya Nanduri — Game Design Portfolio

A modern, responsive portfolio built with **React + Vite** and Framer Motion.

## Run it locally

```bash
npm install      # first time only
npm run dev      # start the dev server (prints a localhost URL)
```

Open the URL it prints (usually http://localhost:5173).

## Add your media

Drop your files into `public/assets/...` using the filenames listed in
[`public/assets/README.md`](public/assets/README.md). Missing files show a
labelled placeholder, so the site always works.

## Edit your text

Everything — your intro, project titles and the placeholder paragraphs you'll
replace with your real notes — lives in one file: **`src/content.js`**.

## Build & deploy

### Netlify

This project is already configured for Netlify with [`netlify.toml`](netlify.toml).

If you deploy with a Git repo connected to Netlify, use:

```bash
Build command: npm run build
Publish directory: dist
```

You can also do a manual deploy:

```bash
npm run build    # outputs a static site into /dist
```

Then drag the `dist` folder to **Netlify Drop** at `app.netlify.com/drop`.

### Other options

- **Vercel** — `npm i -g vercel && vercel`
- **GitHub Pages** — push and serve the `dist` folder

## Project structure

```
src/
  content.js          <- ALL your text & media paths (edit here)
  App.jsx             <- page layout
  components/
    Navbar, Hero, Project, Media, Lightbox, Contact
public/assets/        <- drop your images & videos here
```
