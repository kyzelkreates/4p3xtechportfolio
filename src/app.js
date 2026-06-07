/* ═══════════════════════════════════════════
   4P3X Verse™ Technical Portfolio
   Powered by 4P3X Intelligent AI™
   Created by Kyzel Kreates™
═══════════════════════════════════════════ */

'use strict';

/* ─── MOBILE MENU ─────────────────────────── */
const menuButton = document.querySelector('[data-menu-button]');
const navLinks   = document.querySelector('[data-nav-links]');

if (menuButton && navLinks) {
  menuButton.addEventListener('click', () => {
    const isOpen = navLinks.classList.toggle('open');
    menuButton.setAttribute('aria-expanded', isOpen);
  });
  navLinks.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      navLinks.classList.remove('open');
      menuButton.setAttribute('aria-expanded', 'false');
    });
  });
  document.addEventListener('click', (e) => {
    if (!navLinks.contains(e.target) && !menuButton.contains(e.target)) {
      navLinks.classList.remove('open');
    }
  });
}

/* ─── SCROLL FADE IN ─────────────────────── */
const fadeEls = document.querySelectorAll('.fade-in');
const fadeObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      fadeObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.1 });
fadeEls.forEach((el) => fadeObserver.observe(el));

/* ─── AI AGENT KNOWLEDGE BASE ────────────── */
const agentKnowledge = {
  greet: [
    "Hello! I'm the 4P3X Technical Explainer AI™. I can walk you through the architecture, live products, AI agent design, demo/live switching, PWA strategy, and why this work is technically significant. What would you like to explore?",
  ],

  what: [
    "The 4P3X Verse™ is a modular product architecture created by Kyzel Kreates™. The core idea is simple but powerful: build one reusable technical foundation — then refactor it into multiple sector-ready products without starting from zero each time. Every product in the ecosystem shares the same architectural base: PWA shell, demo/live separation, AI agent layer, and backend-ready config system. What changes between products is the sector-specific data model, workflows, and language. Today there are 10+ live deployed products spanning healthcare support, fleet management, compliance, career development, crisis response, and training — all from the same engineered starting point.",
  ],

  architecture: [
    "The 4P3X Verse™ uses an 8-layer modular architecture:\n\n1. Reusable Base Layer — the shared PWA shell, navigation, and UI primitives\n2. Controlled Refactor Layer — sector-specific data models and workflows layered on the base\n3. 4P3X Intelligent AI™ Layer — product-native AI agents with purpose layers and safety limits\n4. Demo/Live Runtime Layer — explicit separation between demo data and live backends\n5. PWA Delivery Layer — installable, offline-aware, mobile-first delivery\n6. API Config Guard Layer — no hard-coded secrets, environment-driven configuration\n7. Backend-Ready Layer — designed from day one to connect Supabase, Firebase, REST, or custom backends\n8. Validation & Safety Layer — fix-first discipline, no false completion claims\n\nEvery product variant preserves all 8 layers. This is what makes the architecture genuinely reusable.",
  ],

  demolive: [
    "Demo Mode and Live Mode are deliberately separate runtime states — not a limitation but an architectural decision.\n\nDemo Mode: uses clearly labelled placeholder data, no real credentials, ideal for technical review and stakeholder demos. All 10+ currently deployed products run in Demo Mode.\n\nLive Mode: connects to real backends — Supabase, Firebase, REST APIs, or custom services. Real authentication, live data, proper access control. The key principle: demo and live data are never mixed. Switching from demo to live doesn't require architectural rewrites — it's a configuration change.",
  ],

  pwa: [
    "PWA-first delivery is a core strategic decision in the 4P3X Verse™. It means every product is installable on mobile and desktop without app stores, has offline-aware behaviour via service workers, and uses an app shell pattern for fast perceived load. This is especially powerful for B2B and enterprise products — it eliminates distribution friction, works across iOS, Android, and desktop, and can even be deployed on kiosk hardware. For a modular product architecture, PWA-first means the same base works everywhere without platform-specific codebases.",
  ],

  aiagents: [
    "4P3X Intelligent AI™ agents are not generic chatbots. Each agent is designed with a 'soul-like purpose layer': identity (who it is), mission (what it's for), values (what it won't do), tone (how it communicates), context awareness (what it knows about the product), safety boundaries (where it refers to humans), and a reason for existing inside that specific product.\n\nImportant: I do not claim the AI has a real soul, consciousness, or sentience. The soul-like purpose layer is a design framework — a way of building AI agents that are product-native, purposeful, and safe. Each agent knows what it can say, what it can't, and when to escalate to a human.",
  ],

  products: [
    "There are 10 live deployed products in the 4P3X Verse™ ecosystem, all accessible today:\n\n• Base Core — the reusable architectural foundation\n• TherapyLink™ — healthcare and wellbeing support workflows\n• AutoSkill OS™ — structured learning and skills pathways\n• Big Vs Best Routes Fleet OS™ — fleet management and safety compliance\n• ResponseLink OS™ — community welfare and crisis coordination\n• Careerlink OS™ — career guidance and personal development\n• Recharge Burnout Recovery™ — companion-style wellbeing support\n• Four Paws Training & Enrichment Academy™ — LMS and training progression\n• Quantum Compliance OS™ — audit, compliance, and evidence management\n• TrustSheild OS™ — reputation and crisis monitoring\n\nEvery one of these is live, deployed, and accessible via the product cards on this page.",
  ],

  impressive: [
    "From a technical reviewer's perspective, here's what stands out:\n\n1. Architecture reuse at scale — 10 products from one base shows genuine systems thinking, not just repeated builds.\n2. Speed without shortcuts — rapid prototyping discipline with real engineering principles underneath.\n3. Demo/live separation — shows awareness of production concerns from day one, not bolted on later.\n4. AI-native by design — the AI layer isn't an afterthought; it's baked into the architecture.\n5. PWA-first — platform-agnostic delivery thinking that scales from consumer to enterprise.\n6. Safety-first wording — no false claims about completeness, consciousness, or guaranteed outcomes. Technical maturity shows in what you don't overclaim.\n7. Deployed, not just designed — every product is live on the public internet. No slides, no mockups.",
  ],

  backends: [
    "The backend architecture is designed to be connection-agnostic. In Demo Mode, products run on local state with clearly labelled placeholder data. In Live Mode, they can connect to:\n\n• Supabase — PostgreSQL-based backend with real-time and auth\n• Firebase — Google's real-time database and auth platform\n• REST APIs — any custom REST endpoint\n• Custom backends — any proprietary API service\n\nThe key design principle: API configuration is environment-driven. No secrets live in the codebase. Demo and live states are never contaminated. This makes the transition from demo to production a configuration exercise, not a rebuild.",
  ],

  roadmap: [
    "The 4P3X Verse™ has a 5-stage infrastructure roadmap:\n\nV1 (Current) — Single base ecosystem, 10+ live products, all layers deployed and verified.\nV2 (Future direction) — 5 specialist bases, each optimised for a sector cluster.\nV3 (Future direction) — 10 base structures covering 10 primary market sectors.\nV4 (Future direction) — 20 base structures with unified design system and live backends.\nV5 (Future direction) — 50 specialist bases, self-serve product builder, partner licensing layer.\n\nImportant: V2 through V5 are architectural goals, not completed builds. Only V1 is the verified current state.",
  ],

  creator: [
    "4P3X Verse™ and 4P3X Intelligent AI™ were created by Kyzel Kreates™. The work represents a self-directed learning journey that demonstrates fast learning, systems thinking, product architecture, AI-assisted engineering, and the ability to take a modular idea from concept to multiple live deployed products. The portfolio is designed for technical reviewers, developers, CTOs, partners, employers, and product-minded investors who want to see depth of thinking, not just polished UI.",
  ],

  safety: [
    "Safety is a first-class architectural concern in the 4P3X Verse™. Key principles:\n\n• No hard-coded secrets — API keys and credentials are environment-driven only\n• No demo/live data mixing — the two runtime states are completely separated\n• No false completion claims — the system is honest about what is and isn't built\n• No AI consciousness claims — agents have purpose layers, not souls or sentience\n• Human-in-the-loop design — safety-critical products (healthcare, crisis response, compliance) always refer to qualified humans for real decisions\n• Fix-first discipline — validation happens before any feature is marked complete",
  ],

  default: [
    "That's a great question about the 4P3X Verse™. The ecosystem covers a lot of ground — from the 8-layer architecture and 10 live deployed products to the AI agent design, demo/live runtime model, and future infrastructure roadmap. Could you give me a bit more detail about which aspect you'd like to explore? I can go deep on architecture, products, AI agent design, PWA strategy, backend connectivity, or the technical proof of why this matters.",
    "Interesting question. The 4P3X Verse™ is a broad technical ecosystem — to give you the most useful answer, it helps to know which dimension you're interested in. Are you focused on the architecture, the live products, the AI agent layer, the demo/live separation, the PWA strategy, or something else?",
    "I want to give you an accurate answer rather than a generic one. The 4P3X Verse™ covers architecture, AI agents, PWA delivery, demo/live mode, 10 live products, and a future infrastructure roadmap. Which angle matters most to you right now?",
  ],
};

