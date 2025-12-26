# 🚀 Codepad Masters

[![Status](https://img.shields.io/badge/status-alpha-blue.svg)](https://github.com/mrsMatheusRocha/Codepad-Masters)
[![License](https://img.shields.io/badge/license-MIT-green.svg)](LICENSE)
[![Made with ❤️](https://img.shields.io/badge/made%20with-%F0%9F%92%96-red.svg)](#)

A modern, snappy web app for writing, running, and sharing code snippets — Codepad Masters makes experimentation fast, collaborative, and beautiful.

Focus: Progressive Web App (PWA)

This project is focused on building a Progressive Web App (PWA): installable, offline-capable, and optimized for mobile and low-connectivity environments. It includes a service worker, web app manifest, and best practices for PWA performance and UX.

Preview
- Live demo: [https://your-live-demo-url.example.com (replace with your deployed URL)](https://mrsmatheusrocha.github.io/Codepad-Masters/)
- Screenshot: imgs/screenshot.png

---

## ✨ Features

- Fast code editing with syntax highlighting
- Multi-language snippet support
- Run & preview (where applicable) inside the browser
- Shareable snippet links
- Save, fork, and collaborate
- Clean, responsive UI for desktop and mobile

PWA-specific features
- Installable: Add to home screen via web app manifest
- Offline-first: Service worker caches app shell and snippets for offline use
- Fast cold loads: optimized caching and asset delivery
- Background sync / retry for flaky networks (where applicable)
- Responsive across devices with touch-friendly interactions

---

## 🧭 Quick start

> These commands assume a Node-based front end. Adjust to your stack (e.g., Flask, Django, Rails) as needed.

1. Clone the repo
```bash
git clone https://github.com/mrsMatheusRocha/Codepad-Masters.git
cd Codepad-Masters
```

2. Install dependencies
```bash
# Frontend
cd web
npm install

# (Optional) Backend
cd ../api
npm install
```

3. Run locally
```bash
# Run frontend
cd web
npm run dev

# If there's a backend
cd ../api
npm run dev
```

Open http://localhost:3000 (or the port printed in the terminal).

PWA development notes
- During local development, you can test service worker and manifest with a local HTTPS server (or use localhost which is treated as secure).
- Register the service worker in your app (e.g., src/service-worker.js) and ensure it is only enabled in production builds or behind a feature flag while iterating.

Example: register service worker (React)
```js
if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('/service-worker.js')
      .then(reg => console.log('SW registered', reg))
      .catch(err => console.log('SW registration failed', err));
  });
}
```

4. Build for production
```bash
# Frontend
cd web
npm run build
# Serve the built files from a static server (or host on Vercel/Netlify)
```

---

## ⚙️ Environment

Create a `.env` (or use your platform secrets) with keys like:
```
# Frontend
REACT_APP_API_URL=https://api.example.com

# Backend
PORT=4000
DATABASE_URL=postgres://user:pass@host:5432/dbname
JWT_SECRET=your_jwt_secret
```

Adjust names to match your app.

---

## 🧪 Tests

Add tests for each part of the app. Example commands:
```bash
# Frontend
cd web
npm test

# Backend
cd api
npm test
```

---

## 🛠️ Deployment

A few suggestions:
- Deploy frontend to Vercel, Netlify, or Surge
- Deploy backend to Heroku, Fly, Railway, or a container host
- Use CI/CD to build and run tests (GitHub Actions example):
  - lint -> test -> build -> deploy

PWA deployment tips
- Serve the built assets over HTTPS
- Ensure the web app manifest and service worker are served from the app root (or the correct scope)
- Configure caching headers for static assets and use a cache-first strategy for offline assets

---

## 🧩 Tech stack

PWA tooling
- Service worker (Workbox or custom)
- Web App Manifest
- Lighthouse for audits and performance checks

---

## 🙌 Contributing

Contributions welcome! Please:

1. Fork the repo
2. Create a feature branch: `git checkout -b feat/awesome`
3. Commit your changes: `git commit -m "feat: add awesome feature"`
4. Push: `git push origin feat/awesome`
5. Open a Pull Request

Please follow the code style and add tests for new features.

If you add or change PWA behavior (service workers, caching), include clear tests or manual QA steps and update the README with how to test offline behavior.

---

## 🧾 License

This project is MIT licensed — see the [LICENSE](LICENSE) file.

---

## 🤝 Acknowledgements

- Thanks to the open-source community and creators of code editor components (Monaco Editor, CodeMirror, etc.)
- Icons & assets: choose your preferred set (Font Awesome, Heroicons, Feather)

---
