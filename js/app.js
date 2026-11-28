/**
 * MEAN ORBITAL — APPLICATION CONTROLLER
 * Handles interactive simulations, orbital state, navigation, and enquiry routing.
 */

const $ = s => {
  try {
    return document.querySelector(s);
  } catch(e) {
    return null;
  }
};
const R = (el, h) => { if(el) el.innerHTML = h; };

/* Brand Contact Reference */
const WA = "919529442252";
const EMAIL = "meanorbital@gmail.com";
const RM = matchMedia("(prefers-reduced-motion: reduce)").matches;

/* SVG Icons Library */
const ICONS = {
  // Distinct Icons for Why Us Section
  wy_target: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="6"/><circle cx="12" cy="12" r="2"/></svg>',
  wy_zap: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg>',
  wy_chart: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="18" y1="20" x2="18" y2="10"/><line x1="12" y1="20" x2="12" y2="4"/><line x1="6" y1="20" x2="6" y2="14"/><polyline points="3 8 9 2 15 8 21 2"/></svg>',
  wy_cpu: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="4" width="16" height="16" rx="2"/><rect x="9" y="9" width="6" height="6"/><line x1="9" y1="1" x2="9" y2="4"/><line x1="15" y1="1" x2="15" y2="4"/><line x1="9" y1="20" x2="9" y2="23"/><line x1="15" y1="20" x2="15" y2="23"/><line x1="20" y1="9" x2="23" y2="9"/><line x1="20" y1="14" x2="23" y2="14"/><line x1="1" y1="9" x2="4" y2="9"/><line x1="1" y1="14" x2="4" y2="14"/></svg>',
  wy_users: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>',
  wy_trend: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="23 6 13.5 15.5 8.5 10.5 1 18"/><polyline points="17 6 23 6 23 12"/></svg>',

  // Distinct Icons for 90-Day Roadmap
  rm_discover: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/><polygon points="11 8 13 13 8 11 11 8" fill="currentColor"/></svg>',
  rm_strategize: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>',
  rm_execute: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="5 3 19 12 5 21 5 3" fill="currentColor"/></svg>',
  rm_monitor: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 12h-4l-3 9L9 3l-3 9H2"/></svg>',
  rm_scale: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 0 0-2.91-.09z"/><path d="M12 15l-3-3a22 22 0 0 1 2-3.95A12.88 12.88 0 0 1 22 2c0 2.72-.78 7.5-6 11a22.35 22.35 0 0 1-4 2z"/></svg>',
  web: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="3" width="20" height="14" rx="2"/><line x1="8" y1="21" x2="16" y2="21"/><line x1="12" y1="17" x2="12" y2="21"/><polyline points="6 8 10 11 6 14"/><line x1="12" y1="14" x2="16" y2="14"/></svg>',
  marketing: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 11l18-5v12L3 13v-2z"/><path d="M11.6 16.8a3 3 0 1 1-5.8-1.6"/><path d="M22 10a4 4 0 0 1 0 4"/></svg>',
  social: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><line x1="8.59" y1="13.51" x2="15.42" y2="17.49"/><line x1="15.41" y1="6.51" x2="8.59" y2="10.49"/></svg>',
  branding: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 19l7-7 3 3-7 7-3-3z"/><path d="M18 13l-1.5-7.5L2 2l3.5 14.5L13 18l5-5z"/><path d="M2 2l7.586 7.586"/><circle cx="11" cy="11" r="2"/></svg>',
  seo: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/><line x1="11" y1="8" x2="11" y2="14"/><line x1="8" y1="11" x2="14" y2="11"/></svg>',
  ai: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="11" width="18" height="10" rx="2"/><circle cx="12" cy="5" r="2"/><path d="M12 7v4"/><line x1="8" y1="16" x2="8.01" y2="16"/><line x1="16" y1="16" x2="16.01" y2="16"/></svg>',
  whatsapp: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"/></svg>',
  video: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="23 7 16 12 23 17 23 7"/><rect x="1" y="5" width="15" height="14" rx="2" ry="2"/><polygon points="8 9 12 12 8 15 8 9" fill="currentColor"/></svg>',
  custom: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="2" width="8" height="8" rx="2"/><rect x="14" y="2" width="8" height="8" rx="2"/><rect x="14" y="14" width="8" height="8" rx="2"/><rect x="2" y="14" width="8" height="8" rx="2"/><path d="M6 10v4"/><path d="M18 10v4"/><path d="M10 6h4"/><path d="M10 18h4"/></svg>',

  stage1: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><path d="M12 2a10 10 0 0 1 10 10"/><circle cx="12" cy="12" r="3"/></svg>',
  stage2: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76"/></svg>',
  stage3: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polygon points="12 2 2 7 12 12 22 7 12 2"/><polyline points="2 17 12 22 22 17"/><polyline points="2 12 12 17 22 12"/></svg>',
  stage4: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 0 0-2.91-.09z"/><path d="M12 15l-3-3a22 22 0 0 1 2-3.95A12.88 12.88 0 0 1 22 2c0 2.72-.78 7.5-6 11a22.35 22.35 0 0 1-4 2z"/></svg>',
  stage5: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="4" y1="21" x2="4" y2="14"/><line x1="4" y1="10" x2="4" y2="3"/><line x1="12" y1="21" x2="12" y2="12"/><line x1="12" y1="8" x2="12" y2="3"/><line x1="20" y1="21" x2="20" y2="16"/><line x1="20" y1="12" x2="20" y2="3"/><line x1="1" y1="14" x2="7" y2="14"/><line x1="9" y1="8" x2="15" y2="8"/><line x1="17" y1="16" x2="23" y2="16"/></svg>',
  stage6: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="23 6 13.5 15.5 8.5 10.5 1 18"/><polyline points="17 6 23 6 23 12"/></svg>'
};

