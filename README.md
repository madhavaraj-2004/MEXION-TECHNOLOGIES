# MEXION TECHNOLOGIES website

Repository: `MEXION-TECHNOLOGIES`

Static multipage business website for MEXION TECHNOLOGIES. The site uses semantic HTML, CSS, Bootstrap 5.3 from a CDN, Bootstrap Icons, Google Fonts, and vanilla JavaScript. No build step or backend is required.

## Features

- Responsive homepage, About, Services, AMC, Contact, and Privacy Policy pages.
- Shared relative asset paths that work from the repository root and `pages/`.
- Consolidated shared styling in `assets/css/site.css` and shared behavior in `assets/js/site.js`.
- Contact form with required-field and email validation, honeypot spam protection, loading state, duplicate-submit prevention, and explicit success/error feedback.
- FormSubmit delivery to `webdevmern6@gmail.com`.
- Accessible navigation, skip links, labels, focus states, and reduced-motion support.

## Local development

Open the folder in VS Code with Live Server, or run:

```powershell
python -m http.server 8000
```

Then visit `http://localhost:8000/`. An internet connection is required for the Bootstrap, Bootstrap Icons, and Google Fonts CDNs.

## Contact form setup

The form posts to the official FormSubmit AJAX endpoint:
`https://formsubmit.co/ajax/webdevmern6@gmail.com`.

The first submission triggers FormSubmit's one-time verification email. Open that email in the recipient inbox and confirm the activation link. Delivery cannot be fully verified from a static code audit; submit a real test enquiry on the production domain after verification and confirm that it arrives at `webdevmern6@gmail.com`. The visitor email is sent as `Reply-To`, and the form includes FormSubmit CAPTCHA support plus a honeypot field.

## Netlify deployment

Use the repository root as the publish directory:

- Build command: leave empty
- Publish directory: `.`
- Base directory: leave empty
- Functions directory: leave empty

`netlify.toml` provides the publish directory and security headers. Do not add a catch-all SPA redirect because this is a multipage HTML site. Pages should be refreshed at their direct `.html` paths.

## Project structure

```text
.
├── index.html
├── pages/
│   ├── about.html
│   ├── amc.html
│   ├── contact.html
│   ├── privacy-policy.html
│   └── services.html
├── assets/
│   ├── css/
│   │   └── site.css
│   ├── images/
│   │   ├── about-illustration.svg
│   │   ├── favicon.svg
│   │   ├── hero-abstract.svg
│   │   └── logo.svg
│   └── js/
│       ├── contact.js
│       └── site.js
├── .gitignore
├── netlify.toml
└── README.md
```

## GitHub

Recommended repository name: `mexion-technologies-website`

```powershell
git init
git add .
git commit -m "Prepare MEXION Technologies website for production"
git branch -M main
git remote add origin https://github.com/<your-account>/mexion-technologies-website.git
git push -u origin main
```

The repository intentionally excludes editor settings, dependencies, logs, environment files, and temporary backups. Never add SMTP passwords, API keys, or other private credentials to frontend files.
