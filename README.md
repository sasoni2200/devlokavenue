# Devlok Avenue — Website & Devi.ai Architecture Guide

> **Purpose of this file:** Complete technical, design, content, and deployment reference for **Devlok Avenue** (`https://devlokavenue.in`). Any AI agent or developer working on this repository should read this file first before making edits.

---

## 1. Brand & Contact Identity

- **Company:** Devlok Avenue (Founded **2017** — Global & Local Digital Agency)
- **Founder:** Sagar Soni *(Keep bio focused strictly on Devlok Avenue; do NOT reference external employers or unrelated job history.)*
- **Live Domain:** `https://devlokavenue.in`
- **Primary WhatsApp / Phone:** `+919131685929` (`https://wa.me/919131685929`, `tel:+919131685929`)
- **Primary Email:** `devlokavenue@gmail.com`
- **Core Positioning:**
  - Helping local businesses go digital from zero (Brand Identity, Websites, AI & Automation)
  - Helping B2B/SaaS companies worldwide ship standout brands, high-converting websites, Custom AI Tools & Agents, and CRM/Webhook systems
  - **2026 Industry Trends Highlighted:** AI Agents & Workflows (`RAG`, `n8n`), Generative Engine Optimization (**GEO** / `public/llms.txt`), and Motion-First SaaS & Web experiences

---

## 2. Tech Stack & Repository Structure

Static multi-page application bundled with **Vite 6** (`"type": "module"`).

### Dependencies (`package.json`)
- **Build tool:** `vite` (`^6.0.3`)
- **Animations:** `gsap` (`^3.12.5`)
- **Smooth scroll:** `lenis` (`^1.3.30`)
- **Icons:** `lucide` (`^0.468.0`) — tree-shaken icon imports in `app.js`

### Files & Folders
| Path | Role |
| :--- | :--- |
| `index.html` | Homepage (Hero, Services preview, Trends, Process, Devi.ai, FAQ, Footer) |
| `services.html` | Detailed service catalog, Starter & Growth packages, 2026 trends |
| `case-studies.html` | B2B & SaaS case studies and architecture highlights |
| `about.html` | Agency story since 2017, leadership, values, milestones |
| `contact.html` | Direct contact options (1:1 call, WhatsApp, email, brief form) |
| `privacy.html` | Privacy Policy |
| `terms.html` | Terms of Service |
| `404.html` | Custom 404 fallback page |
| `styles.css` | Complete design system, responsive layout, mobile grid guards, Devi.ai UI |
| `app.js` | Navigation, Lenis/GSAP reveals, Lucide icon hydration, FAQ accordion, and full **Devi.ai** voice/text agent |
| `vite.config.js` | Multi-page Rollup entry configuration (all 8 `.html` files -> `dist/`) |
| `public/CNAME` | Custom domain (`devlokavenue.in`) copied verbatim to `dist/` |
| `public/llms.txt` | AI-crawler / GEO (Generative Engine Optimization) summary file |
| `public/robots.txt` | Search & AI crawler directives |
| `public/sitemap.xml` | XML sitemap for all pages |
| `public/assets/` | Static favicons, brand logos, and OG images |
| `.github/workflows/deploy.yml` | GitHub Actions workflow auto-building `dist/` and deploying to GitHub Pages on push to `main` |

---

## 3. Design System & CSS Architecture (`styles.css`)

- **Typography:** `Inter` (`300` Light, `400` Regular, `500` Medium).
- **Color Palette:**
  - Primary Gradient: Purple (`#7c3aed`) -> Aqua/Cyan (`#06b6d4`)
  - Glassmorphism surfaces (`rgba(255, 255, 255, ...)` + `backdrop-filter`) and shadcn-inspired crisp borders/shadows.
- **Mobile Horizontal Overflow Guards (Critical — do not break!):**
  - Root `html, body` use `overflow-x: clip`.
  - Grid containers use `minmax(0, 1fr)` instead of bare `1fr` so long text/cards never blow out mobile viewports.
  - Cards and flex/grid children use `min-width: 0; max-width: 100%;` where needed.
- **Scroll Reveals:**
  - `app.js` uses `IntersectionObserver` + GSAP with early triggers so sections reveal smoothly without staying invisible on short/mobile viewports.

---

