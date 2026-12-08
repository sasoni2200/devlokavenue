import './styles.css';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  createIcons,
  Menu,
  MessageCircle,
  MessageSquare,
  Send,
  X,
  ArrowRight,
  ArrowUpRight,
  Sparkles,
  Palette,
  Code2,
  Video,
  TrendingUp,
  Youtube,
  Instagram,
  Facebook,
  Briefcase,
  MapPin,
  User,
  Linkedin,
  CheckCircle2,
  Layers,
  Cpu,
  BarChart3,
  ShieldCheck,
  Zap,
  Mail,
  Phone,
  Bot,
  Plug,
  ShoppingBag,
  LayoutGrid,
  Search,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Mic,
  Volume2,
  VolumeX,
} from 'lucide';

gsap.registerPlugin(ScrollTrigger);

document.addEventListener('DOMContentLoaded', () => {
  // -1. Techie AI Loading Screen (First-Time Visitors Only)
  try {
    if (!localStorage.getItem('devlok_visited')) {
      const loader = document.createElement('div');
      loader.className = 'ai-loader';
      loader.innerHTML = `
        <div class="ai-loader-card">
          <div class="ai-loader-core">
            <div class="ai-ring-outer"></div>
            <div class="ai-ring-inner"></div>
            <img src="/assets/devlok-logo.png" alt="Devlok Avenue" class="ai-loader-logo" />
          </div>
          <div class="ai-loader-status" id="aiLoaderStatus">INITIALIZING DEVLOK.CORE</div>
          <div class="ai-loader-bar-wrap">
            <div class="ai-loader-bar" id="aiLoaderBar"></div>
          </div>
        </div>
      `;
      document.body.appendChild(loader);
      localStorage.setItem('devlok_visited', '1');

      const statusEl = loader.querySelector('#aiLoaderStatus');
      const barEl = loader.querySelector('#aiLoaderBar');

      setTimeout(() => {
        if (statusEl) statusEl.textContent = 'SYNCING AI & DESIGN SYSTEMS';
      }, 450);
      setTimeout(() => {
        if (statusEl) statusEl.textContent = 'READY · SINCE 2017';
      }, 950);

      gsap.to(barEl, { width: '100%', duration: 1.25, ease: 'power2.inOut' });
      gsap.to(loader, {
        opacity: 0,
        scale: 1.03,
        duration: 0.45,
        delay: 1.3,
        ease: 'expo.out',
        onComplete: () => loader.remove(),
      });
    }
  } catch (_) {}

  // 0. Apple-Smooth Lenis Smooth Scroll synced with GSAP ScrollTrigger
  const lenis = new Lenis({
    duration: 1.25,
    easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
    smoothWheel: true,
    wheelMultiplier: 0.9,
    touchMultiplier: 1.4,
  });

  lenis.on('scroll', ScrollTrigger.update);
  gsap.ticker.add((time) => {
    lenis.raf(time * 1000);
  });
  gsap.ticker.lagSmoothing(0);

  window.addEventListener('load', () => {
    lenis.resize();
    ScrollTrigger.refresh();
  });

  // Smooth anchor navigation with Lenis
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener('click', (e) => {
      const targetId = anchor.getAttribute('href');
      if (targetId && targetId.length > 1) {
        const target = document.querySelector(targetId);
        if (target) {
          e.preventDefault();
          lenis.scrollTo(target, { offset: -80 });
        }
      }
    });
  });

  // 1. Render Lucide Icons
  createIcons({
    icons: {
      Menu,
      MessageCircle,
      MessageSquare,
      Send,
      X,
      ArrowRight,
      ArrowUpRight,
      Sparkles,
      Palette,
      Code2,
      Video,
      TrendingUp,
      Youtube,
      Instagram,
      Facebook,
      Briefcase,
      MapPin,
      User,
      Linkedin,
      CheckCircle2,
      Layers,
      Cpu,
      BarChart3,
      ShieldCheck,
      Zap,
      Mail,
      Phone,
      Bot,
      Plug,
      ShoppingBag,
      LayoutGrid,
      Search,
      ChevronDown,
      ChevronLeft,
      ChevronRight,
      Mic,
      Volume2,
      VolumeX,
    },
  });

  // 2. Off-Canvas Mobile Drawer Menu
  const menuToggle = document.getElementById('menuToggle');
  const navLinks = document.getElementById('navLinks');
  if (menuToggle && navLinks) {
    const backdrop = document.createElement('div');
    backdrop.className = 'offcanvas-backdrop';
    const drawer = document.createElement('aside');
    drawer.className = 'offcanvas-drawer';
    drawer.setAttribute('aria-label', 'Mobile Navigation');

    const linksHtml = Array.from(navLinks.querySelectorAll('a'))
      .map((a) => {
        const activeClass = a.classList.contains('active') ? ' class="active"' : '';
        return `<li><a href="${a.getAttribute('href')}"${activeClass}><span>${a.textContent}</span><i data-lucide="arrow-right" style="width:16px;height:16px;opacity:0.6;"></i></a></li>`;
      })
      .join('');

    drawer.innerHTML = `
      <div class="offcanvas-head">
        <a href="index.html" class="brand">
          <img src="/assets/devlok-logo.png" alt="Devlok Avenue Logo" class="brand-logo" />
          <span>Devlok Avenue</span>
        </a>
        <button class="offcanvas-close" id="offCanvasClose" aria-label="Close Menu">
          <i data-lucide="x" style="width:18px;height:18px;"></i>
        </button>
      </div>
      <ul class="offcanvas-links">${linksHtml}</ul>
      <div class="offcanvas-footer">
        <span style="font-size:0.8rem;color:var(--text-muted);font-weight:600;">Since 2017</span>
        <div style="display:flex;gap:8px;">
          <a href="tel:+919131685929" class="icon-btn" aria-label="Call +919131685929"><i data-lucide="phone" style="width:16px;height:16px;"></i></a>
          <a href="mailto:devlokavenue@gmail.com" class="icon-btn" aria-label="Email devlokavenue@gmail.com"><i data-lucide="mail" style="width:16px;height:16px;"></i></a>
          <a href="https://wa.me/919131685929" target="_blank" rel="noopener noreferrer" class="icon-btn icon-btn-wa" aria-label="WhatsApp +919131685929"><i data-lucide="message-circle" style="width:16px;height:16px;"></i></a>
        </div>
      </div>
    `;

    document.body.appendChild(backdrop);
    document.body.appendChild(drawer);
    createIcons({ icons: { X, ArrowRight, Phone, Mail, MessageCircle } });

    const setDrawer = (open) => {
      drawer.classList.toggle('open', open);
      backdrop.classList.toggle('open', open);
      document.body.style.overflow = open ? 'hidden' : '';
    };

    menuToggle.addEventListener('click', () => setDrawer(true));
    backdrop.addEventListener('click', () => setDrawer(false));
    drawer.querySelector('#offCanvasClose').addEventListener('click', () => setDrawer(false));
    drawer.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => setDrawer(false));
    });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && drawer.classList.contains('open')) setDrawer(false);
    });
  }

  // 3. Apple-Smooth Specular Mouse Glow on Glass Cards
  const glassCards = document.querySelectorAll('.glass-card');
  glassCards.forEach((card) => {
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const x = ((e.clientX - rect.left) / rect.width) * 100;
      const y = ((e.clientY - rect.top) / rect.height) * 100;
      card.style.setProperty('--mouse-x', `${x}%`);
      card.style.setProperty('--mouse-y', `${y}%`);
    });
  });

  // 4. Apple-Smooth GSAP Choreography
  gsap.to('.orb-1', {
    x: 45,
    y: 32,
    duration: 11,
    repeat: -1,
    yoyo: true,
    ease: 'sine.inOut',
  });
  gsap.to('.orb-2', {
    x: -38,
    y: 48,
    duration: 13,
    repeat: -1,
    yoyo: true,
    ease: 'sine.inOut',
  });
  gsap.to('.orb-3', {
    x: 34,
    y: -36,
    duration: 12,
    repeat: -1,
    yoyo: true,
    ease: 'sine.inOut',
  });

  gsap.from('.navbar', {
    y: -20,
    opacity: 0,
    duration: 0.9,
    ease: 'expo.out',
  });

  const heroItems = document.querySelectorAll('.hero-animate');
  if (heroItems.length > 0) {
    gsap.from(heroItems, {
      y: 26,
      opacity: 0,
      scale: 0.985,
      duration: 0.95,
      stagger: 0.085,
      ease: 'expo.out',
      delay: 0.08,
    });
  }

  const revealGroups = [
    '.services-grid',
    '.bento-grid',
    '.socials-grid',
    '.timeline-grid',
    '.case-studies-grid',
  ];

  // Reliable, early-triggering IntersectionObserver (never stays invisible on mobile or fast scroll)
  const revealObserver = new IntersectionObserver(
    (entries, obs) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const target = entry.target;
        const isGroup = target.dataset.revealGroup === '1';
        const els = isGroup ? Array.from(target.children) : [target];
        gsap.fromTo(
          els,
          { y: 16, opacity: 0.25 },
          {
            y: 0,
            opacity: 1,
            duration: 0.55,
            stagger: isGroup ? 0.05 : 0,
            ease: 'expo.out',
            clearProps: 'transform,opacity',
          }
        );
        obs.unobserve(target);
      });
    },
    { rootMargin: '220px 0px', threshold: 0 }
  );

  revealGroups.forEach((selector) => {
    const container = document.querySelector(selector);
    if (!container) return;
    container.dataset.revealGroup = '1';
    revealObserver.observe(container);
  });

  document.querySelectorAll('.reveal-up').forEach((el) => {
    revealObserver.observe(el);
  });

  // 4b. Animated Continuous Marquee & Floating Elements
  const marqueeTrack = document.querySelector('.marquee-track');
  if (marqueeTrack) {
    marqueeTrack.innerHTML += marqueeTrack.innerHTML;
    gsap.to(marqueeTrack, {
      xPercent: -50,
      duration: 28,
      ease: 'none',
      repeat: -1,
    });
  }

  gsap.to('.hero-visual', {
    y: -8,
    duration: 3.4,
    repeat: -1,
    yoyo: true,
    ease: 'sine.inOut',
  });

  // 4c. 3D Graphical Elements Motion & Responsive Card 3D Tilt
  if (document.querySelector('.geo-3d-cube')) {
    gsap.to('.geo-3d-cube', {
      rotateX: 360,
      rotateY: 360,
      duration: 18,
      repeat: -1,
      ease: 'none',
    });
  }
  if (document.querySelector('.geo-3d-ring')) {
    gsap.to('.geo-3d-ring', {
      rotateX: 58,
      rotateY: -25,
      rotateZ: 360,
      duration: 16,
      repeat: -1,
      ease: 'none',
    });
  }
  if (document.querySelector('.geo-3d-orb')) {
    gsap.to('.geo-3d-orb', {
      y: -18,
      x: -6,
      scale: 1.08,
      duration: 3.2,
      repeat: -1,
      yoyo: true,
      ease: 'sine.inOut',
    });
  }

  if (window.matchMedia('(pointer: fine)').matches) {
    document.querySelectorAll('.hover-lift').forEach((card) => {
      card.addEventListener('mousemove', (e) => {
        const r = card.getBoundingClientRect();
        const rx = ((e.clientY - r.top) / r.height - 0.5) * -3;
        const ry = ((e.clientX - r.left) / r.width - 0.5) * 3;
        gsap.to(card, {
          rotateX: rx,
          rotateY: ry,
          transformPerspective: 1000,
          duration: 0.35,
          ease: 'power2.out',
        });
      });
      card.addEventListener('mouseleave', () => {
        gsap.to(card, {
          rotateX: 0,
          rotateY: 0,
          duration: 0.5,
          ease: 'expo.out',
        });
      });
    });
  }

  // 5. Generic Category Filter (Case Studies & Services)
  document.querySelectorAll('.filter-bar').forEach((bar) => {
    const targetSelector = bar.dataset.target || '.case-card';
    const items = document.querySelectorAll(targetSelector);
    const btns = bar.querySelectorAll('.filter-btn');
    if (btns.length === 0 || items.length === 0) return;

    btns.forEach((btn) => {
      btn.addEventListener('click', () => {
        btns.forEach((b) => b.classList.remove('active'));
        btn.classList.add('active');
        const filter = btn.dataset.filter;

        const visibleItems = [];
        items.forEach((item) => {
          const categories = (item.dataset.category || '').split(' ');
          const match = filter === 'all' || categories.includes(filter);
          item.classList.toggle('is-hidden', !match);
          if (match) visibleItems.push(item);
        });

        if (visibleItems.length > 0) {
          gsap.fromTo(
            visibleItems,
            { y: 18, opacity: 0, scale: 0.985 },
            {
              y: 0,
              opacity: 1,
              scale: 1,
              duration: 0.55,
              stagger: 0.05,
              ease: 'expo.out',
            }
          );
        }
      });
    });
  });

  // 6. Modern Animated Circle + Dot Floater Next to Cursor
  if (window.matchMedia('(pointer: fine)').matches) {
    const ring = document.createElement('div');
    ring.className = 'cursor-floater-ring';
    const dot = document.createElement('div');
    dot.className = 'cursor-floater-dot';
    document.body.appendChild(ring);
    document.body.appendChild(dot);

    gsap.set([ring, dot], { xPercent: -50, yPercent: -50 });

    const dotX = gsap.quickTo(dot, 'x', { duration: 0.14, ease: 'power3.out' });
    const dotY = gsap.quickTo(dot, 'y', { duration: 0.14, ease: 'power3.out' });
    const ringX = gsap.quickTo(ring, 'x', { duration: 0.36, ease: 'expo.out' });
    const ringY = gsap.quickTo(ring, 'y', { duration: 0.36, ease: 'expo.out' });

    let visible = false;
    window.addEventListener('mousemove', (e) => {
      if (!visible) {
        visible = true;
        gsap.to([ring, dot], { opacity: 1, duration: 0.3 });
      }
      dotX(e.clientX + 14);
      dotY(e.clientY + 14);
      ringX(e.clientX + 14);
      ringY(e.clientY + 14);
    });

    document.addEventListener('mouseleave', () => {
      visible = false;
      gsap.to([ring, dot], { opacity: 0, duration: 0.25 });
    });

    window.addEventListener('mousedown', () => ring.classList.add('is-pressed'));
    window.addEventListener('mouseup', () => ring.classList.remove('is-pressed'));

    const interactiveEls = document.querySelectorAll('a, button, .glass-card, .filter-btn');
    interactiveEls.forEach((el) => {
      el.addEventListener('mouseenter', () => {
        ring.classList.add('is-hover');
        dot.classList.add('is-hover');
      });
      el.addEventListener('mouseleave', () => {
        ring.classList.remove('is-hover');
        dot.classList.remove('is-hover');
      });
    });
  }

  // 7. Devi.ai — 3-Stage Non-Looping Conversion Funnel (Qualify -> Value -> Land Customer)
  const knowledgeBase = [
    // --- STAGE 1: QUALIFY STATUS ---
    {
      keywords: ['starting a new company', 'new company', 'new startup'],
      answer:
        "Love that energy! Starting a new company is the best time to nail your brand & web presence from day one. Which launch package fits you best?",
      inlineOpts: [
        { label: 'Brand Identity & Logo Kit', q: 'topic_brand_logo' },
        { label: 'First High-Converting Website', q: 'topic_first_website' },
        { label: 'Complete Starter Pack (Logo + Site + WhatsApp)', q: 'topic_starter_pack' },
      ],
      chips: [
        { label: 'Book 1:1 Launch Call', q: 'action_book_call' },
        { label: '← Change Status', q: '__menu__' },
      ],
    },
    {
      keywords: ['already established', 'established'],
      answer:
        "Awesome — scaling an established business is where we shine. Which high-ROI upgrade is your top priority right now?",
      inlineOpts: [
        { label: 'SaaS Product or B2B Client Portal', q: 'topic_saas_b2b' },
        { label: 'Custom AI Assistant & Lead Automation', q: 'topic_custom_ai' },
        { label: 'API, Webhook & CRM Integrations', q: 'topic_integrations' },
        { label: 'Modern Website & SEO/GEO Upgrade', q: 'topic_seo_redesign' },
      ],
      chips: [
        { label: 'Book 1:1 Strategy Call', q: 'action_book_call' },
        { label: '← Change Status', q: '__menu__' },
      ],
    },
    {
      keywords: ['already built something', 'need an upgrade', 'upgrade', 'redesign'],
      answer:
        "Smart move — leveling up what you already have boosts conversions fast. What should we upgrade first?",
      inlineOpts: [
        { label: 'UI/UX & Modern Website Redesign', q: 'topic_seo_redesign' },
        { label: 'Add Custom AI Chatbot or Automation', q: 'topic_custom_ai' },
        { label: 'Connect CRM, WhatsApp & Payments', q: 'topic_integrations' },
      ],
      chips: [
        { label: 'Book 1:1 Audit Call', q: 'action_book_call' },
        { label: '← Change Status', q: '__menu__' },
      ],
    },
    {
      keywords: ['new to digital', 'scratch', 'never done', 'start from zero', 'completely new', 'beginner'],
      answer:
        "Zero tech jargon, I promise! We handle your domain, logo, website, WhatsApp ordering, and Google visibility end-to-end. Most first-time businesses go live in just a few days.",
      inlineOpts: [
        { label: 'See What You Need to Start (2 mins)', q: 'topic_starter_pack' },
        { label: 'Book Free 1:1 Starter Call', q: 'action_book_call' },
      ],
      chips: [
        { label: 'Starter Timeline', q: 'topic_starter_pack' },
        { label: '← Change Status', q: '__menu__' },
      ],
    },

    // --- STAGE 2 -> STAGE 3: VALUE + DIRECT CONVERSION (NO LOOPS) ---
    {
      keywords: ['topic_brand_logo', 'brand identity', 'logo', 'graphic', 'branding', 'poster', 'banner', 'flyer', 'packaging', 'deck', 'pitch', 'design', 'creative', 'illustrator', 'photoshop', 'figma'],
      answer:
        "We craft custom logo systems, color palettes, brand guidelines, pitch decks, and social creatives built for instant recall. Ready to lock in your brand look?",
      callBtn: true,
      waDirect:
        "Hi Devlok Avenue! I chatted with Devi.ai and I'm interested in:\n• Service: Brand Identity & Logo Design\n• Looking for: Logo system, brand colors & marketing kit\n\nCould you share pricing, samples, and turnaround time?",
      chips: [
        { label: 'What happens on the 1:1 call?', q: 'action_call_info' },
        { label: '← Change Topic', q: '__menu__' },
      ],
    },
    {
      keywords: ['topic_first_website', 'first business website', 'website', 'web', 'site', 'landing', 'page', 'domain', 'hosting', 'html', 'frontend', 'portfolio', 'corporate'],
      answer:
        "We build Apple-smooth, mobile-first websites with GSAP animations, Technical SEO, and direct WhatsApp/Call lead funnels so visitors convert from day one.",
      callBtn: true,
      waDirect:
        "Hi Devlok Avenue! I chatted with Devi.ai and I'm interested in:\n• Service: High-Converting Business Website\n• Goal: Launch a modern mobile-first site with WhatsApp/Call leads\n\nPlease share packages and next steps!",
      chips: [
        { label: 'What happens on the 1:1 call?', q: 'action_call_info' },
        { label: '← Change Topic', q: '__menu__' },
      ],
    },
    {
      keywords: ['topic_starter_pack', 'starter pack', 'provide', 'need to start', 'how fast', 'timeline', 'launch', 'days', 'weeks', 'time', 'long', 'start', 'begin', 'process', 'steps'],
      answer:
        "All you need is your business name and what you sell! We handle domain, logo, website, and WhatsApp order links — most starter launches go live in 5–7 days.",
      callBtn: true,
      waDirect:
        "Hi Devlok Avenue! I'm starting from scratch and Devi.ai recommended:\n• Package: Complete Digital Starter Pack (Domain + Logo + Website + WhatsApp)\n\nI'd love a simple roadmap, pricing, and how we can launch this week.",
      chips: [
        { label: 'What happens on the 1:1 call?', q: 'action_call_info' },
        { label: '← Change Topic', q: '__menu__' },
      ],
    },
    {
      keywords: ['topic_saas_b2b', 'b2b', 'saas', 'case', 'study', 'studies', 'portal', 'enterprise', 'fintech', 'dashboard', 'software', 'platform', 'app', 'store', 'ecommerce', 'shop', 'shopify', 'wholesale', 'inventory', 'billing'],
      answer:
        "We engineer multi-tenant SaaS MVPs, FinTech underwriting portals (42% faster turnaround), and B2B/e-commerce ordering suites (+68% self-serve orders) with RBAC & Stripe/Razorpay billing.",
      callBtn: true,
      waDirect:
        "Hi Devlok Avenue! I chatted with Devi.ai about:\n• Solution: Custom SaaS Product / B2B Portal\n• Interest: Multi-tenant UI/UX, RBAC, billing & analytics\n\nCan we schedule a 1:1 call or live demo?",
      chips: [
        { label: 'What happens on the 1:1 call?', q: 'action_call_info' },
        { label: '← Change Topic', q: '__menu__' },
      ],
    },
    {
      keywords: ['topic_custom_ai', 'ai', 'bot', 'chatbot', 'agent', 'rag', 'copilot', 'llm', 'gpt', 'automate', 'automation', 'assistant', 'voice', 'smart'],
      answer:
        "We build domain-scoped RAG AI chatbots (like me!), AI lead qualifiers, and multi-agent workflows trained strictly on your business data with WhatsApp handoff.",
      callBtn: true,
      waDirect:
        "Hi Devlok Avenue! I chatted with Devi.ai about:\n• Solution: Custom AI Chatbot / Workflow Automation\n• Goal: Automate customer replies & lead qualification on my site/WhatsApp\n\nPlease share how we can set this up!",
      chips: [
        { label: 'What happens on the 1:1 call?', q: 'action_call_info' },
        { label: '← Change Topic', q: '__menu__' },
      ],
    },
    {
      keywords: ['topic_integrations', 'integration', 'integrations', 'api', 'webhook', 'crm', 'n8n', 'zapier', 'make', 'razorpay', 'stripe', 'payment', 'connect', 'sync', 'hubspot', 'zoho'],
      answer:
        "We eliminate manual data entry by connecting WhatsApp Business API, Razorpay/Stripe, HubSpot/Zoho CRM, and n8n/Make/Zapier pipelines seamlessly.",
      callBtn: true,
      waDirect:
        "Hi Devlok Avenue! I chatted with Devi.ai about:\n• Service: API, Webhook, Payment & CRM Integrations\n• Goal: Connect WhatsApp, Razorpay/Stripe, or CRM workflows\n\nLet's discuss my current stack and timeline.",
      chips: [
        { label: 'What happens on the 1:1 call?', q: 'action_call_info' },
        { label: '← Change Topic', q: '__menu__' },
      ],
    },
    {
      keywords: ['topic_seo_redesign', 'seo', 'geo', 'llms', 'video', 'reels', 'youtube', 'instagram', 'social', 'marketing', 'google', 'rank', 'traffic', 'leads', 'customers', 'growth', 'ads', 'promote'],
      answer:
        "We upgrade UI/UX for higher conversions, optimize Technical SEO + Schema + GEO (llms.txt) for Google & AI search, and craft high-retention Reels & ad creatives.",
      callBtn: true,
      waDirect:
        "Hi Devlok Avenue! I chatted with Devi.ai about:\n• Service: Website Redesign, Technical SEO & GEO (llms.txt)\n• Goal: Upgrade UI/UX conversions and Google + AI search visibility\n\nCould you share an audit or quote?",
      chips: [
        { label: 'What happens on the 1:1 call?', q: 'action_call_info' },
        { label: '← Change Topic', q: '__menu__' },
      ],
    },

    // --- STAGE 3: DIRECT CONVERSION & INFO ---
    {
      keywords: ['action_book_call', '1:1', 'call', 'demo', 'book', 'schedule', 'contact', 'email', 'mail', 'phone', 'whatsapp', 'number', 'order', 'hire', 'quote', 'price', 'pricing', 'cost', 'how much', 'budget', 'fee', 'charges', 'package', 'packages'],
      answer:
        "Let's get you started! We tailor pricing to your exact scope so you only pay for what you need. Tap below to book a free 15-minute 1:1 call (+919131685929) or get a same-day quote on WhatsApp.",
      callBtn: true,
      waDirect:
        "Hi Devlok Avenue! I'd like to book a free 15-minute 1:1 discovery call via Devi.ai.\n• Preferred topic: Project roadmap, timeline & pricing\n\nWhat time slots work today or tomorrow?",
      chips: [
        { label: 'What happens on the call?', q: 'action_call_info' },
        { label: '← Start Over', q: '__menu__' },
      ],
    },
    {
      keywords: ['action_call_info', 'what happens'],
      answer:
        "In 15 minutes, we listen to your goals, map the simplest zero-jargon roadmap, and give you exact pricing and launch timelines. Zero obligation!",
      callBtn: true,
      waDirect:
        "Hi Devlok Avenue! I'm ready to book my free 15-minute 1:1 discovery call.\n• Goal: Discuss project scope, timeline & quote\n\nPlease share your available slots!",
      chips: [{ label: '← Start Over', q: '__menu__' }],
    },
    {
      keywords: ['founder', 'owner', 'sagar', 'soni', 'about', 'who', '2017', 'since', 'service', 'services', 'social', 'youtube', 'instagram', 'facebook', 'contra', 'location', 'international', 'global'],
      answer:
        "Devlok Avenue (est. 2017, led by Sagar Soni) serves both local (India) and international clients worldwide across Brand Design, Websites, SaaS, Custom AI & Integrations.",
      callBtn: true,
      waDirect:
        "Hi Devlok Avenue! I'm reaching out via Devi.ai to discuss a new creative/digital project. What's the best time for a quick chat?",
      chips: [{ label: '← Start Over', q: '__menu__' }],
    },
  ];

  const welcomeInlineOpts = [
    { label: 'Starting a new company', q: 'I am starting a new company' },
    { label: 'Already established', q: 'We are an already established business' },
    { label: 'Completely new to digital', q: 'I am completely new to digital' },
    { label: 'Done something, need an upgrade', q: 'We already built something and need an upgrade' },
  ];

  const defaultChips = [
    { label: 'Starting a New Co.', q: 'I am starting a new company' },
    { label: 'Already Established', q: 'We are an already established business' },
    { label: 'New to Digital', q: 'I am completely new to digital' },
    { label: 'Need an Upgrade', q: 'We already built something and need an upgrade' },
  ];

  const fab = document.createElement('button');
  fab.className = 'chatbot-fab';
  fab.setAttribute('aria-label', 'Ask Devi.ai');
  fab.innerHTML = `<i data-lucide="bot" style="width:18px;height:18px;"></i> Ask Devi.ai`;

  const panel = document.createElement('div');
  panel.className = 'chatbot-panel';
  panel.innerHTML = `
    <div class="chatbot-head">
      <div class="chatbot-title">
        <span class="icon-box icon-indigo" style="width:32px;height:32px;border-radius:11px;font-size:0.9rem;">
          <i data-lucide="bot" style="width:17px;height:17px;"></i>
        </span>
        <div>
          <span>Devi.ai</span>
          <span class="chatbot-sub">● Online · Devlok Avenue Strategist</span>
        </div>
      </div>
      <div style="display:flex;align-items:center;gap:6px;">
        <button class="chatbot-voice-btn" id="chatVoiceToggle" type="button" aria-label="Toggle Devi.ai Voice" title="Toggle Voice Replies">
          <i data-lucide="volume-2" style="width:15px;height:15px;"></i>
        </button>
        <button class="chatbot-close" id="chatClose" aria-label="Close Chat">
          <i data-lucide="x" style="width:16px;height:16px;"></i>
        </button>
      </div>
    </div>
    <div class="chatbot-messages" id="chatMessages"></div>
    <div class="chatbot-chips-wrap">
      <button type="button" class="chips-arrow" id="chipsPrev" aria-label="Scroll options left">
        <i data-lucide="chevron-left" style="width:14px;height:14px;"></i>
      </button>
      <div class="chatbot-chips" id="chatChips"></div>
      <button type="button" class="chips-arrow" id="chipsNext" aria-label="Scroll options right">
        <i data-lucide="chevron-right" style="width:14px;height:14px;"></i>
      </button>
    </div>
    <form class="chatbot-input-row" id="chatForm">
      <input type="text" class="chatbot-input" id="chatInput" placeholder="Ask Devi.ai anything..." autocomplete="off" />
      <button type="button" class="chatbot-mic" id="chatMic" aria-label="Speak to Devi.ai" title="Voice Input">
        <i data-lucide="mic" style="width:16px;height:16px;"></i>
      </button>
      <button type="submit" class="chatbot-send" aria-label="Send">
        <i data-lucide="send" style="width:16px;height:16px;"></i>
      </button>
    </form>
  `;

  document.body.appendChild(fab);
  document.body.appendChild(panel);
  createIcons({
    icons: { Bot, X, Send, ChevronLeft, ChevronRight, Mic, Volume2, VolumeX },
  });

  const chipsPrev = panel.querySelector('#chipsPrev');
  const chipsNext = panel.querySelector('#chipsNext');
  if (chipsPrev && chipsNext) {
    chipsPrev.addEventListener('click', () => {
      panel.querySelector('#chatChips').scrollBy({ left: -140, behavior: 'smooth' });
    });
    chipsNext.addEventListener('click', () => {
      panel.querySelector('#chatChips').scrollBy({ left: 140, behavior: 'smooth' });
    });
  }

  // Page-aware intriguing teaser bubble above Devi.ai button
  const path = window.location.pathname.toLowerCase();
  let teaserText = "Hey, I'm Devi.ai! New to digital or scaling a SaaS? Ask me how we launch in days!";
  if (path.includes('services')) {
    teaserText = "Hey, I'm Devi.ai — not sure which service fits? Ask me in 10 seconds →";
  } else if (path.includes('case-studies')) {
    teaserText = "Hi! I'm Devi.ai — curious how we cut FinTech turnaround by 42%? Ask me!";
  } else if (path.includes('about')) {
    teaserText = "Hey, I'm Devi.ai! 8+ years since 2017 — ask me about our global studio!";
  } else if (path.includes('contact')) {
    teaserText = "Hi, I'm Devi.ai! Want an instant quote or 1:1 call link? Tap to chat!";
  }

  const teaser = document.createElement('div');
  teaser.className = 'chatbot-teaser';
  teaser.innerHTML = `<span>${teaserText}</span><button type="button" class="chatbot-teaser-close" aria-label="Dismiss">&times;</button>`;
  document.body.appendChild(teaser);

  const hideTeaser = () => {
    teaser.classList.remove('visible');
    gsap.to(teaser, { opacity: 0, y: 8, duration: 0.25, onComplete: () => teaser.remove() });
  };

  setTimeout(() => {
    if (!panel.classList.contains('open') && document.body.contains(teaser)) {
      teaser.classList.add('visible');
      gsap.fromTo(teaser, { opacity: 0, y: 12 }, { opacity: 1, y: 0, duration: 0.5, ease: 'expo.out' });
    }
  }, 1300);

  teaser.addEventListener('click', (e) => {
    if (e.target.closest('.chatbot-teaser-close')) {
      e.stopPropagation();
      hideTeaser();
      return;
    }
    hideTeaser();
    toggleChat(true);
  });

  const chatMessages = panel.querySelector('#chatMessages');
  const chatChips = panel.querySelector('#chatChips');
  const chatInput = panel.querySelector('#chatInput');
  const chatForm = panel.querySelector('#chatForm');
  const chatClose = panel.querySelector('#chatClose');
  const chatMic = panel.querySelector('#chatMic');
  const chatVoiceToggle = panel.querySelector('#chatVoiceToggle');

  // Voice Output (SpeechSynthesis) & Voice Input (SpeechRecognition)
  let voiceEnabled = false;
  let userMuted = false;
  let isSpeaking = false;
  let isThinking = false;
  let lastSpokenText = '';
  let activeRec = null;
  let listening = false;

  const setMicLocked = (locked) => {
    if (!chatMic) return;
    chatMic.disabled = locked;
    chatMic.style.opacity = locked ? '0.45' : '1';
    chatMic.style.pointerEvents = locked ? 'none' : 'auto';
  };

  const syncVoiceIcon = () => {
    if (!chatVoiceToggle) return;
    chatVoiceToggle.classList.toggle('active', voiceEnabled && !userMuted);
    chatVoiceToggle.title = voiceEnabled && !userMuted ? 'Mute Devi.ai Voice' : 'Unmute Devi.ai Voice';
    chatVoiceToggle.setAttribute('aria-label', chatVoiceToggle.title);
    chatVoiceToggle.innerHTML = `<i data-lucide="${voiceEnabled && !userMuted ? 'volume-2' : 'volume-x'}" style="width:15px;height:15px;"></i>`;
    createIcons({ icons: { Volume2, VolumeX } });
  };
  syncVoiceIcon();

  const stopSpeech = () => {
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
    isSpeaking = false;
    setMicLocked(false);
  };

  const speakText = (text) => {
    if (!voiceEnabled || userMuted || !('speechSynthesis' in window)) return;
    try {
      if (activeRec) {
        try { activeRec.abort(); } catch (_) {}
      }
      window.speechSynthesis.cancel();
      const clean = text.replace(/[\n•→]+/g, '. ').replace(/\s+/g, ' ').trim();
      if (!clean) return;
      lastSpokenText = clean.toLowerCase();
      isSpeaking = true;
      setMicLocked(true);

      const utter = new SpeechSynthesisUtterance(clean);
      utter.rate = 1.0;
      utter.pitch = 1.02;
      const voices = window.speechSynthesis.getVoices();
      const preferred = voices.find((v) => /en/i.test(v.lang) && /female|samantha|karen|google/i.test(v.name));
      if (preferred) utter.voice = preferred;
      utter.onstart = () => {
        isSpeaking = true;
        setMicLocked(true);
        if (activeRec) {
          try { activeRec.abort(); } catch (_) {}
        }
      };
      utter.onend = () => {
        setTimeout(() => {
          isSpeaking = false;
          setMicLocked(false);
        }, 350);
      };
      utter.onerror = () => {
        isSpeaking = false;
        setMicLocked(false);
      };
      window.speechSynthesis.speak(utter);
    } catch (_) {
      isSpeaking = false;
      setMicLocked(false);
    }
  };

  if (chatVoiceToggle) {
    chatVoiceToggle.addEventListener('click', () => {
      if (voiceEnabled && !userMuted) {
        voiceEnabled = false;
        userMuted = true;
        stopSpeech();
      } else {
        voiceEnabled = true;
        userMuted = false;
      }
      syncVoiceIcon();
    });
  }

  const isEchoOfBot = (transcript) => {
    if (!lastSpokenText) return false;
    const t = transcript.toLowerCase().trim();
    if (t.length < 4) return true;
    if (lastSpokenText.includes(t)) return true;
    const words = t.split(/\s+/).filter((w) => w.length > 2);
    if (words.length === 0) return false;
    const matches = words.filter((w) => lastSpokenText.includes(w)).length;
    return matches / words.length >= 0.7;
  };

  const SpeechRec = window.SpeechRecognition || window.webkitSpeechRecognition;
  if (chatMic && SpeechRec) {
    let silenceTimer = null;
    let finalTranscript = '';
    let latestTranscript = '';

    const resetMicUI = () => {
      clearTimeout(silenceTimer);
      silenceTimer = null;
      listening = false;
      activeRec = null;
      chatMic.classList.remove('is-listening');
      chatInput.placeholder = 'Ask Devi.ai anything...';
    };

    const finalizeSpeech = () => {
      const text = (latestTranscript || finalTranscript).trim();
      if (activeRec) {
        try {
          activeRec.stop();
        } catch (_) {}
      }
      resetMicUI();
      chatInput.value = '';
      if (text && !isSpeaking && !isEchoOfBot(text)) {
        if (!userMuted) {
          voiceEnabled = true;
          syncVoiceIcon();
        }
        handleQuery(text);
      }
    };

    chatMic.addEventListener('click', () => {
      if (isThinking || isSpeaking) return;

      if (listening && activeRec) {
        finalizeSpeech();
        return;
      }

      stopSpeech();
      finalTranscript = '';
      latestTranscript = '';

      setTimeout(() => {
        const rec = new SpeechRec();
        rec.lang = 'en-IN';
        rec.continuous = true;
        rec.interimResults = true;
        rec.maxAlternatives = 1;
        activeRec = rec;

        rec.onstart = () => {
          listening = true;
          chatMic.classList.add('is-listening');
          chatInput.placeholder = 'Listening... speak your full question';
        };

        rec.onresult = (e) => {
          if (isSpeaking) return;
          let interim = '';
          let rebuiltFinal = '';
          for (let i = 0; i < e.results.length; i++) {
            const part = e.results[i][0]?.transcript || '';
            if (e.results[i].isFinal) {
              rebuiltFinal += part + ' ';
            } else {
              interim += part;
            }
          }
          finalTranscript = rebuiltFinal.trim();
          latestTranscript = (finalTranscript + ' ' + interim).trim();
          if (latestTranscript && !isEchoOfBot(latestTranscript)) {
            chatInput.value = latestTranscript;
          }

          clearTimeout(silenceTimer);
          silenceTimer = setTimeout(() => {
            if (listening) finalizeSpeech();
          }, 2000);
        };

        rec.onerror = () => resetMicUI();
        rec.onend = () => {
          if (listening) {
            clearTimeout(silenceTimer);
            silenceTimer = setTimeout(() => {
              finalizeSpeech();
            }, 600);
          } else {
            resetMicUI();
          }
        };

        try {
          rec.start();
        } catch (_) {
          resetMicUI();
        }
      }, 180);
    });
  } else if (chatMic) {
    chatMic.style.display = 'none';
  }

  const renderChips = (chips) => {
    chatChips.innerHTML = '';
    chips.forEach((c) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'chat-chip';
      btn.textContent = c.label;
      btn.addEventListener('click', () => handleQuery(c.q, c.label));
      chatChips.appendChild(btn);
    });
  };

  renderChips(defaultChips);

  const toggleChat = (forceOpen) => {
    const isOpen = typeof forceOpen === 'boolean' ? forceOpen : !panel.classList.contains('open');
    panel.classList.toggle('open', isOpen);
    if (isOpen) {
      if (document.body.contains(teaser)) hideTeaser();
      gsap.fromTo(panel, { y: 16, opacity: 0, scale: 0.96 }, { y: 0, opacity: 1, scale: 1, duration: 0.35, ease: 'expo.out' });
      if (window.matchMedia('(pointer: fine)').matches) {
        chatInput.focus();
      }
    } else if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
  };

  fab.addEventListener('click', () => toggleChat());
  chatClose.addEventListener('click', () => toggleChat(false));

  const appendMsg = (text, sender, waQuery = null, inlineOpts = null, callBtn = false) => {
    const div = document.createElement('div');
    div.className = `chat-msg ${sender}`;
    div.textContent = text;
    if (inlineOpts && inlineOpts.length > 0) {
      const optsWrap = document.createElement('div');
      optsWrap.className = 'chat-inline-opts';
      inlineOpts.forEach((opt) => {
        const b = document.createElement('button');
        b.type = 'button';
        b.className = 'chat-inline-btn';
        b.textContent = opt.label;
        b.addEventListener('click', () => handleQuery(opt.q, opt.label));
        optsWrap.appendChild(b);
      });
      div.appendChild(optsWrap);
    }
    if (callBtn || waQuery) {
      const actionsWrap = document.createElement('div');
      actionsWrap.style.marginTop = '6px';
      if (callBtn) {
        const callLink = document.createElement('a');
        callLink.className = 'chat-call-btn';
        callLink.href = 'tel:+919131685929';
        callLink.textContent = 'Book 1:1 Call (+919131685929)';
        actionsWrap.appendChild(callLink);
      }
      if (waQuery) {
        const link = document.createElement('a');
        link.className = 'chat-wa-btn';
        link.href = `https://wa.me/919131685929?text=${encodeURIComponent(waQuery)}`;
        link.target = '_blank';
        link.rel = 'noopener noreferrer';
        link.textContent = 'Get Quote on WhatsApp →';
        actionsWrap.appendChild(link);
      }
      div.appendChild(actionsWrap);
    }
    chatMessages.appendChild(div);
    chatMessages.scrollTop = chatMessages.scrollHeight;
  };

  // Initial welcome message asking user's current status with clickable options
  appendMsg(
    "Hey there! I'm Devi.ai, your digital strategist at Devlok Avenue (Since 2017). Where are you at right now so I can guide you best?",
    'bot',
    null,
    welcomeInlineOpts
  );

  const appendThinking = () => {
    const div = document.createElement('div');
    div.className = 'chat-msg bot chat-thinking';
    div.innerHTML = `
      <svg class="chat-crystal" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <defs>
          <linearGradient id="crystalGrad" x1="0" y1="0" x2="24" y2="24" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stop-color="#7c3aed"/>
            <stop offset="100%" stop-color="#06b6d4"/>
          </linearGradient>
        </defs>
        <path d="M12 2L19 9L12 22L5 9L12 2Z" fill="url(#crystalGrad)" fill-opacity="0.88" stroke="#ffffff" stroke-width="1"/>
        <path d="M12 2L12 22M5 9H19" stroke="rgba(255,255,255,0.65)" stroke-width="0.9"/>
      </svg>
      <span class="typing-dots" aria-label="Thinking"><span></span><span></span><span></span></span>
    `;
    chatMessages.appendChild(div);
    chatMessages.scrollTop = chatMessages.scrollHeight;
    return div;
  };

  const handleQuery = (raw, displayLabel = null) => {
    const query = raw.trim();
    if (!query) return;

    if (query === '__menu__') {
      appendMsg('Start Over', 'user');
      const thinkingEl = appendThinking();
      setTimeout(() => {
        thinkingEl.remove();
        appendMsg('Where are you at right now? Pick an option below:', 'bot', null, welcomeInlineOpts);
        renderChips(defaultChips);
      }, 500);
      return;
    }

    appendMsg(displayLabel || query, 'user');
    isThinking = true;
    setMicLocked(true);
    const thinkingEl = appendThinking();

    const findBestMatch = (text) => {
      const lower = text.toLowerCase();
      const tokens = lower.replace(/[^a-z0-9\s:]/g, ' ').split(/\s+/).filter((w) => w.length >= 2);
      let best = null;
      let bestScore = 0;

      knowledgeBase.forEach((entry) => {
        let score = 0;
        entry.keywords.forEach((kw) => {
          if (lower.includes(kw)) {
            score += kw.includes(' ') ? 5 : 3;
          } else if (kw.length >= 4) {
            const stem = kw.slice(0, 4);
            if (tokens.some((t) => t.startsWith(stem) || (t.length >= 4 && kw.startsWith(t.slice(0, 4))))) {
              score += 2;
            }
          }
        });
        if (score > bestScore) {
          bestScore = score;
          best = entry;
        }
      });

      return bestScore >= 2 ? best : null;
    };

    const match = findBestMatch(query);

    setTimeout(() => {
      thinkingEl.remove();
      isThinking = false;
      if (!voiceEnabled || userMuted) setMicLocked(false);
      if (match) {
        appendMsg(
          match.answer,
          'bot',
          match.waDirect || null,
          match.inlineOpts || null,
          Boolean(match.callBtn)
        );
        speakText(match.answer);
        renderChips(match.chips || defaultChips);
      } else {
        const fallbackMsg = `Ooh, great question about "${query}"! I'm trained on Devlok Avenue's core services, so I'll hand this straight to my human team for the exact answer. Tap below to send "${query}" directly to our WhatsApp:`;
        appendMsg(
          fallbackMsg,
          'bot',
          `Hi Devlok Avenue! I asked Devi.ai a specific question on your website:\n• Question: "${query}"\n\nCould your team help me with this?`,
          null,
          true
        );
        speakText(fallbackMsg);
        renderChips([
          { label: '← Start Over', q: '__menu__' },
        ]);
      }
    }, 500);
  };

  chatForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const val = chatInput.value;
    chatInput.value = '';
    handleQuery(val);
  });

  // 8. FAQ Accordion
  document.querySelectorAll('.faq-trigger').forEach((btn) => {
    btn.addEventListener('click', () => {
      const item = btn.closest('.faq-item');
      if (!item) return;
      const isOpen = item.classList.contains('open');
      document.querySelectorAll('.faq-item').forEach((el) => el.classList.remove('open'));
      if (!isOpen) item.classList.add('open');
    });
  });
});
