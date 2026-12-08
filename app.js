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

  // 7. Devi.ai — Consultative Service Pitch -> Ask to Connect -> Positive Confirmation -> WhatsApp/Call
  let pendingConnectTopic = null;

  const knowledgeBase = [
    // --- STAGE 1: QUALIFY STATUS ---
    {
      keywords: ['starting a new company', 'new company', 'new startup'],
      topicName: 'New Company Launch',
      answer:
        "Love that energy! For a new company, we help you launch with a Brand Identity & Logo Kit, a High-Converting Website, or our Complete Starter Pack (Domain + Logo + Website + WhatsApp). Which one fits what you're building?",
      inlineOpts: [
        { label: 'Brand Identity & Logo Kit', q: 'topic_brand_logo' },
        { label: 'First Business Website', q: 'topic_first_website' },
        { label: 'Complete Starter Launch Pack', q: 'topic_starter_pack' },
      ],
      chips: [
        { label: 'Browse All Services', q: 'action_browse_services' },
        { label: '← Change Status', q: '__menu__' },
      ],
    },
    {
      keywords: ['already established', 'established'],
      topicName: 'Scaling an Established Business',
      answer:
        "Awesome! For established businesses, we build SaaS & B2B portals, Custom AI chatbots, API/CRM integrations, and SEO/UI upgrades. Which area would you like to explore?",
      inlineOpts: [
        { label: 'SaaS Product or B2B Client Portal', q: 'topic_saas_b2b' },
        { label: 'Custom AI Assistant & Automation', q: 'topic_custom_ai' },
        { label: 'API, Webhook & CRM Integrations', q: 'topic_integrations' },
        { label: 'Website Redesign & SEO/GEO', q: 'topic_seo_redesign' },
      ],
      chips: [
        { label: 'Browse All Services', q: 'action_browse_services' },
        { label: '← Change Status', q: '__menu__' },
      ],
    },
    {
      keywords: ['already built something', 'need an upgrade', 'upgrade', 'redesign'],
      topicName: 'Website & System Upgrade',
      answer:
        "Smart move! We can modernize your UI/UX, boost Google & AI search visibility (SEO/GEO), or add a Custom AI chatbot and CRM integrations. Which upgrade sounds closest to what you need?",
      inlineOpts: [
        { label: 'UI/UX & Modern Website Redesign', q: 'topic_seo_redesign' },
        { label: 'Add Custom AI Chatbot or Automation', q: 'topic_custom_ai' },
        { label: 'Connect CRM, WhatsApp & Payments', q: 'topic_integrations' },
      ],
      chips: [
        { label: 'Browse All Services', q: 'action_browse_services' },
        { label: '← Change Status', q: '__menu__' },
      ],
    },
    {
      keywords: ['new to digital', 'scratch', 'never done', 'start from zero', 'completely new', 'beginner', 'get started', 'help me start', 'how can you help'],
      topicName: 'Digital Starter Pack (Domain + Logo + AI-Ready Website)',
      askConnect: true,
      pageLink: { label: 'Browse Services →', href: 'services.html' },
      answer:
        "We make getting started effortless! We can set up your Complete Digital Starter Pack — custom logo, mobile-first AI-ready website, domain, and Google + AI Search (GEO) visibility in 5–7 days, or you can browse our Services page to see what's trending. Do you want to connect with our team to get started?",
      chips: [
        { label: 'Yes, connect me', q: 'Yes, please connect me with your team' },
        { label: 'What is trending?', q: 'What is trending in the industry right now?' },
        { label: '← Change Status', q: '__menu__' },
      ],
    },

    // --- STAGE 2: PITCH SPECIFIC SERVICE + ASK TO CONNECT ---
    {
      keywords: ['topic_brand_logo', 'brand identity', 'logo', 'graphic', 'branding', 'poster', 'banner', 'flyer', 'packaging', 'deck', 'pitch', 'design', 'creative', 'illustrator', 'photoshop', 'figma'],
      topicName: 'Brand Identity & Logo Design',
      askConnect: true,
      pageLink: { label: 'Browse Design Services →', href: 'services.html' },
      answer:
        "Our Brand Identity & Graphic Design service covers custom logo systems, color palettes, brand guidelines, pitch decks, and social creatives built for instant recall. You can also explore more on our Services page. Do you want to connect with our team about branding?",
      chips: [
        { label: 'Yes, connect me', q: 'Yes, please connect me with your team' },
        { label: 'See Other Services', q: 'action_browse_services' },
        { label: '← Change Topic', q: '__menu__' },
      ],
    },
    {
      keywords: ['topic_first_website', 'first business website', 'website', 'web', 'site', 'landing', 'page', 'domain', 'hosting', 'html', 'frontend', 'portfolio', 'corporate'],
      topicName: 'High-Converting Business Website',
      askConnect: true,
      pageLink: { label: 'Browse Web Services →', href: 'services.html' },
      answer:
        "We build Apple-smooth, mobile-first websites with GSAP animations, Technical SEO, and direct lead funnels — tailored to convert visitors from day one. Feel free to browse our Services page for packages. Would you like to connect with our team to discuss your website?",
      chips: [
        { label: 'Yes, connect me', q: 'Yes, please connect me with your team' },
        { label: 'See Other Services', q: 'action_browse_services' },
        { label: '← Change Topic', q: '__menu__' },
      ],
    },
    {
      keywords: ['topic_starter_pack', 'starter pack', 'provide', 'need to start', 'how fast', 'timeline', 'launch', 'days', 'weeks', 'time', 'long', 'start', 'begin', 'process', 'steps'],
      topicName: 'Complete Digital Starter Pack',
      askConnect: true,
      pageLink: { label: 'See Starter Roadmap →', href: 'services.html' },
      answer:
        "All you need is your business name and what you sell — we handle domain, logo, modern website, and Google + AI Search (GEO) setup, usually launching in 5–7 days! You can check the full roadmap on our Services page. Do you want to connect with our team to kick this off?",
      chips: [
        { label: 'Yes, connect me', q: 'Yes, please connect me with your team' },
        { label: '← Change Topic', q: '__menu__' },
      ],
    },
    {
      keywords: ['trending', 'trend', 'trends', '2026', 'latest', 'future', 'modern', 'industry'],
      topicName: '2026 Trending AI, GEO & SaaS Solutions',
      askConnect: true,
      pageLink: { label: 'Explore Modern Services →', href: 'services.html' },
      answer:
        "Right now, the biggest industry trends we build for are: (1) Autonomous AI Agents & Voice/RAG Copilots, (2) Generative Engine Optimization (GEO / llms.txt) so ChatGPT, Gemini & Perplexity recommend your brand, and (3) Motion-first, Apple-smooth SaaS & Web experiences with CRM automation. Would you like to connect with our team to bring these trends to your business?",
      chips: [
        { label: 'Yes, connect me', q: 'Yes, please connect me with your team' },
        { label: 'Browse Case Studies', q: 'topic_saas_b2b' },
        { label: '← Change Topic', q: '__menu__' },
      ],
    },
    {
      keywords: ['topic_saas_b2b', 'b2b', 'saas', 'case', 'study', 'studies', 'portal', 'enterprise', 'fintech', 'dashboard', 'software', 'platform', 'app', 'store', 'ecommerce', 'shop', 'shopify', 'wholesale', 'inventory', 'billing'],
      topicName: 'Custom SaaS Product / B2B Portal',
      askConnect: true,
      pageLink: { label: 'View B2B & SaaS Case Studies →', href: 'case-studies.html' },
      answer:
        "We engineer multi-tenant SaaS MVPs, FinTech underwriting portals (42% faster turnaround), and B2B/e-commerce ordering suites (+68% self-serve orders) with RBAC & Stripe/Razorpay billing. You can inspect our Case Studies page for examples. Would you like to connect with our team to scope yours?",
      chips: [
        { label: 'Yes, connect me', q: 'Yes, please connect me with your team' },
        { label: '← Change Topic', q: '__menu__' },
      ],
    },
    {
      keywords: ['topic_custom_ai', 'ai', 'bot', 'chatbot', 'agent', 'rag', 'copilot', 'llm', 'gpt', 'automate', 'automation', 'assistant', 'voice', 'smart'],
      topicName: 'Custom AI Chatbot / Workflow Automation',
      askConnect: true,
      pageLink: { label: 'Browse AI Services →', href: 'services.html' },
      answer:
        "We build domain-scoped RAG AI chatbots (like me!), AI lead qualifiers, and multi-agent workflows trained on your business data with clean WhatsApp handoffs. Check out our Services page for more AI capabilities. Do you want to connect with our team to build an AI tool?",
      chips: [
        { label: 'Yes, connect me', q: 'Yes, please connect me with your team' },
        { label: '← Change Topic', q: '__menu__' },
      ],
    },
    {
      keywords: ['topic_integrations', 'integration', 'integrations', 'api', 'webhook', 'crm', 'n8n', 'zapier', 'make', 'razorpay', 'stripe', 'payment', 'connect', 'sync', 'hubspot', 'zoho'],
      topicName: 'API, Webhook, Payment & CRM Integrations',
      askConnect: true,
      pageLink: { label: 'Browse Integrations →', href: 'services.html' },
      answer:
        "We eliminate manual work by connecting WhatsApp Business API, Razorpay/Stripe payments, HubSpot/Zoho CRM, and n8n/Make/Zapier pipelines seamlessly. You can browse our Services page to see our full stack. Want to connect with our team about your integration?",
      chips: [
        { label: 'Yes, connect me', q: 'Yes, please connect me with your team' },
        { label: '← Change Topic', q: '__menu__' },
      ],
    },
    {
      keywords: ['topic_seo_redesign', 'seo', 'geo', 'llms', 'video', 'reels', 'youtube', 'instagram', 'social', 'marketing', 'google', 'rank', 'traffic', 'leads', 'customers', 'growth', 'ads', 'promote'],
      topicName: 'Website Redesign, Technical SEO & GEO',
      askConnect: true,
      pageLink: { label: 'Browse Growth Services →', href: 'services.html' },
      answer:
        "We upgrade UI/UX for higher conversions, optimize Technical SEO + Schema + GEO (llms.txt) for Google & AI search, and produce high-retention Reels & ad creatives. Browse our Services page for details. Do you want to connect with our team to grow your traffic?",
      chips: [
        { label: 'Yes, connect me', q: 'Yes, please connect me with your team' },
        { label: '← Change Topic', q: '__menu__' },
      ],
    },

    // --- BROWSE SERVICES ---
    {
      keywords: ['action_browse_services', 'service', 'services', 'offer', 'what do you do'],
      topicName: 'Devlok Avenue Services',
      askConnect: true,
      pageLink: { label: 'Open Services Page →', href: 'services.html' },
      answer:
        "Since 2017, we offer 3 core pillars: (1) Brand Identity, UI/UX & Video, (2) Websites, E-Commerce & SaaS Portals, and (3) Custom AI Tools, CRM Integrations & SEO/GEO. You can browse everything on our Services page! Would you like to connect with our team to pick the right fit?",
      chips: [
        { label: 'Yes, connect me', q: 'Yes, please connect me with your team' },
        { label: '← Start Over', q: '__menu__' },
      ],
    },

    // --- EXPLICIT CONTACT / PRICING REQUEST ---
    {
      keywords: ['action_book_call', '1:1', 'call', 'demo', 'book', 'schedule', 'contact', 'email', 'mail', 'phone', 'whatsapp', 'number', 'order', 'hire', 'quote', 'price', 'pricing', 'cost', 'how much', 'budget', 'fee', 'charges', 'package', 'packages'],
      topicName: 'Project Quote & 1:1 Discovery Call',
      answer:
        "We tailor pricing to your exact scope so you only pay for what you need! Tap below to connect with our team on WhatsApp or book a free 15-minute 1:1 discovery call (+919131685929).",
      callBtn: true,
      waDirect:
        "Hi Devlok Avenue! I'd like to connect with your team via Devi.ai.\n• Looking for: Custom quote, timeline & 1:1 discovery call\n\nWhat time works today or tomorrow?",
      chips: [
        { label: 'What happens on the call?', q: 'action_call_info' },
        { label: '← Start Over', q: '__menu__' },
      ],
    },
    {
      keywords: ['action_call_info', 'what happens'],
      topicName: '1:1 Discovery Call',
      askConnect: true,
      answer:
        "In 15 minutes, we listen to your goals, map the simplest zero-jargon roadmap, and give you exact pricing and timelines — zero obligation. Would you like to connect with our team now?",
      chips: [
        { label: 'Yes, connect me', q: 'Yes, please connect me with your team' },
        { label: '← Start Over', q: '__menu__' },
      ],
    },
    {
      keywords: ['founder', 'owner', 'sagar', 'soni', 'about', 'who', '2017', 'since', 'location', 'international', 'global'],
      topicName: 'Devlok Avenue Studio',
      askConnect: true,
      pageLink: { label: 'Read About Us →', href: 'about.html' },
      answer:
        "Devlok Avenue (est. 2017, led by Sagar Soni) serves both local (India) and international clients worldwide across Brand Design, Websites, SaaS, Custom AI & Integrations. Would you like to connect with our team?",
      chips: [
        { label: 'Yes, connect me', q: 'Yes, please connect me with your team' },
        { label: '← Start Over', q: '__menu__' },
      ],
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
  panel.className = 'chatbot-panel mode-voice';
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
        <button class="chatbot-voice-btn" id="chatVoiceToggle" type="button" aria-label="Toggle Devi.ai Voice" title="Mute/Unmute Voice">
          <i data-lucide="volume-2" style="width:15px;height:15px;"></i>
        </button>
        <button class="chatbot-close" id="chatClose" aria-label="Close Chat">
          <i data-lucide="x" style="width:16px;height:16px;"></i>
        </button>
      </div>
    </div>
    <div class="chatbot-tabs" role="tablist">
      <button type="button" class="chatbot-tab active" data-mode="voice" role="tab" aria-selected="true">
        <i data-lucide="mic" style="width:14px;height:14px;"></i> Voice
      </button>
      <button type="button" class="chatbot-tab" data-mode="text" role="tab" aria-selected="false">
        <i data-lucide="message-square" style="width:14px;height:14px;"></i> Text
      </button>
    </div>
    <div class="voice-stage" id="voiceStage">
      <div class="voice-orb-wrap" id="voiceOrbWrap">
        <span class="voice-wave-ring"></span>
        <span class="voice-wave-ring ring-2"></span>
        <button type="button" class="voice-orb" id="voiceOrbBtn" aria-label="Tap to Speak">
          <i data-lucide="mic" style="width:24px;height:24px;"></i>
        </button>
      </div>
      <div class="voice-bars" aria-hidden="true"><span></span><span></span><span></span><span></span><span></span></div>
      <div class="voice-status-text" id="voiceStatusText">Tap mic to speak</div>
      <button type="button" class="voice-hint" id="voiceHintBtn">Ask: "How can I get started?"</button>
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
      <input type="text" class="chatbot-input" id="chatInput" placeholder='Ask: "How can I get started?"' autocomplete="off" />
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
    icons: { Bot, X, Send, ChevronLeft, ChevronRight, Mic, MessageSquare, Volume2, VolumeX },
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
  const voiceOrbWrap = panel.querySelector('#voiceOrbWrap');
  const voiceOrbBtn = panel.querySelector('#voiceOrbBtn');
  const voiceStatusText = panel.querySelector('#voiceStatusText');
  const voiceHintBtn = panel.querySelector('#voiceHintBtn');
  const modeTabs = panel.querySelectorAll('.chatbot-tab');

  let chatMode = 'voice'; // Default to Voice mode on open

  const defaultHintPool = [
    { text: 'How can I get started?', q: 'How can I get started?' },
    { text: 'What is trending in 2026?', q: 'What is trending in the industry right now?' },
    { text: 'Can you build a SaaS or B2B portal?', q: 'topic_saas_b2b' },
    { text: 'Tell me about Custom AI & Agents', q: 'topic_custom_ai' },
  ];
  let hintPool = defaultHintPool;
  let hintIdx = 0;

  const applyHint = () => {
    const item = hintPool[hintIdx % hintPool.length] || defaultHintPool[0];
    if (voiceHintBtn) {
      voiceHintBtn.textContent = `Ask: "${item.text}"`;
      voiceHintBtn.dataset.q = item.q;
      voiceHintBtn.dataset.label = item.text;
    }
    if (chatInput && typeof listening !== 'undefined' && !listening) {
      chatInput.placeholder = `Ask: "${item.text}"`;
    }
  };

  const setHintPool = (nextPool) => {
    hintPool = Array.isArray(nextPool) && nextPool.length > 0 ? nextPool : defaultHintPool;
    hintIdx = 0;
    applyHint();
  };

  const optToHint = (opt) => {
    if (!opt || !opt.label) return null;
    if (opt.q === '__menu__') return { text: 'Start over', q: '__menu__' };
    if (opt.q === 'action_browse_services') return { text: 'What services do you offer?', q: 'action_browse_services' };
    if (opt.q === 'action_call_info') return { text: 'What happens on the 1:1 call?', q: 'action_call_info' };
    if (opt.q === 'action_whatsapp' || /yes,?\s*connect/i.test(opt.label)) {
      return { text: 'Yes, connect me with your team', q: 'Yes, please connect me with your team' };
    }
    return { text: opt.label.replace(/^←\s*|\s*→$/g, '').trim(), q: opt.q };
  };

  if (voiceHintBtn) {
    voiceHintBtn.addEventListener('click', () => {
      handleQuery(
        voiceHintBtn.dataset.q || 'How can I get started?',
        voiceHintBtn.dataset.label || 'How can I get started?'
      );
    });
  }

  setInterval(() => {
    if (!panel.classList.contains('open') || hintPool.length <= 1) return;
    hintIdx = (hintIdx + 1) % hintPool.length;
    applyHint();
  }, 3000);

  // Voice Output (EasyVoice Kokoro-82M via Cloudflare Worker + Browser Neural Fallback) & Voice Input
  const EASYVOICE_ENDPOINT = 'https://devi-tts.sagar-soni-may1998.workers.dev';
  const EASYVOICE_MODEL = 'kokoro-82m';
  const EASYVOICE_VOICE = 'af_aoede';

  const isIOS = /iPad|iPhone|iPod/i.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
  const isSafari = /^((?!chrome|android).)*safari/i.test(navigator.userAgent) || isIOS;
  const ttsAudio = new Audio();
  ttsAudio.preload = 'auto';
  const ttsAudioCache = new Map();
  let ttsAbortCtrl = null;
  let iosSpeechUnlocked = false;
  const unlockIOSSpeech = () => {
    if (iosSpeechUnlocked) return;
    iosSpeechUnlocked = true;
    try {
      // Unlock HTML5 Audio on iOS Safari within user gesture
      ttsAudio.src = 'data:audio/wav;base64,UklGRigAAABXQVZFZm10IBIAAAABAAEARKwAAIhYAQACABAAAABkYXRhAgAAAAEA';
      const p = ttsAudio.play();
      if (p && typeof p.then === 'function') {
        p.then(() => {
          ttsAudio.pause();
          ttsAudio.currentTime = 0;
        }).catch(() => {});
      }
    } catch (_) {}
    if ('speechSynthesis' in window) {
      try {
        const warm = new SpeechSynthesisUtterance(' ');
        warm.volume = 0;
        warm.rate = 10;
        window.speechSynthesis.speak(warm);
      } catch (_) {}
    }
  };

  let voiceEnabled = true;
  let userMuted = false;
  let voiceSessionActive = false;
  let isSpeaking = false;
  let isThinking = false;
  let lastSpokenText = '';
  let activeRec = null;
  let listening = false;
  let startListening = () => {};

  const setMicLocked = (locked) => {
    [chatMic, voiceOrbBtn].forEach((btn) => {
      if (!btn) return;
      btn.disabled = locked;
      btn.style.opacity = locked ? '0.55' : '1';
      btn.style.pointerEvents = locked ? 'none' : 'auto';
    });
  };

  const setVoiceStageState = (state, label) => {
    if (!voiceOrbWrap || !voiceStatusText) return;
    voiceOrbWrap.classList.remove('is-listening', 'is-speaking');
    if (state === 'listening') voiceOrbWrap.classList.add('is-listening');
    if (state === 'speaking') voiceOrbWrap.classList.add('is-speaking');
    voiceStatusText.textContent = label;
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

  // Free Natural/Neural Voice Selection (Chrome/Edge Online Natural, macOS Enhanced/Premium, Google Voices)
  let cachedVoices = [];
  const loadVoices = () => {
    if ('speechSynthesis' in window) {
      cachedVoices = window.speechSynthesis.getVoices() || [];
    }
  };
  loadVoices();
  if ('speechSynthesis' in window && 'onvoiceschanged' in window.speechSynthesis) {
    window.speechSynthesis.onvoiceschanged = loadVoices;
  }

  const pickNaturalVoice = () => {
    loadVoices();
    const isMaleVoice = (v) =>
      /\b(male|man|boy|madhur|hemant|rishi|prabhat|neel|arjun|kalidas|ravi|david|mark|daniel|alex|fred|george|james|oliver|thomas|arthur|ryan|liam|guy|andrew|brian|eric|christopher|steffan|aaron|nick|tom|rory|william|mitchell|conner|connor|sam|lee|gordon|evan|nathan|malcolm|eddy|reed|grandpa|rocko|ralph|bruce|davis|jason|tony|brandon|jacob|sean)\b/i.test(
        v.name
      ) || /-(hid|hie|ene|end|gbd|gbb|tpd|iom|iol|tpf)-/i.test(v.name);

    const isFemaleName = (v) =>
      /\b(female|woman|girl|ava|emma|aria|jenny|neerja|sonia|veena|libby|hazel|susan|zira|eva|samantha|karen|serena|zoe|allison|victoria|nicky|heera|aditi|raveena|kavya|ananya|tessa|moira|fiona|natasha|clara|phoebe|maisie|michelle|ana|claire|siri|kate|stephanie|martha|ellen|vicki|agnes|kathy|princess|flo|shelley|grandma|isha|priya|joanna|salli|kimberly|kendra|amy|google us english|google uk english female)\b/i.test(
        v.name
      ) || /-(hia|hic|ena|enc|sfg|iob|tpc|gba|gbc)-/i.test(v.name);

    const nonMaleEn = cachedVoices.filter((v) => /^en/i.test(v.lang) && !isMaleVoice(v));
    const femalePool = nonMaleEn.filter((v) => isFemaleName(v) || (/google/i.test(v.name) && !/male/i.test(v.name)));
    const pool =
      femalePool.length > 0
        ? femalePool
        : nonMaleEn.length > 0
          ? nonMaleEn
          : cachedVoices.filter((v) => /^en/i.test(v.lang) && !isMaleVoice(v));
    if (pool.length === 0) return null;

    const scoreVoice = (v) => {
      const n = `${v.name} ${v.lang}`.toLowerCase();
      let s = 0;
      // Flagship studio-grade Neural / Multilingual / Premium female models
      if (/multilingual/.test(n) && /natural|neural|online/.test(n)) s += 240;
      if (/natural|neural|online|wavenet|studio/.test(n)) s += 180;
      if (/premium|siri/.test(n)) s += 160;
      if (/enhanced/.test(n)) s += 135;
      if (!v.localService) s += 85;
      if (/\b(ava|emma|aria|jenny)\b/.test(n)) s += 130;
      if (/\b(neerja|sonia|libby|natasha|clara|zira|hazel)\b/.test(n)) s += 115;
      if (/\b(veena|zoe|samantha|allison|serena|karen|nicky|kate)\b/.test(n)) s += 95;
      if (/google uk english female|google us english|google english/.test(n)) s += 100;
      if (/^en[-_]in$/i.test(v.lang)) s += 35;
      if (isFemaleName(v)) s += 150;
      if (/google/.test(n)) s += 25;
      if (isMaleVoice(v)) s -= 900;
      if (/espeak|compact|albert|bad news|bahh|bells|boing|bubbles|cellos|deranged|good news|hysterical|junior|organ|trinoids|whisper|zarvox/.test(n)) s -= 250;
      return s;
    };

    return [...pool].sort((a, b) => scoreVoice(b) - scoreVoice(a))[0];
  };

  let speechToken = 0;
  let speechWatchdog = null;
  const stopSpeech = () => {
    speechToken++;
    clearTimeout(speechWatchdog);
    speechWatchdog = null;
    if (ttsAbortCtrl) {
      try { ttsAbortCtrl.abort(); } catch (_) {}
      ttsAbortCtrl = null;
    }
    try {
      ttsAudio.pause();
      ttsAudio.currentTime = 0;
    } catch (_) {}
    if ('speechSynthesis' in window && (window.speechSynthesis.speaking || window.speechSynthesis.pending)) {
      window.speechSynthesis.cancel();
    }
    isSpeaking = false;
    setMicLocked(false);
  };

  const formatForSpeech = (text) => {
    return text
      .replace(/Devi\.ai/gi, 'Devi A I')
      .replace(/\bllms\.txt\b/gi, 'L L M S dot text')
      .replace(/\b1\s*:\s*1\b/g, 'one-on-one')
      .replace(/\b24\/7\b/g, 'twenty-four seven')
      .replace(/\+?91[\s-]?91316[\s-]?85929\b/g, 'plus 9 1, 9 1 3 1 6, 8 5 9 2 9')
      .replace(/\b(\d+)\s*[–-]\s*(\d+)\b/g, '$1 to $2')
      .replace(/\b(\d+)\+/g, '$1 plus')
      .replace(/\b2017\b/g, 'twenty seventeen')
      .replace(/\b2026\b/g, 'twenty twenty-six')
      .replace(/\bSaaS\b/g, 'Sass')
      .replace(/\bB2B\b/g, 'B to B')
      .replace(/\bUI\/UX\b/gi, 'U I and U X')
      .replace(/\bSEO\/GEO\b/gi, 'S E O and G E O')
      .replace(/\bAPI\/CRM\b/gi, 'A P I and C R M')
      .replace(/\bSEO\b/g, 'S E O')
      .replace(/\bGEO\b/g, 'G E O')
      .replace(/\bCRM\b/g, 'C R M')
      .replace(/\bAPI\b/g, 'A P I')
      .replace(/\bRAG\b/g, 'rag')
      .replace(/\bRBAC\b/g, 'role-based access control')
      .replace(/\bMVP\b/g, 'M V P')
      .replace(/\bn8n\b/gi, 'n 8 n')
      .replace(/([a-zA-Z])\/([a-zA-Z])/g, '$1 or $2')
      .replace(/&/g, ' and ')
      .replace(/[\n•→]+/g, '. ')
      .replace(/\s+/g, ' ')
      .trim();
  };

  const splitSpeechChunks = (text) => {
    if (!isIOS || text.length <= 165) return [text];
    const parts = text.match(/[^.!?]+[.!?]*/g) || [text];
    const chunks = [];
    let current = '';
    parts.forEach((p) => {
      const trimmed = p.trim();
      if (!trimmed) return;
      if ((current + ' ' + trimmed).trim().length <= 165) {
        current = (current + ' ' + trimmed).trim();
      } else {
        if (current) chunks.push(current);
        current = trimmed;
      }
    });
    if (current) chunks.push(current);
    return chunks.length > 0 ? chunks : [text];
  };

  const finishSpeechTurn = (currentToken) => {
    clearTimeout(speechWatchdog);
    // Wait 650ms for speaker reverb tail to clear before re-opening the mic
    setTimeout(() => {
      if (currentToken === speechToken) {
        isSpeaking = false;
        setMicLocked(false);
        setVoiceStageState('idle', 'Tap mic to speak');
        if (!isIOS && voiceSessionActive && chatMode === 'voice' && !userMuted && panel.classList.contains('open') && !listening) {
          startListening(true);
        }
      }
    }, 650);
  };

  const speakWithBrowserTTS = (clean, currentToken) => {
    if (currentToken !== speechToken || !('speechSynthesis' in window)) {
      isSpeaking = false;
      setMicLocked(false);
      return;
    }
    try {
      const wasBusy = window.speechSynthesis.speaking || window.speechSynthesis.pending;
      if (wasBusy) window.speechSynthesis.cancel();

      const voice = pickNaturalVoice();
      const isNeural = voice && /natural|neural|online|premium|enhanced|multilingual|siri/i.test(voice.name);
      const chunks = splitSpeechChunks(clean);

      const speakChunk = (idx) => {
        if (currentToken !== speechToken) return;
        if (idx >= chunks.length) {
          finishSpeechTurn(currentToken);
          return;
        }

        const utter = new SpeechSynthesisUtterance(chunks[idx]);
        utter.lang = voice ? voice.lang : 'en-US';
        if (voice) utter.voice = voice;
        utter.rate = 1.0;
        utter.pitch = isNeural ? 1.02 : (voice ? 1.08 : 1.14);
        utter.volume = 0.98;

        utter.onstart = () => {
          if (currentToken !== speechToken) return;
          isSpeaking = true;
          setMicLocked(false);
          setVoiceStageState('speaking', 'Devi.ai is speaking... (tap mic to interrupt)');
          if (activeRec) {
            listening = false;
            try { activeRec.abort(); } catch (_) {}
            activeRec = null;
          }
        };
        utter.onend = () => {
          if (currentToken !== speechToken) return;
          speakChunk(idx + 1);
        };
        utter.onerror = () => {
          if (currentToken === speechToken) {
            clearTimeout(speechWatchdog);
            isSpeaking = false;
            setMicLocked(false);
            setVoiceStageState('idle', 'Tap mic to speak');
          }
        };
        window.speechSynthesis.speak(utter);
      };

      if (isIOS && wasBusy) {
        setTimeout(() => speakChunk(0), 60);
      } else {
        speakChunk(0);
      }
    } catch (_) {
      clearTimeout(speechWatchdog);
      isSpeaking = false;
      setMicLocked(false);
    }
  };

  const speakText = async (text) => {
    if (!voiceEnabled || userMuted) return;
    // Stop recognition while TTS plays through laptop/phone speakers to prevent self-listening
    if (activeRec) {
      listening = false;
      try { activeRec.abort(); } catch (_) {}
      activeRec = null;
    }
    if (ttsAbortCtrl) {
      try { ttsAbortCtrl.abort(); } catch (_) {}
      ttsAbortCtrl = null;
    }
    try {
      ttsAudio.pause();
      ttsAudio.currentTime = 0;
    } catch (_) {}

    const clean = formatForSpeech(text);
    if (!clean) return;

    lastSpokenText = clean.toLowerCase();
    isSpeaking = true;
    setMicLocked(false);

    const currentToken = ++speechToken;
    clearTimeout(speechWatchdog);
    speechWatchdog = setTimeout(() => {
      if (currentToken === speechToken && isSpeaking) {
        isSpeaking = false;
        setMicLocked(false);
        setVoiceStageState('idle', 'Tap mic to speak');
      }
    }, Math.max(10000, clean.length * 110));

    try {
      let audioUrl = ttsAudioCache.get(clean);
      if (!audioUrl) {
        ttsAbortCtrl = new AbortController();
        const res = await fetch(EASYVOICE_ENDPOINT, {
          method: 'POST',
          signal: ttsAbortCtrl.signal,
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            model: EASYVOICE_MODEL,
            voice: EASYVOICE_VOICE,
            input: clean,
          }),
        });
        if (!res.ok) throw new Error(`EasyVoice HTTP ${res.status}`);
        const blob = await res.blob();
        audioUrl = URL.createObjectURL(blob);
        ttsAudioCache.set(clean, audioUrl);
      }

      if (currentToken !== speechToken) return;
      ttsAudio.src = audioUrl;
      ttsAudio.onplay = () => {
        if (currentToken !== speechToken) return;
        isSpeaking = true;
        setMicLocked(false);
        setVoiceStageState('speaking', 'Devi.ai is speaking... (tap mic to interrupt)');
        if (activeRec) {
          listening = false;
          try { activeRec.abort(); } catch (_) {}
          activeRec = null;
        }
      };
      ttsAudio.onended = () => {
        if (currentToken === speechToken) {
          finishSpeechTurn(currentToken);
        }
      };
      ttsAudio.onerror = () => {
        if (currentToken === speechToken) {
          speakWithBrowserTTS(clean, currentToken);
        }
      };
      await ttsAudio.play();
    } catch (err) {
      if (currentToken !== speechToken || err?.name === 'AbortError') return;
      speakWithBrowserTTS(clean, currentToken);
    }
  };

  if (chatVoiceToggle) {
    chatVoiceToggle.addEventListener('click', () => {
      if (voiceEnabled && !userMuted) {
        voiceEnabled = false;
        userMuted = true;
        voiceSessionActive = false;
        stopSpeech();
      } else {
        voiceEnabled = true;
        userMuted = false;
      }
      syncVoiceIcon();
    });
  }

  const normalizeSpeech = (s) => s.toLowerCase().replace(/[^a-z0-9\s]/g, ' ').replace(/\s+/g, ' ').trim();

  const isEchoOfBot = (transcript, duringSpeech = false) => {
    if (!lastSpokenText) return false;
    const normT = normalizeSpeech(transcript);
    const normBot = normalizeSpeech(lastSpokenText);
    if (!normT) return false;
    // Direct substring echo while Devi.ai is actively speaking (catches 2-4 word speaker bleed)
    if (duringSpeech && normT.length >= 6 && normBot.includes(normT)) return true;
    const words = normT.split(' ').filter((w) => w.length > 0);
    if (words.length < (duringSpeech ? 2 : 5)) return false;
    const matches = words.filter((w) => w.length > 2 && normBot.includes(w)).length;
    return matches / words.length >= (duringSpeech ? 0.65 : 0.8);
  };

  const isInterruptOnlyCommand = (text) => {
    const norm = normalizeSpeech(text);
    return /^(stop|wait|hold on|pause|quiet|shut up|cancel|excuse me|hey devi|devi)$/.test(norm);
  };

  const isNoiseOrFiller = (text, confidence = 1, isFinal = false) => {
    const norm = normalizeSpeech(text);
    if (!norm) return true;
    // Reject low-confidence final transcripts caused by ambient noise
    if (isFinal && typeof confidence === 'number' && confidence > 0 && confidence < 0.55) return true;
    // Reject single filler sounds / coughs / ambient pops
    if (/^(uh|um|ah|hm|hmm|mhm|er|oh|eh)+$/.test(norm)) return true;
    return false;
  };

  const isValidBargeIn = (text, confidence, isFinal) => {
    if (isNoiseOrFiller(text, confidence, isFinal)) return false;
    if (isEchoOfBot(text, true)) return false;
    const norm = normalizeSpeech(text);
    if (/\b(stop|wait|hold on|pause|quiet|cancel|next|skip|devi|excuse me|yes|no)\b/.test(norm)) return true;
    const words = norm.split(' ').filter((w) => w.length >= 2);
    return words.length >= 2 && norm.length >= 6;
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
      applyHint();
      if (!isSpeaking && !isThinking) {
        setVoiceStageState('idle', 'Tap mic to speak');
      }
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
      if (!text || isNoiseOrFiller(text, 1, false) || isEchoOfBot(text, isSpeaking)) return;
      if (isInterruptOnlyCommand(text)) {
        stopSpeech();
        voiceSessionActive = true;
        setVoiceStageState('listening', 'Listening... ask your next question');
        startListening(true);
        return;
      }
      stopSpeech();
      if (!userMuted) {
        voiceEnabled = true;
        syncVoiceIcon();
      }
      handleQuery(text);
    };

    startListening = (immediate = false) => {
      if (listening || isThinking || isSpeaking || !panel.classList.contains('open')) return;
      finalTranscript = '';
      latestTranscript = '';

      const launchRec = () => {
        if (listening || isThinking || isSpeaking || !panel.classList.contains('open')) return;
        const rec = new SpeechRec();
        const navLang = navigator.language || '';
        rec.lang = isSafari && !/^en[-_]in$/i.test(navLang) ? (navLang.startsWith('en') ? navLang : 'en-US') : 'en-IN';
        rec.continuous = !isIOS;
        rec.interimResults = true;
        rec.maxAlternatives = 1;
        activeRec = rec;

        rec.onstart = () => {
          if (isSpeaking) {
            try { rec.abort(); } catch (_) {}
            return;
          }
          listening = true;
          chatMic.classList.add('is-listening');
          chatInput.placeholder = 'Listening... speak your command';
          setVoiceStageState('listening', 'Listening... speak your question');
        };

        rec.onaudiostart = () => {
          if (listening && !latestTranscript) {
            setVoiceStageState('listening', 'Listening... go ahead');
          }
        };

        rec.onresult = (e) => {
          if (isSpeaking) return;
          let interim = '';
          let rebuiltFinal = '';
          let lastConfidence = 1;
          let lastIsFinal = false;

          for (let i = 0; i < e.results.length; i++) {
            const res = e.results[i];
            const part = res[0]?.transcript || '';
            const conf = res[0]?.confidence;
            lastConfidence = typeof conf === 'number' ? conf : 1;
            lastIsFinal = Boolean(res.isFinal);

            if (res.isFinal) {
              if (!isNoiseOrFiller(part, lastConfidence, true) && !isEchoOfBot(part, false)) {
                rebuiltFinal += part + ' ';
              }
            } else {
              interim += part;
            }
          }

          finalTranscript = rebuiltFinal.trim();
          const candidate = (finalTranscript + ' ' + interim).trim();
          if (isNoiseOrFiller(candidate, lastConfidence, lastIsFinal) || isEchoOfBot(candidate, false)) {
            return;
          }

          latestTranscript = candidate;
          if (latestTranscript) {
            chatInput.value = latestTranscript;
            setVoiceStageState('listening', `“${latestTranscript}”`);
          }

          clearTimeout(silenceTimer);
          silenceTimer = setTimeout(() => {
            if (listening) finalizeSpeech();
          }, isSafari ? 1150 : 1500);
        };

        rec.onerror = (ev) => {
          const err = ev?.error || '';
          resetMicUI();
          if (err === 'not-allowed' || err === 'service-not-allowed') {
            setVoiceStageState('idle', 'Allow microphone access in Safari Settings');
          } else if (err === 'no-speech') {
            setVoiceStageState('idle', "Didn't catch that — tap mic to speak");
          }
        };
        rec.onend = () => {
          if (listening) {
            clearTimeout(silenceTimer);
            const pendingText = (latestTranscript || finalTranscript).trim();
            if (pendingText && !isNoiseOrFiller(pendingText, 1, false) && !isEchoOfBot(pendingText, isSpeaking)) {
              silenceTimer = setTimeout(() => {
                finalizeSpeech();
              }, isSafari ? 120 : 450);
            } else {
              resetMicUI();
              if (!isIOS && voiceSessionActive && chatMode === 'voice' && !userMuted && !isThinking && panel.classList.contains('open')) {
                startListening(true);
              }
            }
          } else {
            resetMicUI();
          }
        };

        try {
          rec.start();
        } catch (_) {
          resetMicUI();
        }
      };

      if (immediate) {
        launchRec();
      } else {
        setTimeout(launchRec, 280);
      }
    };

    const handleMicTap = () => {
      unlockIOSSpeech();
      if (isThinking) return;
      if (isSpeaking) {
        stopSpeech();
        voiceSessionActive = true;
        startListening(false);
        return;
      }
      if (listening && activeRec) {
        finalizeSpeech();
        return;
      }
      voiceSessionActive = true;
      startListening(true);
    };

    chatMic.addEventListener('click', handleMicTap);
    if (voiceOrbBtn) voiceOrbBtn.addEventListener('click', handleMicTap);
  } else {
    if (chatMic) chatMic.style.display = 'none';
    if (voiceStatusText) voiceStatusText.textContent = 'Voice input unavailable in this browser — use Text tab';
  }

  // Mode Tab Switching (Voice / Text)
  const setChatMode = (mode) => {
    chatMode = mode;
    panel.classList.toggle('mode-voice', mode === 'voice');
    modeTabs.forEach((tab) => {
      const active = tab.dataset.mode === mode;
      tab.classList.toggle('active', active);
      tab.setAttribute('aria-selected', active ? 'true' : 'false');
    });
    if (mode === 'text') {
      voiceSessionActive = false;
      if (activeRec) {
        try { activeRec.abort(); } catch (_) {}
      }
      stopSpeech();
      if (window.matchMedia('(pointer: fine)').matches) {
        chatInput.focus();
      }
    } else if (panel.classList.contains('open')) {
      voiceSessionActive = true;
      if (!userMuted) {
        voiceEnabled = true;
        syncVoiceIcon();
      }
      startListening(true);
    }
  };

  modeTabs.forEach((tab) => {
    tab.addEventListener('click', () => setChatMode(tab.dataset.mode || 'voice'));
  });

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
      unlockIOSSpeech();
      if (document.body.contains(teaser)) hideTeaser();
      gsap.fromTo(panel, { y: 16, opacity: 0, scale: 0.96 }, { y: 0, opacity: 1, scale: 1, duration: 0.35, ease: 'expo.out' });
      applyHint();
      setChatMode('voice'); // Start in Voice Mode immediately on opening
    } else {
      voiceSessionActive = false;
      if (activeRec) {
        try { activeRec.abort(); } catch (_) {}
      }
      stopSpeech();
    }
  };

  fab.addEventListener('click', () => toggleChat());
  chatClose.addEventListener('click', () => toggleChat(false));

  const appendMsg = (text, sender, waQuery = null, inlineOpts = null, callBtn = false, pageLink = null) => {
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
    if (pageLink) {
      const pWrap = document.createElement('div');
      pWrap.style.marginTop = '8px';
      const pBtn = document.createElement('a');
      pBtn.className = 'chat-inline-btn';
      pBtn.style.display = 'inline-block';
      pBtn.href = pageLink.href;
      pBtn.textContent = pageLink.label;
      pWrap.appendChild(pBtn);
      div.appendChild(pWrap);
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
        link.textContent = 'Book a free 1:1 call';
        actionsWrap.appendChild(link);
      }
      div.appendChild(actionsWrap);
    }
    chatMessages.appendChild(div);
    chatMessages.scrollTop = chatMessages.scrollHeight;
  };

  // Initial welcome message asking user's current status with clickable options
  appendMsg(
    "Hello and welcome! I'm Devi.ai, your friendly digital strategist at Devlok Avenue (Since 2017). I'd love to help you today — where are you at right now?",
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
    unlockIOSSpeech();
    const query = raw.trim();
    if (!query) return;

    stopSpeech();
    if (activeRec) {
      listening = false;
      try { activeRec.abort(); } catch (_) {}
      activeRec = null;
    }

    if (query === '__menu__') {
      appendMsg('Start Over', 'user');
      const thinkingEl = appendThinking();
      setTimeout(() => {
        thinkingEl.remove();
        appendMsg('Where are you at right now? Pick an option below:', 'bot', null, welcomeInlineOpts);
        renderChips(defaultChips);
        setHintPool(defaultHintPool);
      }, 500);
      return;
    }

    appendMsg(displayLabel || query, 'user');
    isThinking = true;
    setMicLocked(true);
    setVoiceStageState('idle', 'Devi.ai is thinking...');
    const thinkingEl = appendThinking();

    const isPositiveConfirm = (text) => {
      const l = text.toLowerCase().trim();
      return /\b(yes|yeah|yep|yup|sure|ok|okay|please|connect|definitely|absolutely|go ahead|let'?s do it|interested|sounds good|of course|why not|ready|haan|ha|ji|bilkul|theek hai|chalo)\b/i.test(l);
    };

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

    const positiveReply =
      (pendingConnectTopic && isPositiveConfirm(query)) ||
      /^yes,?\s*please connect me/i.test(query);
    const match = positiveReply ? null : findBestMatch(query);

    const pendingTopicForRedirect = pendingConnectTopic || 'getting started with Devlok Avenue';
    if (positiveReply) {
      pendingConnectTopic = null;
      const waText = `Hi Devlok Avenue! I chatted with Devi.ai and would like to connect with your team about:\n• Topic: ${pendingTopicForRedirect}\n\nPlease share next steps and pricing!`;
      const waUrl = `https://wa.me/919131685929?text=${encodeURIComponent(waText)}`;
      if (isIOS) {
        window.location.href = waUrl;
      } else {
        const waWin = window.open(waUrl, '_blank', 'noopener,noreferrer');
        if (!waWin || waWin.closed || typeof waWin.closed === 'undefined') {
          window.location.href = waUrl;
        }
      }
    }

    setTimeout(() => {
      thinkingEl.remove();
      isThinking = false;
      if (!voiceEnabled || userMuted) setMicLocked(false);

      if (positiveReply) {
        const waText = `Hi Devlok Avenue! I chatted with Devi.ai and would like to connect with your team about:\n• Topic: ${pendingTopicForRedirect}\n\nPlease share next steps and pricing!`;
        const msg = `Awesome! Taking you to WhatsApp now so you can connect with our team about ${pendingTopicForRedirect} right away:`;
        appendMsg(
          msg,
          'bot',
          waText,
          null,
          true
        );
        speakText(msg);
        renderChips([{ label: '← Start Over', q: '__menu__' }]);
        setHintPool([
          { text: 'What happens on the 1:1 call?', q: 'action_call_info' },
          { text: 'What is trending in 2026?', q: 'What is trending in the industry right now?' },
          { text: 'Start over', q: '__menu__' },
        ]);
      } else if (match) {
        if (match.askConnect || match.topicName) {
          pendingConnectTopic = match.topicName || 'your project';
        } else {
          pendingConnectTopic = null;
        }
        const waMsg =
          match.waDirect ||
          `Hi Devlok Avenue! I chatted with Devi.ai about ${match.topicName || query} and would like to connect with your team.`;
        appendMsg(
          match.answer,
          'bot',
          waMsg,
          match.inlineOpts || null,
          Boolean(match.callBtn),
          match.pageLink || null
        );
        speakText(match.answer);
        renderChips(match.chips || defaultChips);
        const contextualHints = [];
        if (match.askConnect) {
          contextualHints.push({ text: 'Yes, connect me with your team', q: 'Yes, please connect me with your team' });
          contextualHints.push({ text: 'What happens on the 1:1 call?', q: 'action_call_info' });
        }
        (match.inlineOpts || []).forEach((o) => {
          const h = optToHint(o);
          if (h && !contextualHints.some((x) => x.text === h.text)) contextualHints.push(h);
        });
        (match.chips || []).forEach((c) => {
          const h = optToHint(c);
          if (h && h.q !== '__menu__' && !contextualHints.some((x) => x.text === h.text)) contextualHints.push(h);
        });
        if (contextualHints.length < 2) {
          contextualHints.push({ text: 'What is trending in 2026?', q: 'What is trending in the industry right now?' });
        }
        setHintPool(contextualHints);
      } else {
        pendingConnectTopic = query;
        const fallbackMsg = `Thank you for asking about "${query}"! I'd be glad to have our team help you with this personally. Would you like to browse our Services page first, or may I connect you with our team directly?`;
        const fallbackWa = `Hi Devlok Avenue! I asked Devi.ai about "${query}" and would like to connect with your team.`;
        appendMsg(
          fallbackMsg,
          'bot',
          fallbackWa,
          [
            { label: 'Yes, connect me on WhatsApp', q: 'Yes, please connect me with your team' },
            { label: 'Browse Services →', q: 'action_browse_services' },
          ],
          false
        );
        speakText(fallbackMsg);
        renderChips([
          { label: 'Yes, connect me', q: 'Yes, please connect me with your team' },
          { label: '← Start Over', q: '__menu__' },
        ]);
        setHintPool([
          { text: 'Yes, connect me with your team', q: 'Yes, please connect me with your team' },
          { text: 'What happens on the 1:1 call?', q: 'action_call_info' },
          { text: 'What services do you offer?', q: 'action_browse_services' },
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
