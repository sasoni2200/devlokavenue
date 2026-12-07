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
} from 'lucide';

gsap.registerPlugin(ScrollTrigger);

document.addEventListener('DOMContentLoaded', () => {
  // 0. Apple-Smooth Lenis Smooth Scroll synced with GSAP ScrollTrigger
  const lenis = new Lenis({
    duration: 1.15,
    easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
    smoothWheel: true,
    wheelMultiplier: 0.95,
  });

  lenis.on('scroll', ScrollTrigger.update);
  gsap.ticker.add((time) => {
    lenis.raf(time * 1000);
  });
  gsap.ticker.lagSmoothing(0);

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
  revealGroups.forEach((selector) => {
    const container = document.querySelector(selector);
    if (!container) return;
    gsap.from(container.children, {
      y: 30,
      opacity: 0,
      scale: 0.98,
      duration: 0.85,
      stagger: 0.09,
      ease: 'expo.out',
      scrollTrigger: {
        trigger: container,
        start: 'top 98%',
        once: true,
      },
    });
  });

  document.querySelectorAll('.reveal-up').forEach((el) => {
    gsap.from(el, {
      y: 20,
      opacity: 0,
      duration: 0.7,
      ease: 'expo.out',
      scrollTrigger: {
        trigger: el,
        start: 'top 98%',
        once: true,
      },
    });
  });

  window.addEventListener('load', () => ScrollTrigger.refresh());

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
        const rx = ((e.clientY - r.top) / r.height - 0.5) * -6;
        const ry = ((e.clientX - r.left) / r.width - 0.5) * 6;
        gsap.to(card, {
          rotateX: rx,
          rotateY: ry,
          transformPerspective: 900,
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

  // 7. Floating Website-Scoped Chatbot with Status Onboarding, Deep-Dive Chips & WhatsApp Fallback
  const knowledgeBase = [
    {
      keywords: ['starting a new company', 'new company', 'new startup'],
      answer:
        'Exciting! Launching strong matters. What do you need first for your new company?',
      inlineOpts: [
        { label: 'Brand Identity & Logo', q: 'Tell me about Brand Identity and Logo design' },
        { label: 'First Business Website', q: 'Tell me about Websites and Branding' },
        { label: 'Complete Starter Launch Pack', q: 'What is included in a starter launch?' },
        { label: 'Book Free 1:1 Launch Call', q: 'I want to book a free 1:1 launch call' },
      ],
      chips: [
        { label: 'Brand & Logo', q: 'Tell me about Brand Identity and Logo design' },
        { label: 'First Website', q: 'Tell me about Websites and Branding' },
        { label: 'Book 1:1 Call', q: 'I want to book a free 1:1 launch call' },
        { label: '← Start Over', q: '__menu__' },
      ],
    },
    {
      keywords: ['already established', 'established'],
      answer:
        'Great! Established businesses usually partner with us to scale, modernize, or automate. Which area is your top priority?',
      inlineOpts: [
        { label: 'SaaS Product or B2B Portal', q: 'Tell me about SaaS & B2B portals' },
        { label: 'Custom AI Tools & Chatbots', q: 'Tell me about Custom AI tools and agents' },
        { label: 'API, Webhook & CRM Integrations', q: 'Tell me about API and CRM integrations' },
        { label: 'Book 1:1 Strategy Call', q: 'I want to book a free 1:1 strategy call' },
      ],
      chips: [
        { label: 'SaaS & B2B', q: 'Tell me about SaaS & B2B portals' },
        { label: 'Custom AI', q: 'Tell me about Custom AI tools and agents' },
        { label: 'Integrations', q: 'Tell me about API and CRM integrations' },
        { label: '← Start Over', q: '__menu__' },
      ],
    },
    {
      keywords: ['already built something', 'need an upgrade', 'upgrade', 'redesign'],
      answer:
        "Got it — let's level up what you already have! What needs an upgrade right now?",
      inlineOpts: [
        { label: 'UI/UX & Modern Website Redesign', q: 'Tell me about Websites and Branding' },
        { label: 'Speed, Technical SEO & GEO (llms.txt)', q: 'Tell me about SEO and GEO optimization' },
        { label: 'Add AI Chatbot or Automation', q: 'Tell me about Custom AI tools and agents' },
        { label: 'Book Free 1:1 Audit Call', q: 'I want to book a free 1:1 audit call' },
      ],
      chips: [
        { label: 'UI/UX Redesign', q: 'Tell me about Websites and Branding' },
        { label: 'SEO & GEO', q: 'Tell me about SEO and GEO optimization' },
        { label: 'Add AI / Automation', q: 'Tell me about Custom AI tools and agents' },
        { label: '← Start Over', q: '__menu__' },
      ],
    },
    {
      keywords: ['new to digital', 'scratch', 'never done', 'start from zero', 'completely new', 'beginner'],
      answer:
        "You're in safe hands — zero tech jargon here. We handle domain setup, logo, website, WhatsApp ordering, and Google visibility end-to-end. What would you like to know?",
      inlineOpts: [
        { label: 'What do I need to start?', q: 'What do I need to provide to get started?' },
        { label: 'How fast can we launch?', q: 'How fast can my first website go live?' },
        { label: 'Book Free 1:1 Starter Call', q: 'I want to book a free 1:1 starter call' },
      ],
      chips: [
        { label: 'What do I need?', q: 'What do I need to provide to get started?' },
        { label: 'Timeline & Launch', q: 'How fast can my first website go live?' },
        { label: 'Book 1:1 Call', q: 'I want to book a free 1:1 starter call' },
        { label: '← Start Over', q: '__menu__' },
      ],
    },
    {
      keywords: ['provide', 'need to start', 'how fast', 'timeline', 'launch', 'starter launch'],
      answer:
        'Just share your business name, what you sell, and your contact number on a 15-min 1:1 call. Most starter websites & brand kits launch within days!',
      chips: [
        { label: 'Book Free 1:1 Call', q: 'I want to book a free 1:1 call' },
        { label: 'Explore Services', q: 'What services do you offer?' },
        { label: '← Start Over', q: '__menu__' },
      ],
    },
    {
      keywords: ['service', 'services', 'offer', 'explore'],
      answer:
        'Since 2017, Devlok Avenue offers full-stack solutions across 3 pillars: Brand/UI/UX/Video, Web/E-Commerce/SaaS, and Custom AI Tools, Integrations & SEO.',
      chips: [
        { label: 'SaaS & B2B Portals', q: 'Tell me about SaaS & B2B portals' },
        { label: 'Custom AI & Agents', q: 'Tell me about Custom AI tools and agents' },
        { label: 'Websites & Branding', q: 'Tell me about Websites and Branding' },
        { label: 'API & CRM Integrations', q: 'Tell me about API and CRM integrations' },
        { label: '← Start Over', q: '__menu__' },
      ],
    },
    {
      keywords: ['ai', 'bot', 'agent', 'rag', 'copilot'],
      answer:
        'We build domain-scoped RAG chatbots, AI lead-qualification copilots, and multi-agent workflow centers trained strictly on your business data.',
      chips: [
        { label: 'AI Chatbot for My Site', q: 'How does an AI chatbot for my website work?' },
        { label: 'WhatsApp AI Automation', q: 'Can you connect AI to WhatsApp?' },
        { label: 'Book AI Discovery Call', q: 'I want to book a 1:1 call for Custom AI' },
        { label: '← Start Over', q: '__menu__' },
      ],
    },
    {
      keywords: ['integration', 'integrations', 'api', 'webhook', 'crm', 'n8n', 'zapier', 'razorpay', 'stripe', 'connect ai'],
      answer:
        'We integrate WhatsApp Business API, Razorpay/Stripe payments, HubSpot/Zoho CRM, n8n/Make/Zapier automations, and custom REST/GraphQL pipelines.',
      chips: [
        { label: 'Book Integration Call', q: 'I want to book a 1:1 call for Integrations' },
        { label: 'See B2B Case Studies', q: 'Tell me about B2B & SaaS case studies' },
        { label: '← Start Over', q: '__menu__' },
      ],
    },
    {
      keywords: ['b2b', 'saas', 'case', 'study', 'studies', 'portal', 'enterprise', 'fintech', 'dashboard', 'white-label'],
      answer:
        'We engineer multi-tenant SaaS MVPs, FinTech underwriting portals, B2B wholesale ordering suites, and white-label analytics platforms with RBAC and billing.',
      chips: [
        { label: 'FinTech & CRM Systems', q: 'What FinTech and CRM systems have you built?' },
        { label: 'Request Live Demo', q: 'I want to request a live demo or 1:1 call' },
        { label: '← Start Over', q: '__menu__' },
      ],
    },
    {
      keywords: ['fintech', 'crm systems', 'built'],
      answer:
        'Our anonymized case studies include an underwriting portal that cut loan turnaround by 42%, an omnichannel B2B ordering suite (+68% self-serve orders), and an automated WhatsApp CRM.',
      chips: [
        { label: 'Book 1:1 Call', q: 'I want to book a free 1:1 call' },
        { label: '← Start Over', q: '__menu__' },
      ],
    },
    {
      keywords: ['design', 'logo', 'graphic', 'website', 'web', 'video', 'edit', 'social', 'branding', 'seo', 'geo'],
      answer:
        'We craft brand guidelines, Figma design systems, Apple-smooth GSAP + Lenis websites, high-retention Reels/YouTube edits, and technical SEO + GEO (llms.txt).',
      chips: [
        { label: 'New to Digital?', q: 'I am completely new to digital' },
        { label: 'Book Free 1:1 Call', q: 'I want to book a free 1:1 call' },
        { label: '← Start Over', q: '__menu__' },
      ],
    },
    {
      keywords: ['founder', 'owner', 'sagar', 'soni', 'about', 'who', '2017', 'since'],
      answer:
        'Devlok Avenue (est. 2017 in Champa, Chhattisgarh) is founded and led by Sagar Soni, overseeing brand design, web engineering, B2B/SaaS solutions, and creative direction.',
      chips: [
        { label: 'Explore Services', q: 'What services do you offer?' },
        { label: 'Book 1:1 Call', q: 'I want to book a free 1:1 call' },
        { label: '← Start Over', q: '__menu__' },
      ],
    },
    {
      keywords: ['1:1', 'call', 'demo', 'book', 'schedule', 'contact', 'email', 'mail', 'phone', 'whatsapp', 'number', 'order', 'hire', 'quote', 'price', 'pricing'],
      answer:
        'Book a free 15-minute 1:1 discovery call at +919131685929, message us on WhatsApp (+919131685929), or email devlokavenue@gmail.com for a custom quote.',
      waDirect: true,
      chips: [
        { label: 'What happens on the call?', q: 'What happens on the 1:1 discovery call?' },
        { label: 'Explore Services', q: 'What services do you offer?' },
        { label: '← Start Over', q: '__menu__' },
      ],
    },
    {
      keywords: ['what happens'],
      answer:
        'On the 15-minute 1:1 call, we listen to your goals, recommend the simplest roadmap (zero jargon), and share clear pricing and launch timelines.',
      waDirect: true,
      chips: [
        { label: 'New to Digital?', q: 'I am completely new to digital' },
        { label: '← Start Over', q: '__menu__' },
      ],
    },
    {
      keywords: ['social', 'youtube', 'instagram', 'facebook', 'contra', 'linkedin', 'location', 'where', 'champa', 'international', 'global', 'worldwide', 'local'],
      answer:
        'Based in India and serving both local and international clients worldwide! Follow @devlokavenue on YouTube, @devlok_av on Instagram, devlokav on Facebook, and contra.com/devlokavenue.',
      chips: [
        { label: 'Book 1:1 Call', q: 'I want to book a free 1:1 call' },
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
  fab.setAttribute('aria-label', 'Open Devlok Avenue AI Assistant');
  fab.innerHTML = `<i data-lucide="bot" style="width:18px;height:18px;"></i> Ask AI`;

  const panel = document.createElement('div');
  panel.className = 'chatbot-panel';
  panel.innerHTML = `
    <div class="chatbot-head">
      <div class="chatbot-title">
        <span class="icon-box icon-indigo" style="width:32px;height:32px;border-radius:11px;font-size:0.9rem;">
          <i data-lucide="bot" style="width:17px;height:17px;"></i>
        </span>
        <div>
          <span>Devlok AI Assistant</span>
          <span class="chatbot-sub">● Online · Website &amp; Services</span>
        </div>
      </div>
      <button class="chatbot-close" id="chatClose" aria-label="Close Chat">
        <i data-lucide="x" style="width:16px;height:16px;"></i>
      </button>
    </div>
    <div class="chatbot-messages" id="chatMessages"></div>
    <div class="chatbot-chips" id="chatChips">
      <button type="button" class="chat-chip" data-q="What services do you offer?">Services</button>
      <button type="button" class="chat-chip" data-q="Tell me about B2B & SaaS case studies">B2B &amp; SaaS</button>
      <button type="button" class="chat-chip" data-q="Who is the founder?">About Founder</button>
      <button type="button" class="chat-chip" data-q="How can I contact or order?">Contact &amp; Order</button>
    </div>
    <form class="chatbot-input-row" id="chatForm">
      <input type="text" class="chatbot-input" id="chatInput" placeholder="Ask about Devlok Avenue..." autocomplete="off" />
      <button type="submit" class="chatbot-send" aria-label="Send">
        <i data-lucide="send" style="width:16px;height:16px;"></i>
      </button>
    </form>
  `;

  document.body.appendChild(fab);
  document.body.appendChild(panel);
  createIcons({
    icons: { Bot, X, Send },
  });

  // Page-aware intriguing teaser bubble above the AI button
  const path = window.location.pathname.toLowerCase();
  let teaserText = 'New to digital or scaling a SaaS? Ask me how we launch in days!';
  if (path.includes('services')) {
    teaserText = 'Not sure which service fits? Ask me in 10 seconds →';
  } else if (path.includes('case-studies')) {
    teaserText = 'Curious how we cut FinTech turnaround by 42%? Ask me!';
  } else if (path.includes('about')) {
    teaserText = '8+ years since 2017 — ask about our global studio & process!';
  } else if (path.includes('contact')) {
    teaserText = 'Want an instant quote or 1:1 call link? Tap to chat!';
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
      chatInput.focus();
    }
  };

  fab.addEventListener('click', () => toggleChat());
  chatClose.addEventListener('click', () => toggleChat(false));

  const appendMsg = (text, sender, waQuery = null, inlineOpts = null) => {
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
    if (waQuery) {
      const link = document.createElement('a');
      link.className = 'chat-wa-btn';
      link.href = `https://wa.me/919131685929?text=${encodeURIComponent(`Hi Devlok Avenue! ${waQuery}`)}`;
      link.target = '_blank';
      link.rel = 'noopener noreferrer';
      link.textContent = 'Send to WhatsApp (+919131685929) →';
      div.appendChild(document.createElement('br'));
      div.appendChild(link);
    }
    chatMessages.appendChild(div);
    chatMessages.scrollTop = chatMessages.scrollHeight;
  };

  // Initial welcome message asking user's current status with clickable options
  appendMsg(
    'Welcome to Devlok Avenue (Since 2017)! Where are you at right now so I can guide you best?',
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
    const thinkingEl = appendThinking();

    const lower = query.toLowerCase();
    const match = knowledgeBase.find((entry) =>
      entry.keywords.some((kw) => lower.includes(kw))
    );

    setTimeout(() => {
      thinkingEl.remove();
      if (match) {
        appendMsg(
          match.answer,
          'bot',
          match.waDirect ? 'I want to book a 1:1 discovery call.' : null,
          match.inlineOpts || null
        );
        renderChips(match.chips || defaultChips);
      } else {
        appendMsg(
          `Great question about "${query}"! I'm focused on Devlok Avenue's core website info, so our team will give you the exact answer directly. Tap below to send "${query}" straight to our WhatsApp:`,
          'bot',
          `I have a question from your website: "${query}"`
        );
        renderChips([
          { label: 'Book 1:1 Call', q: 'I want to book a free 1:1 call' },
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
});