## 4. Behind the Scenes: **Devi.ai** (Voice & Text Agent in `app.js` + `styles.css`)

**Devi.ai** is a zero-backend, client-side conversational strategist injected dynamically onto every page by `app.js`.

### 4.1 UI Layout & Modes
- **Floating Trigger + Teaser:** `.chatbot-fab` (`Ask Devi.ai`) + `.chatbot-teaser` popup.
- **Modal Dimensions:**
  - Desktop: centered `min(90vw, 540px)` modal (`z-index: 300`).
  - Mobile (`<= 768px` / iPhone 12 tested): centered `92vw × 86dvh` modal with `flex-shrink: 0` header/tabs, compact `.voice-stage` (`flex: 0 0 auto; z-index: 2`), and scrollable `.chatbot-messages` (`flex: 1 1 0%; min-height: 160px; -webkit-overflow-scrolling: touch`) so the mic orb never overlaps response text.
- **2 Tabs (`Voice` / `Text`):**
  - Opens directly in **Voice mode** (`setChatMode('voice')`), hiding the chip bar & text input row and displaying the animated top-center mic orb + status text + rotating `Ask: "..."` hint pill (`#voiceHintBtn`).
  - Switching to **Text mode** stops active voice playback/mic and reveals quick-reply chips (`#chatChips`) and text input (`#chatInput`).

### 4.2 Consultative Funnel & `knowledgeBase` (`app.js`)
1. **Welcome Prompt:** Asks where the visitor is right now (`Starting a new company`, `Growing an established business`, `Upgrading website / system`, `New to digital`).
2. **Stage 1 & Stage 2 Matching (`findBestMatch`):**
   - Scores user input against `knowledgeBase` keyword arrays (exact phrase `+5`, keyword `+3`, 4-char stem `+2`, threshold `>= 2`).
   - Attaches a clickable green **WhatsApp CTA** (`"Book a free 1:1 call"`) right on the 1st follow-up response and every subsequent matched/fallback response.
   - Sets `pendingConnectTopic` whenever `match.askConnect` or `match.topicName` is present.
3. **Automatic WhatsApp Handoff (`positiveReply`):**
   - When `pendingConnectTopic` is active and `isPositiveConfirm(query)` matches (`yes`, `yeah`, `sure`, `ok`, `okay`, `please`, `connect`, `haan`, `ji`, `bilkul`, etc.) — or the user clicks `"Yes, please connect me..."`:
   - Synchronously redirects to `https://wa.me/919131685929?text=...` **before** the `500ms` `setTimeout` (avoiding async popup blockers). On iOS (`isIOS`), uses `window.location.href = waUrl` directly so iOS Universal Links open the native WhatsApp app cleanly.

### 4.3 Dynamic 3-Second Hint Rotation (`#voiceHintBtn` & `#chatInput`)
- `setInterval(..., 3000)` cycles `hintPool` items every **3 seconds** while the modal is open.
- `setHintPool()` updates suggestions after every response based on the funnel stage (e.g., `"Yes, connect me with your team"`, `"What happens on the 1:1 call?"`, `"What is trending in 2026?"`), and `optToHint()` converts internal `q` codes (`topic_*`, `action_*`, `__menu__`) into natural spoken prompts so raw IDs are never shown.

### 4.4 Speech Synthesis (TTS) & Acronym/Number Normalization
- **Voice Selection (`pickNaturalVoice`):**
  - Filters out known male voices (`isMaleVoice`) and ranks flagship **Neural / Multilingual / Online / Premium / Siri / Enhanced female English voices** highest (`AvaMultilingual`, `EmmaMultilingual`, `Aria`, `Jenny`, `Neerja`, `Sonia`, `Veena`, `Ava`, `Samantha`, `Google UK English Female`, `Google US English`).
  - Preserves `pitch: 1.0` on Neural/Premium/Siri voices (and `1.06` on standard fallback voices) with `rate: 1.0`.