/* 1. Challenges Section */
const CH = [
  ["ch_spend","High Ad Spend, Low Conversions","Traffic is coming in, but enquiries and sales aren’t keeping pace with marketing spend."],
  ["ch_leads","Unqualified Enquiries","Sales teams spend valuable time following up on leads that rarely turn into paying clients."],
  ["ch_flow","Inconsistent Lead Flow","Lead volume fluctuates from week to week, making revenue forecasting and planning difficult."],
  ["ch_social","Inactive Social Media","Profiles exist across platforms, but lack consistent engagement, relevant reach and clear CTAs."],
  ["ch_search","Weak Search Visibility","Potential customers search for your products or services, but find competitors ranking above you."],
  ["ch_time","Slow Enquiry Follow-Up","Delays in responding to incoming enquiries allow prospective clients to look for faster alternatives."]
];

const CH_ICONS = {
  ch_spend: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="12" y1="1" x2="12" y2="23"/><path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/></svg>',
  ch_leads: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>',
  ch_flow: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="23 18 13.5 8.5 8.5 13.5 1 6"/><polyline points="17 18 23 18 23 12"/></svg>',
  ch_social: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="5" y="2" width="14" height="20" rx="2" ry="2"/><line x1="12" y1="18" x2="12.01" y2="18"/></svg>',
  ch_search: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>',
  ch_time: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>'
};

R($("#cg"), CH.map(c => `
  <div class="ch glass rv">
    <div class="icon-box">${CH_ICONS[c[0]]}</div>
    <h3>${c[1]}</h3>
    <p>${c[2]}</p>
  </div>
`).join(""));

/* 2. Business Growth System (6 Stages) */
const ST = [
  ["Attract","Audit & Strategy Alignment",["Deep dive into current marketing, sales data, customer feedback and competitors","Identify leaks in the conversion funnel and define growth metrics"],["Growth audit summary","Target audience and positioning brief","Channel priority roadmap"],"stage1"],
  ["Engage","Funnel & Architecture",["Map the full customer journey from impression to conversion","Establish offer positioning, landing page flows and tracking setup"],["Funnel blueprint and wireframes","Ad creative guidelines","Technical tracking and conversion specification"],"stage2"],
  ["Generate Leads","Creatives, Tech & Automation",["Design responsive landing pages, conversion-focused websites and ad creatives","Implement chatbots, CRM workflows and automated email/WhatsApp follow-ups"],["Published landing pages/website","Ad creative packs (static, video, carousel)","Active automation workflows"],"stage3"],
  ["Convert","Targeted Campaign Rollout",["Launch Meta, Google and LinkedIn ad campaigns with structured audience tiers","Set up real-time analytics dashboards and lead delivery notifications"],["Live campaigns across chosen channels","Analytics dashboard access","Daily lead routing to your sales team"],"stage4"],
  ["Optimize","Data-Driven Refinement",["Analyze cost per lead, click-through rates and sales conversion numbers","A/B test ad creatives, copy, landing page offers and follow-up timing"],["Weekly performance breakdown","A/B testing insights","Refined audience targeting and budget reallocation"],"stage5"],
  ["Measure & Scale","Expansion & Compounding",["Scale budget on high-performing campaigns and expand into secondary markets","Introduce referral systems, remarketing sequences and customer re-engagement"],["Monthly strategic review","Scale recommendations","Quarterly growth targets and forecasts"],"stage6"]
];
const BEN = [
  "Clarity on where money is wasted and where the fastest growth opportunities sit.",
  "Every marketing rupee is tied to a specific step in the customer conversion journey.",
  "Professional digital assets that build credibility and respond to leads immediately.",
  "Consistent, qualified inbound enquiries flowing directly into your sales pipeline.",
  "Cost per enquiry drops as campaigns are continuously refined using real data.",
  "Predictable, compounding revenue growth that allows confident business planning."
];

const stage = i => `
  <h3><small>Stage ${i+1} of 6 — ${ST[i][0].toUpperCase()}</small>${ST[i][1]}</h3>
  <div class="flow">
    <div><b>OUR ACTION</b><span>${ST[i][2].join(", ")}.</span></div>
    <div><b>CLIENT OUTPUT</b><span>${ST[i][3].join(". ")}.</span></div>
    <div><b>BUSINESS BENEFIT</b><span>${BEN[i]}</span></div>
  </div>
`;

