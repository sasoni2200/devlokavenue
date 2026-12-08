# Antigravity Conversations — Session Handoff & Context Log

> **For any AI Agent:** Start here alongside `README.md` to immediately understand every decision, UX iteration, bug fix, and constraint from our previous sessions on **Devlok Avenue** (`https://devlokavenue.in`).

---

## Quick Resume Prompt (For Your Next Session)

When starting a new chat with any AI agent, you can say:
> *"Read `README.md` and `Antigravityconversations.md` first to get full context on Devlok Avenue, Devi.ai, our design/content rules, and GitHub Pages deployment. Then help me with: [your new task]."*

---

## 1. Current Project Snapshot

- **Workspace:** `/Users/amazech/Desktop/DevlokAvenue`
- **Live Site:** `https://devlokavenue.in` (GitHub Pages via `.github/workflows/deploy.yml` on push to `main`)
- **Latest Base Commit Before This File:** `9a808b0` (`README.md` added; last build-verified app commit `7681471`)
- **Primary Pages:** `index.html`, `services.html`, `case-studies.html`, `about.html`, `contact.html`, `privacy.html`, `terms.html`, `404.html`
- **Core Logic & Styling:** `app.js`, `styles.css`, `vite.config.js`, `public/llms.txt`

---

## 2. What Was Built & Iterated On (Chronological Log)

### Phase 1 — Site Architecture, Branding & Deployment
- Built the 8-page Vite static website with `Inter` (`300/400/500`), Purple (`#7c3aed`) -> Aqua (`#06b6d4`) glassmorphism, GSAP + Lenis smooth scroll, and `IntersectionObserver` section reveals.
- Configured GitHub Pages (`sasoni2200/devlokavenue`, `public/CNAME` -> `devlokavenue.in`) with GoDaddy DNS (`A` records + `www` CNAME) and HTTPS.
- Added `public/llms.txt`, `public/robots.txt`, and `public/sitemap.xml` for 2026 GEO (Generative Engine Optimization).

### Phase 2 — Content Positioning & CTA Standardization
- **Removed "WhatsApp ordering" as a primary pitch** across all pages and inside Devi.ai; positioned Devlok Avenue around Brand Identity, High-Converting Websites, SaaS/B2B Portals, Custom AI Tools & Agents, and CRM/API Integrations.
- **Highlighted 2026 Industry Trends:** AI Agents & RAG Workflows, GEO (`llms.txt` / AI search visibility), and Motion-First SaaS & Web.
- **Standardized WhatsApp CTAs:** Updated all green WhatsApp CTA buttons across `index.html`, `about.html`, `case-studies.html`, `services.html`, `contact.html`, and `app.js` (`.chat-wa-btn`) to **`Book a free 1:1 call`**.
- **Founder Bio Guardrail:** Kept Sagar Soni's bio strictly Devlok Avenue-centric (no Amazech or external job history).

### Phase 3 — Responsive & iPhone 12 Layout Fixes (`styles.css`)
- Fixed horizontal overflow / CSS Grid `1fr` blowout across all pages on mobile (`minmax(0, 1fr)`, `min-width: 0; max-width: 100%;`, `overflow-x: clip`).
- Sized **Devi.ai** as a centered `92vw × 86dvh` modal on mobile (`min(90vw, 540px)` on desktop).
- Fixed iPhone 12 collapse/overlap bug where `.voice-stage` overlapped `.chatbot-messages`: changed `.voice-stage` to `flex: 0 0 auto; z-index: 2` and `.chatbot-panel.mode-voice .chatbot-messages` to `flex: 1 1 0%; min-height: 160px; overflow-y: auto; -webkit-overflow-scrolling: touch`.

