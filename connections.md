# Devlok Avenue — Connected Services, Channels & Integrations

> Complete inventory of every external service, DNS record, deployment pipeline, communication channel, social profile, browser API, and SEO/AI discovery endpoint connected to **Devlok Avenue** (`https://devlokavenue.in`).

---

## 1. Hosting, Domain & Deployment

| Component | Provider / Target | Details |
| :--- | :--- | :--- |
| **Source Repository** | GitHub | `https://github.com/sasoni2200/devlokavenue` (branch: `main`) |
| **CI/CD Pipeline** | GitHub Actions | `.github/workflows/deploy.yml` — runs `npm ci && npm run build` on Node 20 and deploys `dist/` via `actions/deploy-pages@v4` on every push to `main` |
| **Static Hosting** | GitHub Pages | Serves `dist/` at `https://devlokavenue.in` with HTTPS enforced |
| **Custom Domain File** | `public/CNAME` | `devlokavenue.in` (copied into `dist/` during build) |
| **Domain Registrar & DNS** | GoDaddy | Apex `@` `A` records: `185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153`; `www` `CNAME` -> `sasoni2200.github.io` |

---

## 2. Direct Communication & Lead Channels

| Channel | Endpoint / Destination | Where Used |
| :--- | :--- | :--- |
| **WhatsApp Business / Direct Chat** | `https://wa.me/919131685929` | Header/footer icon buttons, floating WhatsApp button, `"Book a free 1:1 call"` CTA buttons across all pages, `contact.html`, and **Devi.ai** (1st follow-up CTA + automatic redirect on positive confirmation) |
| **Direct Phone Call (`1:1`)** | `tel:+919131685929` | Header/footer phone icons, Hero & CTA `"Book Free 1:1 Call"` buttons, `contact.html`, and **Devi.ai** post-confirmation call button |
| **Email** | `mailto:devlokavenue@gmail.com` | Header/footer email icons, `about.html`, `contact.html` |

---

## 3. Social & Portfolio Profiles

| Platform | Connected URL | Where Linked |
| :--- | :--- | :--- |
| **LinkedIn (Founder — Sagar Soni)** | `https://www.linkedin.com/in/sagar-soni-india/` | `about.html` (Founder card & Schema.org `sameAs`) |
| **YouTube** | `https://www.youtube.com/@devlokavenue` | `about.html`, `contact.html` / social cards |
| **Instagram** | `https://www.instagram.com/devlok_av/` | `about.html` |
| **Facebook** | `https://www.facebook.com/devlokav` | `about.html` |
| **Contra** | `https://contra.com/devlokavenue` | `about.html` |

---

## 4. Typography, Frontend Libraries & Assets

| Resource | Source / Package | Purpose |
| :--- | :--- | :--- |
| **Google Fonts (`Inter` 300/400/500)** | `https://fonts.googleapis.com` & `https://fonts.gstatic.com` | Loaded in `<head>` across all 8 HTML pages |
| **GSAP** | `gsap` (`^3.12.5`) | Entrance & modal animations (`app.js`) |
| **Lenis** | `lenis` (`^1.3.30`) | Smooth inertial scrolling (`app.js`) |
| **Lucide Icons** | `lucide` (`^0.468.0`) | UI & brand icons (`app.js`) |
| **Vite** | `vite` (`^6.0.3`) | Multi-page bundler (`vite.config.js` -> `dist/`) |

---

## 5. Browser & Device APIs (Zero-Backend Devi.ai)

| API | Usage in `app.js` | Notes |
| :--- | :--- | :--- |
| **Web Speech API — Synthesis (`window.speechSynthesis`)** | Speaks **Devi.ai** responses aloud | Neural/Multilingual/Premium female voice selection (`pickNaturalVoice`), acronym/number normalizer (`formatForSpeech`), iOS audio unlock (`unlockIOSSpeech`) & chunking (`splitSpeechChunks`) |
| **Web Speech API — Recognition (`SpeechRecognition` / `webkitSpeechRecognition`)** | Voice input in **Devi.ai** | Paused while TTS speaks + `650ms` cooldown to prevent laptop/phone speaker self-listening; Safari/iOS tuned (`isSafari`, `isIOS`) |
| **IntersectionObserver API** | Scroll reveal triggers | Reveals sections early across desktop & mobile viewports |

---

## 6. SEO, Social Sharing & AI Search (GEO)

| File / Markup | URL / Location | Purpose |
| :--- | :--- | :--- |
| **GEO / AI Crawler Summary** | `https://devlokavenue.in/llms.txt` (`public/llms.txt`) | Structured agency & services summary for LLMs and AI search engines |
| **Robots Directives** | `https://devlokavenue.in/robots.txt` (`public/robots.txt`) | Crawler permissions & sitemap pointer |
| **XML Sitemap** | `https://devlokavenue.in/sitemap.xml` (`public/sitemap.xml`) | Search engine page index |
| **Structured Data & Meta** | JSON-LD (`Schema.org`), Open Graph, Twitter Cards | Embedded in HTML `<head>` using `https://devlokavenue.in/assets/devlok-logo.png` |