const rw = $("#rw");
if(rw){
  ST.forEach((s, i) => {
    const a = (i/6)*2*Math.PI - Math.PI/2;
    const b = document.createElement("button");
    b.className = "node";
    b.innerHTML = `${ICONS[s[4]]}<span>${s[0]}</span>`;
    b.style.left = (50 + 38*Math.cos(a)) + "%";
    b.style.top = (50 + 38*Math.sin(a)) + "%";
    b.onclick = () => sel(i);
    rw.appendChild(b);
  });
}
function sel(i){
  R($("#sp"), stage(i));
  if(rw) rw.querySelectorAll(".node").forEach((n, j) => n.classList.toggle("on", i === j));
}
sel(0);
R($("#mv"), ST.map((s, i) => `<div class="stg glass">${stage(i)}</div>`).join(""));

/* 3. Services Section */
const SV = [
  {
    id: "web",
    num: "01",
    tag: "CONVERSION ARCHITECTURE",
    title: "Website Development",
    desc: "Bespoke, lightning-fast business websites engineered with high-converting user journeys, seamless mobile navigation and direct WhatsApp integration.",
    deliverables: "Responsive Next/HTML5 code, Core Web Vitals <1.2s, Lead Capture Funnels, WhatsApp/Call Triggers, SSL & Schema SEO.",
    outcome: "Higher visitor engagement, zero dropped mobile traffic, and 3x higher visitor-to-enquiry conversions."
  },
  {
    id: "marketing",
    num: "02",
    tag: "PAID CUSTOMER ACQUISITION",
    title: "Digital & Performance Marketing",
    desc: "Targeted Meta & Google Ads designed to identify high-intent prospects and deliver predictable enquiries within a calibrated Cost Per Lead (CPL).",
    deliverables: "Multi-tier Audience Segmentation, Negative Keyword Architecture, High-CTR Ad Creatives, Conversion API Tracking.",
    outcome: "Lower cost per acquisition (CPA), higher ROAS, and steady inbound qualified pipeline."
  },
  {
    id: "social",
    num: "03",
    tag: "COMMUNITY & BRAND ENGAGEMENT",
    title: "Social Media Management",
    desc: "End-to-end content calendar, aesthetic feed design, engaging video reels and proactive audience interaction that builds brand equity.",
    deliverables: "Monthly Strategic Content Calendars, Carousel Packs, Reel Production, Direct Message Handling, Performance Audits.",
    outcome: "Consistent brand recall, growing organic follower base, and heightened audience trust."
  },
  {
    id: "branding",
    num: "04",
    tag: "VISUAL IDENTITY & POSITIONING",
    title: "Branding & Graphic Design",
    desc: "Cohesive visual identity systems, vector brand assets, marketing collateral and promotional guidelines that position your business as a market leader.",
    deliverables: "Vector Logo Suite, Color Harmony Rules, Typography Guidelines, Sales Collateral, Pitch Decks & Social Assets.",
    outcome: "Instantly recognizable luxury aesthetic, perceived premium value, and commanding brand authority."
  },
  {
    id: "seo",
    num: "05",
    tag: "ORGANIC DISCOVERY & AUTHORITY",
    title: "SEO & Online Visibility",
    desc: "Full-scale technical, on-page, local and structural SEO to systematically rank your business at the top of Google search results for buying keywords.",
    deliverables: "Keyword Intent Mapping, Google Business Profile (GBP) Optimization, Schema Markup, Backlink Strategy, Speed Audits.",
    outcome: "High-volume compounding organic discovery, local market dominance, and reduced long-term ad dependency."
  },
  {
    id: "ai",
    num: "06",
    tag: "INTELLIGENT WORKFLOW AUTOMATION",
    title: "AI Chatbots & Automation",
    desc: "24/7 AI-driven conversational bots and CRM automation workflows that qualify leads instantly and book consultations without manual delay.",
    deliverables: "Custom Trained Knowledge Bots, CRM Webhook Triggers, WhatsApp Chatbot Sequences, Automated Lead Scoring.",
    outcome: "Instant 30-second first-touch response, zero lost after-hours leads, and reduced customer service overhead."
  },
  {
    id: "whatsapp",
    num: "07",
    tag: "DIRECT CONVERSATIONAL COMMERCE",
    title: "WhatsApp Business Solutions",
    desc: "Friction-free WhatsApp marketing funnels featuring interactive product catalogs, automated broadcast updates and single-tap checkout journeys.",
    deliverables: "Verified WhatsApp Cloud API Setup, Interactive Menus, Automated Abandoned Cart Alerts, CRM Pipeline Sync.",
    outcome: "98% open rates, instant customer communication, and accelerated sales closing velocity."
  },
  {
    id: "video",
    num: "08",
    tag: "HIGH-IMPACT VISUAL STORYTELLING",
    title: "Video Editing & Content Creation",
    desc: "Hook-driven promotional video cuts, product demonstrations, customer testimonials and short-form reels tailored for Instagram and YouTube.",
    deliverables: "4K Color Graded Video Cuts, Dynamic Kinetic Typography, Audio Engineering, Viral Hooks & Thumbnail Sets.",
    outcome: "Dramatically increased viewer retention, viral organic reach, and persuasive video social proof."
  },
  {
    id: "custom",
    num: "09",
    tag: "PROPRIETARY TECHNOLOGY ARCHITECTURE",
    title: "Custom Digital Solutions",
    desc: "Custom web applications, client portals, internal dashboard tooling and third-party API integrations engineered around your unique operational bottlenecks.",
    deliverables: "Scalable Full-Stack Web Architecture, Secure Role-Based Access, API Webhook Connectors, Automated Reporting.",
    outcome: "Elimination of repetitive manual processes, seamless team workflows, and custom enterprise capability."
  }
];

