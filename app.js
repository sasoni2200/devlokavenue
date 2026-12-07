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

  // 7. Floating Website-Scoped Chatbot with WhatsApp Fallback
  const knowledgeBase = [
    {
      keywords: ['service', 'services', 'offer', 'design', 'logo', 'graphic', 'website', 'web', 'video', 'edit', 'social', 'marketing', 'product', 'ecommerce', 'ui', 'ux', 'seo'],
      answer:
        'Since 2017, Devlok Avenue offers full-stack agency solutions across 3 pillars: (1) Brand, UI/UX & Video Production, (2) Websites, E-Commerce & SaaS Products, and (3) Custom AI Tools, API/Webhook Integrations & SEO/Growth.',
    },
    {
      keywords: ['ai', 'bot', 'agent', 'rag', 'automation', 'integration', 'integrations', 'api', 'webhook', 'crm', 'n8n', 'zapier', 'razorpay', 'stripe'],
      answer:
        'We build custom AI tools (RAG knowledge bots, multi-agent workflows, AI lead qualifiers) and seamless integrations (WhatsApp Business API, Stripe/Razorpay, HubSpot/Zoho CRM, n8n/Make, and custom REST/GraphQL webhooks).',
    },
    {
      keywords: ['b2b', 'saas', 'case', 'study', 'studies', 'portal', 'enterprise', 'fintech', 'dashboard'],
      answer:
        'We build anonymized, NDA-protected B2B & SaaS solutions including FinTech underwriting portals, Multi-Agent AI command centers, B2B wholesale ordering suites, and white-label analytics platforms. Check our Case Studies page for details!',
    },
    {
      keywords: ['founder', 'owner', 'sagar', 'soni', 'about', 'who', '2017', 'since'],
      answer:
        'Devlok Avenue (est. 2017 in Champa, Chhattisgarh) is founded and led by Sagar Soni, overseeing brand design, web development, B2B/SaaS solutions, and creative direction.',
    },
    {
      keywords: ['contact', 'email', 'mail', 'call', 'phone', 'whatsapp', 'number', 'order', 'hire', 'quote', 'price', 'pricing'],
      answer:
        'You can reach Devlok Avenue directly via WhatsApp or Call at +919131685929, or email devlokavenue@gmail.com. Visit Contact Us for one-tap links!',
    },
    {
      keywords: ['social', 'youtube', 'instagram', 'facebook', 'contra', 'linkedin'],
      answer:
        'Follow Devlok Avenue on YouTube (@devlokavenue), Instagram (@devlok_av), Facebook (devlokav), and Contra (contra.com/devlokavenue).',
    },
    {
      keywords: ['location', 'where', 'address', 'champa', 'chhattisgarh', 'india'],
      answer:
        'Devlok Avenue is based at Sonar Para, Near Bitawan Jewellers, Champa, Chhattisgarh, India — serving clients everywhere.',
    },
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
    <div class="chatbot-messages" id="chatMessages">
      <div class="chat-msg bot">
        Hi! I can answer questions about Devlok Avenue's services, B2B/SaaS case studies, founder Sagar Soni, and contact details (Since 2017). Anything else? I'll connect you straight to WhatsApp!
      </div>
    </div>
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

  const chatMessages = panel.querySelector('#chatMessages');
  const chatInput = panel.querySelector('#chatInput');
  const chatForm = panel.querySelector('#chatForm');
  const chatClose = panel.querySelector('#chatClose');

  const toggleChat = (forceOpen) => {
    const isOpen = typeof forceOpen === 'boolean' ? forceOpen : !panel.classList.contains('open');
    panel.classList.toggle('open', isOpen);
    if (isOpen) {
      gsap.fromTo(panel, { y: 16, opacity: 0, scale: 0.96 }, { y: 0, opacity: 1, scale: 1, duration: 0.35, ease: 'expo.out' });
      chatInput.focus();
    }
  };

  fab.addEventListener('click', () => toggleChat());
  chatClose.addEventListener('click', () => toggleChat(false));

  const appendMsg = (text, sender, waQuery = null) => {
    const div = document.createElement('div');
    div.className = `chat-msg ${sender}`;
    div.textContent = text;
    if (waQuery) {
      const link = document.createElement('a');
      link.className = 'chat-wa-btn';
      link.href = `https://wa.me/919131685929?text=${encodeURIComponent(`Hi Devlok Avenue! Question from website: ${waQuery}`)}`;
      link.target = '_blank';
      link.rel = 'noopener noreferrer';
      link.textContent = 'Ask on WhatsApp (+919131685929) →';
      div.appendChild(document.createElement('br'));
      div.appendChild(link);
    }
    chatMessages.appendChild(div);
    chatMessages.scrollTop = chatMessages.scrollHeight;
  };

  const handleQuery = (raw) => {
    const query = raw.trim();
    if (!query) return;
    appendMsg(query, 'user');

    const lower = query.toLowerCase();
    const match = knowledgeBase.find((entry) =>
      entry.keywords.some((kw) => lower.includes(kw))
    );

    setTimeout(() => {
      if (match) {
        appendMsg(match.answer, 'bot');
      } else {
        appendMsg(
          "I only have information about Devlok Avenue's website, services, and B2B/SaaS solutions. For this specific query, tap below to send it directly to our WhatsApp!",
          'bot',
          query
        );
      }
    }, 220);
  };

  chatForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const val = chatInput.value;
    chatInput.value = '';
    handleQuery(val);
  });

  panel.querySelectorAll('.chat-chip').forEach((chip) => {
    chip.addEventListener('click', () => handleQuery(chip.dataset.q || chip.textContent));
  });
});