### Phase 4 — **Devi.ai** Voice, Listening, Funnel & iOS/Safari Polish (`app.js`)
- **Voice & Text Tabs:** Opens immediately in **Voice mode** with top-center animated mic orb and scrollable response area below.
- **3-Second Rotating Funnel Hints:** `#voiceHintBtn` (`Ask: "..."`) and `#chatInput.placeholder` rotate every `3000ms` with contextual next-step prompts (`setHintPool`, `optToHint`) without exposing internal `topic_*`/`action_*` IDs.
- **First Follow-Up WhatsApp CTA + Auto-Redirect:** Attached the clickable `"Book a free 1:1 call"` WhatsApp button starting from the 1st follow-up response; replying positively (`yes`, `sure`, `ok`, `haan`, etc.) synchronously opens `https://wa.me/919131685929?text=...` (using `window.location.href` directly on iOS for Universal Link handoff).
- **Neural Female Voice + Pronunciation Normalizer:**
  - `pickNaturalVoice()` excludes male voices and prioritizes flagship Neural/Multilingual/Premium/Enhanced female English voices (`AvaMultilingual`, `EmmaMultilingual`, `Aria`, `Jenny`, `Neerja`, `Sonia`, `Veena`, `Ava`, `Samantha`, `Google`).
  - `formatForSpeech()` normalizes `1:1` -> `one-on-one`, `SaaS` -> `Sass`, `B2B` -> `B to B`, `UI/UX` -> `U I and U X`, `SEO/GEO`, `API/CRM`, `RBAC`, `MVP`, `llms.txt`, `n8n`, years, ranges, and phone digits so TTS does not stumble.
- **Speaker Self-Listening Fix & Tap-to-Interrupt:**
  - Pauses/aborts `SpeechRecognition` during `isSpeaking` + waits `650ms` after `utter.onend` so Devi.ai never hears its own speaker output on laptops or phones.
  - Keeps the mic orb unlocked while speaking so tapping it (or any chip/hint/text) immediately stops TTS (`stopSpeech()`) and starts listening.
- **iOS & Safari Fixes:**
  - Added `unlockIOSSpeech()` on user taps, `splitSpeechChunks()` (`<= 165` chars) to bypass iOS Safari's ~15s TTS cutoff, and `speechWatchdog` safety reset.
  - Improved Safari STT (`isSafari`, `rec.continuous = !isIOS`, synchronous `rec.start()` on tap, live spoken words shown under the orb, clear permission/no-speech error messages, `1150ms` silence debounce).

---

## 3. Non-Negotiable Rules for Future Updates

1. **Always verify with `npm run build`** before committing/pushing so all 8 Vite entry points compile cleanly.
2. **Never use bare `1fr`** on responsive grids in `styles.css` — use `minmax(0, 1fr)` to prevent mobile horizontal overflow.
3. **Never reintroduce "WhatsApp ordering"** as a primary pitch, and keep all WhatsApp CTA buttons labeled **`Book a free 1:1 call`**.
4. **Never mention external employers** in Sagar Soni's bio.
5. **Keep `1:1` spoken as `one-on-one`** via `formatForSpeech()` in `app.js`.
6. **Never leave `SpeechRecognition` active while `speechSynthesis` is playing** without hardware AEC, or laptop/phone speakers will trigger self-listening loops.

---

## 4. Optional Future Upgrades (Not Yet Implemented)

- **Dedicated Cloud TTS API (Optional):** Browser `window.speechSynthesis` relies on each device's built-in/browser voices. If you ever want the *exact same* studio voice across every single device (including older Android/Linux devices), add a lightweight serverless proxy (e.g., Cloudflare Worker) calling Azure Neural TTS or ElevenLabs and play the returned audio buffer via `<audio>` / Web Audio API.
- **Analytics / Event Tracking:** Add privacy-friendly analytics (e.g., Plausible or GA4) to track Devi.ai opens, voice vs. text usage, and `"Book a free 1:1 call"` clicks.
- **Portfolio Media:** Replace/enrich any placeholder visuals in `case-studies.html` with real client screenshots or Loom/video embeds.