let curSvrIndex = 0;
let svrAutoTimer = null;

const svr = $("#svr");
if(svr){
  // Render high-tech concentric orbital SVG background
  R(svr, `
    <svg class="svr-bg-svg" viewBox="0 0 100 100" aria-hidden="true">
      <defs>
        <radialGradient id="svrGlow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stop-color="#00F0DF" stop-opacity="0.12"/>
          <stop offset="60%" stop-color="#00CDBA" stop-opacity="0.04"/>
          <stop offset="100%" stop-color="#02213E" stop-opacity="0"/>
        </radialGradient>
      </defs>
      <circle cx="50" cy="50" r="48" fill="url(#svrGlow)"/>
      <circle cx="50" cy="50" r="44" fill="none" stroke="#00CDBA" stroke-opacity=".4" stroke-width=".35" stroke-dasharray="2 2"/>
      <circle cx="50" cy="50" r="34" fill="none" stroke="#00F0DF" stroke-opacity=".2" stroke-width=".25"/>
      <circle cx="50" cy="50" r="26" fill="none" stroke="#02213E" stroke-opacity=".1" stroke-width=".2"/>
    </svg>
    <div class="svc glass" id="svc" aria-live="polite"></div>
  `);

  // Place 9 interactive nodes evenly along the orbital circumference
  SV.forEach((s, i) => {
    const a = (i / SV.length) * 2 * Math.PI - Math.PI / 2;
    const b = document.createElement("button");
    b.className = "sn";
    b.setAttribute("aria-label", s.title);
    b.title = `${s.num}. ${s.title}`;
    b.innerHTML = `${ICONS[s.id]}<span class="sn-badge">${i+1}</span>`;
    b.style.left = (50 + 44 * Math.cos(a)) + "%";
    b.style.top = (50 + 44 * Math.sin(a)) + "%";
    b.onclick = () => {
      stopSvrAuto();
      ssel(i);
    };
    b.onmouseenter = b.onfocus = () => {
      stopSvrAuto();
      ssel(i);
    };
    svr.appendChild(b);
  });

  svr.onmouseenter = stopSvrAuto;
  svr.onmouseleave = startSvrAuto;
}

function ssel(i){
  curSvrIndex = (i + SV.length) % SV.length;
  const s = SV[curSvrIndex];
  const el = $("#svc");
  if(el){
    el.innerHTML = `
      <div>
        <div class="svc-top-row">
          <div class="svc-top-left">
            <div class="svc-icon-box">${ICONS[s.id]}</div>
            <div>
              <span class="svc-cat-tag">${s.tag}</span>
              <h3 class="svc-heading">${s.title}</h3>
            </div>
          </div>
          <span class="svc-num-indicator">${s.num} / 09</span>
        </div>
        <p class="svc-desc-text">${s.desc}</p>
        <div class="svc-deliverable-strip">
          <span class="svc-del-title">KEY DELIVERABLES:</span>
          <span class="svc-del-desc">${s.deliverables}</span>
        </div>
        <div class="svc-outcome-strip">
          <span class="svc-out-title">BUSINESS IMPACT:</span>
          <span class="svc-out-desc">${s.outcome}</span>
        </div>
      </div>
      
      <div class="svc-controls-row">
        <div class="svc-nav-arrows">
          <button class="svc-arrow-btn" onclick="stopSvrAuto();ssel(curSvrIndex-1)" aria-label="Previous Service" title="Previous Service">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="15 18 9 12 15 6"/></svg>
          </button>
          <div class="svc-dots">
            ${SV.map((_, idx) => `<button class="svc-dot-btn${idx === curSvrIndex ? ' active' : ''}" onclick="stopSvrAuto();ssel(${idx})" aria-label="Service ${idx+1}" title="${SV[idx].title}"></button>`).join("")}
          </div>
          <button class="svc-arrow-btn" onclick="stopSvrAuto();ssel(curSvrIndex+1)" aria-label="Next Service" title="Next Service">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="9 18 15 12 9 6"/></svg>
          </button>
        </div>
        <a class="btn p svc-cta-btn" href="https://wa.me/919529442252?text=Hi%20Mean%20Orbital%2C%20I%20am%20interested%20in%20your%20${encodeURIComponent(s.title)}%20service." target="_blank" rel="noopener">
          Inquire for Service &rarr;
        </a>
      </div>
    `;
  }
  if(svr){
    svr.querySelectorAll(".sn").forEach((n, j) => n.classList.toggle("on", curSvrIndex === j));
  }
}

function startSvrAuto(){
  if(svrAutoTimer) clearInterval(svrAutoTimer);
  svrAutoTimer = setInterval(() => {
    if(!document.hidden){
      ssel(curSvrIndex + 1);
    }
  }, 5000);
}
function stopSvrAuto(){
  if(svrAutoTimer){
    clearInterval(svrAutoTimer);
    svrAutoTimer = null;
  }
}

ssel(0);
startSvrAuto();