- **Pronunciation Normalizer (`formatForSpeech`):**
  - Converts short forms and numbers before speaking so TTS never stumbles:
    - `1:1` -> `one-on-one`
    - `24/7` -> `twenty-four seven`
    - `5–7` -> `5 to 7`, `8+` -> `8 plus`, `2017` -> `twenty seventeen`, `2026` -> `twenty twenty-six`
    - `+919131685929` -> grouped digits
    - `Devi.ai` -> `Devi A I`, `SaaS` -> `Sass`, `B2B` -> `B to B`, `UI/UX` -> `U I and U X`, `SEO/GEO` -> `S E O and G E O`, `API/CRM` -> `A P I and C R M`, `RBAC` -> `role-based access control`, `MVP` -> `M V P`, `llms.txt` -> `L L M S dot text`, `n8n` -> `n 8 n`.
- **iOS WebKit TTS Reliability:**
  - `unlockIOSSpeech()` speaks a silent priming utterance synchronously on user tap (`toggleChat`, `handleMicTap`, `handleQuery`) so iOS Safari allows subsequent async `speakText()` calls.
  - `splitSpeechChunks()` splits long iOS utterances into `<= 165`-character sentence chunks chained via `onend` to avoid iOS Safari's ~15-second cutoff.
  - `speechWatchdog` safety timer resets `isSpeaking` if `utter.onend` is dropped by iOS.

### 4.5 Speech Recognition (STT), Anti-Echo & Safari Support
- **Self-Listening Prevention:** Browser `SpeechRecognition` has no AEC reference to OS `window.speechSynthesis`. To prevent Devi.ai from hearing its own speaker output on laptops/phones, `speakText()` aborts `activeRec`, blocks `startListening()` while `isSpeaking` is `true`, and waits `650ms` after `utter.onend` for speaker reverb to clear before reopening the mic.
- **Tap-to-Interrupt:** The mic orb stays unlocked during speech (`"Devi.ai is speaking... (tap mic to interrupt)"`). Tapping it (or clicking any chip/hint/text) immediately calls `stopSpeech()` and starts listening (`280ms` acoustic tail clearance).
- **Noise & Echo Guards:** `isNoiseOrFiller()` drops low-confidence (`< 0.55`) final results and filler sounds (`uh`, `um`, `hmm`); `isEchoOfBot()` filters phrases matching `lastSpokenText`.
- **Safari / iOS Tuning (`isSafari` / `isIOS`):**
  - Sets `rec.continuous = !isIOS` (avoids iOS WebKit hangs), calls `rec.start()` synchronously (`immediate = true`) on mic tap, shows live spoken text (`“...”`) under the orb, surfaces clear permission/no-speech errors in `rec.onerror`, and uses `1150ms` silence debounce on Safari (`1500ms` elsewhere).

---

## 5. Content & UX Guardrails (Must Follow)

1. **WhatsApp CTA Label:** Every green WhatsApp CTA button across the site and inside Devi.ai must be labeled **`Book a free 1:1 call`**.
2. **No "WhatsApp Ordering" Primary Pitch:** Never frame WhatsApp ordering as a primary agency offering anywhere on the site or inside Devi.ai; WhatsApp (`+919131685929`) is a direct contact/consultation channel.
3. **Founder Bio:** Keep Sagar Soni's profile strictly focused on Devlok Avenue (no external employer names or unrelated job history).
4. **Spoken `1:1`:** Keep `1:1` written in UI text, and ensure `formatForSpeech()` always reads it aloud as `one-on-one`.

---

## 6. Common Workflows & Deployment

### Local Development
```bash
npm install
npm run dev       # Starts Vite dev server
npm run build     # Builds production bundle into dist/
npm run preview   # Previews built dist/ locally
```

### Adding a New Page
1. Create `new-page.html` in the root directory.
2. Register it under `build.rollupOptions.input` in `vite.config.js`.
3. Add it to `public/sitemap.xml` and `public/llms.txt` if indexable.
4. Run `npm run build` to verify all Rollup entry points bundle cleanly.

### Deployment (GitHub Pages + GoDaddy DNS)
- **Repository:** `https://github.com/sasoni2200/devlokavenue` (branch: `main`)
- **CI/CD:** Every push to `main` triggers `.github/workflows/deploy.yml`, which runs `npm ci && npm run build` and publishes `dist/` to GitHub Pages.
- **DNS (GoDaddy):**
  - Apex `@` `A` records -> GitHub Pages IPs (`185.199.108.153` – `185.199.111.153`)
  - `www` `CNAME` -> `sasoni2200.github.io`
  - `public/CNAME` -> `devlokavenue.in` (HTTPS enforced)
