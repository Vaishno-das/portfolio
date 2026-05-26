# Portfolio

This is a lightweight static portfolio you can customize and publish to GitHub Pages.

Quick start

1. Replace the placeholder text and links in `index.html` and `css/style.css`.
2. Open `index.html` locally to preview.

Run locally

Open `index.html` in your browser or run a local static server, for example:

```bash
# Python 3
python -m http.server 8000
# then open http://localhost:8000
```

Generate `resume.pdf` locally

If you want a downloadable PDF (`resume.pdf`) in the site root, you can generate it locally using the included Node script. Node.js must be installed.

```bash
npm ci
npm run export-pdf
# the generated file will be at ./public/resume.pdf — move or copy it to ./resume.pdf
cp public/resume.pdf ./resume.pdf
```

Publish to GitHub Pages

1. Create a new GitHub repository (or use an existing one).
2. From your project folder run:

```bash
git init
git add .
git commit -m "Initial portfolio"
git branch -M main
git remote add origin https://github.com/<your-username>/<your-repo>.git
git push -u origin main
```

3. In GitHub, go to the repository Settings → Pages and set the source branch to `main` (root). Save — your site will be published at `https://<your-username>.github.io/<your-repo>/`.

Optional: If you prefer deploying from the `gh-pages` branch, use the `gh-pages` npm package or GitHub Actions.

Customization

- Update `index.html` content, links and images.
- Update `css/style.css` for colors/typography.
- Replace `images/avatar.svg` with your photo or brand mark.