/* Mobile Service Accordion List */
R($("#svl"), SV.map((s, i) => `
  <details class="glass"${i===0?' open':''}>
    <summary><span class="ic">${ICONS[s.id]}</span><b>${s.num}.</b> ${s.title}</summary>
    <div style="padding-top:10px">
      <p style="color:var(--tx);font-size:0.92rem;line-height:1.5;margin-bottom:10px">${s.desc}</p>
      <div style="background:rgba(2,33,62,0.04);border-radius:10px;padding:8px 12px;margin-bottom:8px;border-left:3px solid var(--tq)">
        <b style="font-size:0.7rem;text-transform:uppercase;color:var(--navy);letter-spacing:0.06em;display:block">Deliverables:</b>
        <span style="font-size:0.84rem;color:var(--mut)">${s.deliverables}</span>
      </div>
      <div style="background:rgba(0,205,186,0.08);border-radius:10px;padding:8px 12px;margin-bottom:12px;border-left:3px solid #00CDBA">
        <b style="font-size:0.7rem;text-transform:uppercase;color:var(--navy);letter-spacing:0.06em;display:block">Outcome:</b>
        <span style="font-size:0.84rem;color:#008f82;font-weight:600">${s.outcome}</span>
      </div>
      <a class="btn p" style="display:inline-block;padding:8px 18px;font-size:0.84rem" href="https://wa.me/919529442252?text=Hi%20Mean%20Orbital%2C%20I%20am%20interested%20in%20your%20${encodeURIComponent(s.title)}%20service." target="_blank" rel="noopener">
        Discuss on WhatsApp &rarr;
      </a>
    </div>
  </details>
`).join(""));

/* Tangible Deliverables List */
R($("#dl"), [
  ["Custom Business Website","Engineered with responsive layouts, fast loading and single-tap WhatsApp / call triggers."],
  ["Performance Ad Campaigns","Targeted Meta & Google ads configured with custom audience tiers and negative keywords."],
  ["Social Media Assets","Monthly creative packs, reels, promotional carousels and publishing schedule."],
  ["Search Optimization","Comprehensive keyword mapping, on-page meta tags, schema markup and ranking audits."],
  ["Lead Qualification System","Custom enquiry capture forms, WhatsApp routing and instant email notifications."],
  ["Intelligent Automation","AI chatbot integration, automated CRM pipelines and instant first-reply workflows."],
  ["Brand Identity Guidelines","Vector logos, color palettes, typography scales and ready-to-print creative templates."],
  ["Video & Motion Creatives","Hook-driven promotional video cuts, customer reels and product showcases."],
  ["Custom Software Integration","API connectors, client management workflows and tailored automation architecture."]
].map(d => `<div class="glass"><b>${d[0]}</b><span>${d[1]}</span></div>`).join(""));

/* 4. 90-Day Process Roadmap */
const ROADMAP_STEPS = [
  { icon: "rm_discover", phase: "MONTH 1", title: "Discover & Audit", desc: "Deep-dive analysis into your commercial model, customer economics, competitors, and conversion roadblocks." },
  { icon: "rm_strategize", phase: "MONTH 1-2", title: "Funnel Architecture", desc: "Design high-intent acquisition pathways, audience tier segmentation, and WhatsApp qualification funnels." },
  { icon: "rm_execute", phase: "MONTH 2", title: "Campaign Launch", desc: "Deploy high-converting landing pages, creative video assets, and multi-channel Meta/Google ad setups." },
  { icon: "rm_monitor", phase: "MONTH 2-3", title: "Telemetry & CRO", desc: "Real-time lead cost tracking, CRO split tests, and lead response speed monitoring." },
  { icon: "rm_scale", phase: "MONTH 3+", title: "Compounding Scale", desc: "Budget expansion on winning ad sets, AI automation integration, and predictable revenue scaling." }
];

R($("#pr"), ROADMAP_STEPS.map((p, i) => `
  <li>
    <div>
      <div class="pr-icon-box">${ICONS[p.icon]}</div>
      <em>0${i+1} • ${p.phase}</em>
      <b>${p.title}</b>
      <span>${p.desc}</span>
    </div>
  </li>
`).join(""));

R($("#chk"), SV.map(s => `<label><input type="checkbox" value="${s.title}">${s.title.split(" &")[0]}</label>`).join(""));

/* 5. Why Us Grid */
const WY = [
  {
    icon: "wy_target",
    badge: "FULL FUNNEL",
    title: "Full Funnel Ownership",
    desc: "We bridge ads, creative, tech and sales follow-up into a unified pipeline so nothing falls through the cracks.",
    highlight: "End-to-end campaign architecture"
  },
  {
    icon: "wy_zap",
    badge: "INSTANT CONVERSIONS",
    title: "Fast Response Systems",
    desc: "Instant WhatsApp and CRM routing turns online customer interest into conversations in under 30 seconds.",
    highlight: "Zero dropped leads after hours"
  },
  {
    icon: "wy_chart",
    badge: "TRANSPARENCY",
    title: "Transparent Analytics",
    desc: "Clear weekly reporting tracking actual business enquiries, calibrated CPL, customer volume and banked revenue.",
    highlight: "100% verified ROI attribution"
  },
  {
    icon: "wy_cpu",
    badge: "AUTOMATION",
    title: "Intelligent Automation",
    desc: "AI conversational assistants and workflow connectors reduce repetitive overhead and eliminate response delays.",
    highlight: "Automated qualification funnels"
  },
  {
    icon: "wy_users",
    badge: "SENIOR TEAM",
    title: "Dedicated Partnership",
    desc: "Direct senior strategic execution aligned with your commercial growth targets. Pune-based, dedicated attention.",
    highlight: "Proactive strategic guidance"
  },
  {
    icon: "wy_trend",
    badge: "COMPOUNDING",
    title: "Compounding Growth",
    desc: "Continuous data-driven testing and creative iteration systematically reduces your cost per paying customer over time.",
    highlight: "Predictable, scalable pipeline"
  }
];

