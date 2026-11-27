# Vince Largavista — Personal Portfolio

A modern, responsive personal portfolio website for **Vince Largavista**, a 2nd Year
Bachelor of Science in Information Technology student at **Kabankalan Catholic College Inc.**

## Features

- Swiss-inspired design: deep indigo, ice blue, warm amber, off-white, and dark graphite palette
- Bold typography with asymmetrical grid layouts and strong visual hierarchy
- Responsive layout with a mobile navigation menu (hamburger)
- Smooth scrolling, scrollspy navigation, reveal-on-scroll animations (respects `prefers-reduced-motion`)
- Sections: Home (hero), About, Skills, Projects, Education, Location Map, Contact, Footer
- Embedded Google Maps search result for the college address
- Demo contact form that opens the visitor's email client (`mailto:`)
- Plain HTML5, CSS3, and vanilla JavaScript — no frameworks, no Bootstrap

## Project structure

```
largavista-project-1/
├── index.html          # Single-page markup for all sections
├── css/
│   └── styles.css      # Design system and responsive styles
├── js/
│   └── script.js       # Navigation, scrollspy, animations, form handling
├── assets/
│   └── favicon.svg     # Site icon
└── README.md
```

## Setup

No build step or dependencies are required. Any static file server works.

### Option 1 — XAMPP (Apache)

1. Copy or clone this folder into `C:\xampp\htdocs\`.
2. Start Apache from the XAMPP Control Panel.
3. Open <http://localhost/Largavista-project-1/> in your browser.

### Option 2 — PHP built-in server

```bash
php -S localhost:8000
```

Then open <http://localhost:8000/>.

### Option 3 — VS Code Live Server

Right-click `index.html` → *Open with Live Server*.

## Deploying to GitHub Pages

1. Create a repository named `largavista-project-1` on GitHub.
2. Push this project:
   ```bash
   git remote add origin https://github.com/<your-username>/largavista-project-1.git
   git branch -M main
   git push -u origin main
   ```
3. In the repository, go to **Settings → Pages**.
4. Under **Build and deployment → Source**, choose **Deploy from a branch**.
5. Select branch `main`, folder `/ (root)`, and click **Save**.
6. After a minute, the site is live at `https://<your-username>.github.io/largavista-project-1/`.

## Placeholders to update

These are intentionally placeholders and should be replaced with real details:

- Profile photo: currently `assets/8.jpg` (referenced in `index.html`).
- Email: `vince.largavista@example.com` (in `index.html` and `js/script.js`)
- GitHub profile: `https://github.com/largavista` (in `index.html`)