/* ─── AI RESPONSE ENGINE ──────────────────── */
function getAgentResponse(question) {
  const q = question.toLowerCase();

  if (!question || question.trim().length === 0) return agentKnowledge.greet[0];

  if (/\b(hello|hi|hey|start|begin)\b/.test(q)) return agentKnowledge.greet[0];
  if (/\b(what is|what's|what are|explain|tell me about|overview|intro|describe)\b.*\b(4p3x|verse|ecosystem|this)\b/.test(q) || /\bwhat is (the )?(4p3x|verse)\b/.test(q)) return agentKnowledge.what[0];
  if (/\b(architecture|modular|layer|layers|base layer|how (is it )?built|structure|stack|system)\b/.test(q)) return agentKnowledge.architecture[0];
  if (/\b(demo|live mode|demo mode|switching|demo.?live|runtime)\b/.test(q)) return agentKnowledge.demolive[0];
  if (/\b(pwa|progressive web|service worker|installable|offline|app shell)\b/.test(q)) return agentKnowledge.pwa[0];
  if (/\b(ai agent|intelligent ai|soul|purpose layer|chatbot|agent|4p3x ai)\b/.test(q)) return agentKnowledge.aiagents[0];
  if (/\b(products|deployed|live products|therapylink|autoskill|careerlink|fleetvs|responselink|burnout|fourpaws|quantum compliance|trustsheild|all products|list)\b/.test(q)) return agentKnowledge.products[0];
  if (/\b(impressive|why.*matter|technically|employer|reviewer|cto|engineer|hire|portfolio proof|stand out)\b/.test(q)) return agentKnowledge.impressive[0];
  if (/\b(backend|supabase|firebase|rest|api|database|connect|production|live backend)\b/.test(q)) return agentKnowledge.backends[0];
  if (/\b(roadmap|future|v2|v3|v4|v5|vision|plan|next|direction)\b/.test(q)) return agentKnowledge.roadmap[0];
  if (/\b(kyzel|creator|who (made|built|created)|about)\b/.test(q)) return agentKnowledge.creator[0];
  if (/\b(safety|safe|claims|honest|secret|credentials|no fake|boundaries|responsible)\b/.test(q)) return agentKnowledge.safety[0];

  // Default — rotate through responses
  const defaults = agentKnowledge.default;
  return defaults[Math.floor(Math.random() * defaults.length)];
}

/* ─── CHAT UI ─────────────────────────────── */
const chatWindow = document.getElementById('ai-chat-window');
const aiInput    = document.getElementById('ai-input');
const aiSendBtn  = document.getElementById('ai-send-btn');

function appendMessage(text, role) {
  if (!chatWindow) return;
  const wrapper = document.createElement('div');
  wrapper.className = `ai-message ${role}-message`;
  const bubble = document.createElement('div');
  bubble.className = 'message-bubble';
  // Convert newlines to line breaks
  bubble.innerHTML = text.replace(/\n/g, '<br />');
  wrapper.appendChild(bubble);
  chatWindow.appendChild(wrapper);
  chatWindow.scrollTop = chatWindow.scrollHeight;
  return wrapper;
}

function showTyping() {
  const wrapper = appendMessage('4P3X Technical Explainer AI™ is thinking…', 'agent');
  if (wrapper) wrapper.classList.add('ai-typing');
  return wrapper;
}

function sendMessage(text) {
  if (!text || !text.trim()) return;
  appendMessage(text, 'user');
  if (aiInput) aiInput.value = '';
  aiSendBtn && (aiSendBtn.disabled = true);

  const typingEl = showTyping();
  const delay = 600 + Math.random() * 600;

  setTimeout(() => {
    typingEl && typingEl.remove();
    const response = getAgentResponse(text);
    appendMessage(response, 'agent');
    aiSendBtn && (aiSendBtn.disabled = false);
    if (aiInput) aiInput.focus();
  }, delay);
}

if (aiSendBtn) {
  aiSendBtn.addEventListener('click', () => {
    if (aiInput) sendMessage(aiInput.value.trim());
  });
}
if (aiInput) {
  aiInput.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      sendMessage(aiInput.value.trim());
    }
  });
}

// Suggested question buttons
document.querySelectorAll('.sq-btn').forEach((btn) => {
  btn.addEventListener('click', () => {
    const q = btn.getAttribute('data-question');
    if (q) sendMessage(q);
  });
});

/* ─── SMOOTH NAV OFFSET (sticky header) ──── */
document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener('click', (e) => {
    const id = anchor.getAttribute('href').slice(1);
    if (!id) return;
    const target = document.getElementById(id);
    if (target) {
      e.preventDefault();
      const top = target.getBoundingClientRect().top + window.scrollY - (parseInt(getComputedStyle(document.documentElement).getPropertyValue('--header-h')) + 16);
      window.scrollTo({ top, behavior: 'smooth' });
    }
  });
});