const wyGrid = $("#wy");
if(wyGrid){
  R(wyGrid, WY.map(w => `
    <div class="wy-card glass">
      <div>
        <div class="wy-card-top">
          <div class="wy-icon-box">${ICONS[w.icon]}</div>
          <span class="wy-badge">${w.badge}</span>
        </div>
        <h3>${w.title}</h3>
        <p>${w.desc}</p>
      </div>
      <div class="wy-card-pill">${w.highlight}</div>
    </div>
  `).join(""));
}

/* ==========================================================================
   PROFIT & LEAD GENERATION CALCULATOR
   ========================================================================== */
const F_DEFAULTS = [
  ["b","Monthly Advertising Budget",5000,500000,1000,20000,"₹"],
  ["cpl","Estimated Cost Per Lead (CPL)",50,5000,10,200,"₹"],
  ["cr","Lead-to-Customer Conversion Rate",1,100,1,10,"%"],
  ["aov","Average Customer Order Value",500,100000,100,5000,"₹"],
  ["gm","Gross Profit Margin",1,100,1,40,"%"],
  ["ex","Additional Monthly Marketing Expenses (optional)",0,100000,500,0,"₹"]
];

const V = {};
F_DEFAULTS.forEach(f => V[f[0]] = f[5]);

const renderInputs = () => {
  R($("#inp"), F_DEFAULTS.map(f => `
    <div class="fld">
      <label for="n_${f[0]}">${f[1]}
        <span class="ni"><span>${f[6]}</span><input id="n_${f[0]}" type="text" inputmode="decimal" value="${V[f[0]]}"></span>
      </label>
      <input type="range" id="r_${f[0]}" aria-label="${f[1]}" min="${f[2]}" max="${f[3]}" step="${f[4]}" value="${V[f[0]]}">
    </div>
  `).join(""));
  bindInputEvents();
};

const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
function setR(r){
  if(r) r.style.setProperty("--f", ((r.value - r.min)/(r.max - r.min)*100) + "%");
}

function bindInputEvents(){
  F_DEFAULTS.forEach(f => {
    const n = $("#n_" + f[0]), r = $("#r_" + f[0]);
    if(r) setR(r);
    if(r) r.oninput = () => {
      V[f[0]] = +r.value;
      if(n) n.value = r.value;
      setR(r);
      upd();
    };
    if(n) n.oninput = () => {
      const x = parseFloat(n.value.replace(/,/g, ""));
      V[f[0]] = isFinite(x) ? clamp(x, f[2], f[3]) : f[2];
      if(isFinite(x) && r){
        r.value = V[f[0]];
        setR(r);
      }
      upd();
    };
    if(n) n.onblur = () => {
      n.value = V[f[0]];
      if(r){
        r.value = V[f[0]];
        setR(r);
      }
    };
  });
}
renderInputs();

/* Reset Calculator to Defaults */
const resetBtn = $("#calcReset");
if(resetBtn){
  resetBtn.onclick = () => {
    F_DEFAULTS.forEach(f => V[f[0]] = f[5]);
    renderInputs();
    upd();
  };
}

const inr = n => "₹ " + Math.round(n).toLocaleString("en-IN");
const num = n => Math.round(n).toLocaleString("en-IN");

const calc = cr => {
  const leads = V.cpl > 0 ? Math.floor(V.b/V.cpl + 1e-9) : 0;
  const cust = Math.floor(leads*cr/100 + 1e-9);
  const rev = cust * V.aov;
  const gp = rev * V.gm / 100;
  const inv = V.b + V.ex;
  return { leads, cust, rev, gp, inv, con: gp - inv };
};

const KP = [
  ["leads","Estimated Monthly Leads",num,""],
  ["cust","Estimated Paying Customers",num,"g"],
  ["rev","Estimated Revenue",inr,""],
  ["gp","Estimated Gross Profit",inr,"g"],
  ["inv","Total Marketing Investment",inr,""],
  ["con","Net Contribution After Marketing",inr,"hero"]
];
R($("#kp"), KP.map(k => `<div class="k ${k[3]}" id="k_${k[0]}"><small>${k[1]}</small><b>0</b></div>`).join(""));
const cur = {};
function tween(id, to, fmt){
  const el = $("#k_" + id + " b");
  const from = cur[id] || 0;
  cur[id] = to;
  if(!el) return;
  if(RM){ el.textContent = fmt(to); return; }
  const t0 = performance.now();
  cancelAnimationFrame(el._r);
  (function s(t){
    const p = Math.min(1, (t - t0)/450);
    const e = 1 - Math.pow(1 - p, 3);
    el.textContent = fmt(from + (to - from)*e);
    if(p < 1) el._r = requestAnimationFrame(s);
  })(t0);
}

