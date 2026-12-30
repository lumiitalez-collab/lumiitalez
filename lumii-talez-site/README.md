# LUMII TALEZ website

Plain HTML, CSS and JavaScript. No build step, no installs.

## Folder
- `index.html`  page markup (inside the `page-template` script tag) and meta tags
- `css/style.css`  all styles and animations
- `js/app.js`  page logic: request form, lightbox, price estimator. The WhatsApp number is `const WA` near the top of `renderVals()`
- `js/runtime.js`  small helper that renders the page (leave as is)
- `assets/images`, `assets/video`  logo, model photos, project posters, sample reel

## Run it locally
Open this folder in Antigravity and ask the agent to start a local server, or run:
    python3 -m http.server 8000
then open http://localhost:8000 (opening index.html by double-click also works).

## Things to fill in
1. Showreel: replace the `[YOUR SHOWREEL VIDEO]` text and the "Video Shooting - Coming soon" tile in index.html.
2. Confirm the email (lumiitalez@gmail.com) and WhatsApp (+91 63809 09423).
3. After going live, change `og:image` in index.html to the full URL, e.g. https://yourdomain.com/assets/images/logo.png

## Launch (free)
- Netlify Drop: go to app.netlify.com/drop and drag this whole folder in. You get a link in seconds.
- Cloudflare Pages / Vercel: create a project, upload or connect a Git repo, no build command, output folder is the root.
- GitHub Pages: push the folder to a repo, Settings > Pages > Deploy from branch (main, root).
Then connect a custom domain in the host's Domains settings and add the DNS records it shows. HTTPS is automatic.

Note: the request form builds a message to copy or send on WhatsApp. It does not email you automatically.