const SCENARIOS = [
  { name: "Conservative", factor: 60, badge: "Low Sensitivity" },
  { name: "Expected", factor: 100, badge: "Base Case", featured: true },
  { name: "Optimistic", factor: 140, badge: "High Efficiency" }
];

const renderScenarios = () => {
  const scWrap = $("#sc");
  if(!scWrap) return;
  R(scWrap, SCENARIOS.map((s, i) => `
    <div class="sc-card${s.featured ? ' sc-featured' : ''}" id="sc_card_${i}">
      <div>
        <div class="sc-card-head">
          <h4 class="sc-card-title">${s.name}</h4>
          <span class="sc-card-badge${s.featured ? ' sc-badge-featured' : ''}">${s.badge}</span>
        </div>
        
        <div class="sc-factor-row">
          <label for="m${i}">Conversion as % of expected:</label>
          <div class="sc-input-box">
            <input id="m${i}" type="number" min="10" max="300" step="5" value="${s.factor}" aria-label="${s.name} Conversion Factor">
            <span>%</span>
          </div>
        </div>

        <div class="sc-applied-pill${s.featured ? ' sc-applied-featured' : ''}" id="mc${i}">
          Applied Conversion: <b>0%</b>
        </div>
      </div>

      <div class="sc-table-rows">
        <div class="sc-row">
          <span class="sc-lbl">Customers</span>
          <span class="sc-val" id="s_cust_${i}">0</span>
        </div>
        <div class="sc-row">
          <span class="sc-lbl">Revenue</span>
          <span class="sc-val" id="s_rev_${i}">₹ 0</span>
        </div>
        <div class="sc-row">
          <span class="sc-lbl">Gross profit</span>
          <span class="sc-val" id="s_gp_${i}">₹ 0</span>
        </div>
        <div class="sc-row sc-con-row" id="s_con_row_${i}">
          <span class="sc-lbl">Contribution</span>
          <span class="sc-val" id="s_con_${i}">₹ 0</span>
        </div>
      </div>
    </div>
  `).join(""));

  SCENARIOS.forEach((s, i) => {
    const el = $("#m" + i);
    if(el){
      el.oninput = e => {
        s.factor = clamp(parseFloat(e.target.value) || 10, 10, 300);
        upd();
      };
    }
  });
};
renderScenarios();

function upd(){
  const r = calc(V.cr);
  KP.forEach(k => tween(k[0], r[k[0]], k[2]));
  const kCon = $("#k_con");
  if(kCon) kCon.classList.toggle("neg", r.con < 0);
  const mx = Math.max(r.inv, Math.abs(r.gp), Math.abs(r.con), 1);
  const B = [
    ["Investment", r.inv, "#02213E"],
    ["Gross profit", r.gp, "#00CDBA"],
    ["Contribution", r.con, r.con < 0 ? "#FF8A25" : "#00F0DF"]
  ];
  R($("#bars"), "<b style='display:block;margin-bottom:8px'>Investment vs Gross Profit vs Contribution</b>" + B.map(b => `
    <div class="bar">
      <span>${b[0]}</span>
      <div><i style="width:${Math.abs(b[1])/mx*100}%;background:${b[2]}"></i></div>
      <em>${inr(b[1])}</em>
    </div>
  `).join(""));
  
  SCENARIOS.forEach((s, i) => {
    const c = clamp(V.cr * s.factor / 100, 0, 100);
    const res = calc(c);
    const mc = $("#mc" + i);
    if(mc) mc.innerHTML = `Applied Conversion: <b>${(Math.round(c * 10) / 10)}%</b>`;
    
    const elCust = $("#s_cust_" + i);
    const elRev = $("#s_rev_" + i);
    const elGp = $("#s_gp_" + i);
    const elCon = $("#s_con_" + i);
    const elConRow = $("#s_con_row_" + i);

    if(elCust) elCust.textContent = num(res.cust);
    if(elRev) elRev.textContent = inr(res.rev);
    if(elGp) elGp.textContent = inr(res.gp);
    if(elCon) elCon.textContent = inr(res.con);

    if(elConRow){
      elConRow.classList.toggle("sc-con-pos", res.con >= 0);
      elConRow.classList.toggle("sc-con-neg", res.con < 0);
    }
  });
}
upd();

/* WhatsApp Simulation Sharing */
const isMr = () => document.documentElement.lang === "mr";

const sBtn = $("#sw");
if(sBtn){
  sBtn.onclick = () => {
    const r = calc(V.cr);
    const t = isMr()
      ? `Mean Orbital व्यवसाय वाढीचा अंदाज:
- मासिक जाहिरात अर्थसंकल्प: ${inr(V.b)}
- प्रति चौकशी अंदाजित खर्च: ${inr(V.cpl)}
- अंदाजित मासिक चौकशा: ${num(r.leads)}
- रूपांतरण दर: ${V.cr}%
- अंदाजित खरेदी करणारे ग्राहक: ${num(r.cust)}
- अंदाजित उत्पन्न: ${inr(r.rev)}
- अंदाजित एकूण नफा: ${inr(r.gp)}
- निव्वळ योगदान: ${inr(r.con)}

Mean Orbital सोबत ही वाढ प्रणाली राबवण्याबाबत मला चर्चा करायची आहे.`
      : `Mean Orbital Business Simulation:
- Monthly Ad Budget: ${inr(V.b)}
- Est. Cost Per Lead: ${inr(V.cpl)}
- Est. Monthly Leads: ${num(r.leads)}
- Conversion Rate: ${V.cr}%
- Est. Paying Customers: ${num(r.cust)}
- Est. Revenue: ${inr(r.rev)}
- Est. Gross Profit: ${inr(r.gp)}
- Net Contribution: ${inr(r.con)}

I would like to discuss implementing this growth system with Mean Orbital.`;
    window.open(`https://wa.me/${WA}?text=${encodeURIComponent(t)}`, "_blank");
  };
}

/* Contact Form Submission */
const FORM_ENDPOINT = "https://formspree.io/f/mqaevevy";
const cf = $("#cf");
if(cf){
  cf.onsubmit = async e => {
    e.preventDefault();
    const btn = cf.querySelector("button[type=submit]");
    const ok = $("#ok");
    const svs = [...cf.querySelectorAll("#chk input:checked")].map(i => i.value);
    const data = {
      name: cf.name.value,
      phone: cf.phone.value,
      email: cf.email.value,
      business: cf.business.value,
      budget: cf.budget.value,
      services: svs.join(", "),
      message: cf.message.value
    };
    const waFallbackText = isMr()
      ? `नवीन चौकशी - ${data.name} (${data.phone}): ${data.message}`
      : `New enquiry from ${data.name} (${data.phone}): ${data.message}`;
    if(btn){ btn.disabled = true; btn.textContent = "Transmitting..."; }
    try {
      const r = await fetch(FORM_ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify(data)
      });
      if(r.ok){
        if(ok) ok.textContent = "Thank you! Your enquiry has been securely received. Our team will contact you within 24 hours.";
        cf.reset();
      } else {
        if(ok) ok.textContent = "Opening WhatsApp so you can send your enquiry directly.";
        window.open(`https://wa.me/${WA}?text=${encodeURIComponent(waFallbackText)}`, "_blank");
      }
    } catch(err) {
      if(ok) ok.textContent = "Opening WhatsApp to send your enquiry.";
      window.open(`https://wa.me/${WA}?text=${encodeURIComponent(waFallbackText)}`, "_blank");
    } finally {
      if(btn){ btn.disabled = false; btn.textContent = "Send Growth Enquiry"; }
    }
  };
}

/* ==========================================================================
   NAVIGATION & AUTO-HIDE BEHAVIOR
   ========================================================================== */
const nav = $("#nav"), bg = $("#burger");
if(bg && nav){
  bg.addEventListener("click", e => {
    e.stopPropagation();
    const o = nav.classList.toggle("open");
    bg.setAttribute("aria-expanded", o);
  });
}

document.querySelectorAll("#menu a, nav .btn").forEach(a => {
  a.addEventListener("click", () => {
    if(nav){
      nav.classList.remove("open");
      if(bg) bg.setAttribute("aria-expanded", false);
    }
  });
});

const closeM = () => {
  if(nav){
    nav.classList.remove("open");
    if(bg) bg.setAttribute("aria-expanded", false);
  }
};

document.addEventListener("click", e => {
  if(nav && nav.classList.contains("open") && !nav.contains(e.target)) closeM();
});

addEventListener("resize", () => {
  if(innerWidth > 1000) closeM();
});

let lastY = window.scrollY;
let scrollDelta = 0;
let isTicking = false;

window.addEventListener("scroll", () => {
  if (!isTicking) {
    window.requestAnimationFrame(() => {
      const currentY = Math.max(0, window.scrollY);
      const diff = currentY - lastY;
      
      // If mobile menu is open, never hide nav
      if (nav && nav.classList.contains("open")) {
        lastY = currentY;
        isTicking = false;
        return;
      }
      
      // Background blur elevation
      if (nav) {
        nav.classList.toggle("scrolled", currentY > 20);
      }

      // Smooth auto-hide & show: Remove navbar immediately when scrolling down
      if (diff > 0 && currentY > 45) {
        // Scrolling down: immediately hide
        if (nav) nav.classList.add("hide");
      } else if (diff < -8 || currentY <= 45) {
        // Scrolling up or at very top: reveal
        if (nav) nav.classList.remove("hide");
      }
      lastY = currentY;
      isTicking = false;
    });
    isTicking = true;
  }
}, { passive: true });

if (nav) {
  nav.addEventListener("focusin", () => nav.classList.remove("hide"));
}

/* Safe Scroll Spy */
const links = [...document.querySelectorAll('#menu a')].filter(a => {
  const h = a.getAttribute("href");
  return h && h.startsWith("#");
});
const secs = links.map(a => {
  try {
    return document.querySelector(a.getAttribute("href"));
  } catch(_) {
    return null;
  }
}).filter(Boolean);

if('IntersectionObserver' in window){
  const so = new IntersectionObserver(es => {
    es.forEach(e => {
      if(e.isIntersecting){
        links.forEach((a, i) => {
          if(secs[i]) a.classList.toggle("on", secs[i] === e.target);
        });
      }
    });
  }, { rootMargin: "-30% 0px -50% 0px" });
  secs.forEach(s => { if(s) so.observe(s); });
}
