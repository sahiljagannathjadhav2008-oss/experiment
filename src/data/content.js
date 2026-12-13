/* ==========================================================================
   ALL SITE CONTENT — edit this file only.
   The default content mirrors the reference video (placeholder person
   "Aarav Sharma"). Some words in the video were blurry, so project tags,
   timeline subtitles and a few phrases are best-effort readings.
   Wrap words in *asterisks* for the red accent.
   ========================================================================== */

export const site = {
  name: 'AARAV SHARMA',
  initials: 'AS',
  title: 'Aarav Sharma — Software Engineer & AI Builder',
  builtBy: 'Built by Sahil Jadhav',
};

export const nav = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'work', label: 'Work' },
  { id: 'stack', label: 'Stack' },
  { id: 'contact', label: 'Contact' },
];

export const ticker = ['REACT', 'TYPESCRIPT', 'NODE.JS', 'GO', 'PYTHON', 'POSTGRESQL', 'REDIS', 'KAFKA'];

export const hero = {
  giant: 'PORTFOLIO',
  // Put your cut-out photo (transparent PNG) in public/images/ and change this path, e.g. 'images/portrait.png'
  portrait: 'images/portrait-placeholder.svg',
  hello: "Hello, I'm",
  nameLines: ['AARAV', 'SHARMA'],
  role: 'SOFTWARE ENGINEER & AI BUILDER',
  desc: 'Building fast, reliable products for the next billion users — from UPI-scale payment flows to AI copilots that speak eight Indian languages.',
  cta: { label: 'Say hello', href: '#contact' },
  ctaLink: { label: 'Get in touch', href: '#contact' },
  card: {
    kicker: 'CURRENTLY',
    place: 'BENGALURU, INDIA',
    title: 'Building AI copilots for Indian small businesses',
    sub: 'Voice-first, Hindi + English, runs smoothly on an 8GB Android phone.',
  },
  stats: [
    { value: 4, suffix: '+', label: 'Years shipping' },
    { value: 12, suffix: '', label: 'Products launched' },
    { value: 1.2, suffix: 'M', label: 'Users served', decimals: 1 },
  ],
};

export const about = {
  kicker: '01 / ABOUT',
  title: 'Background & Philosophy',
  meta: [
    ['BASED IN', 'Bengaluru, IN'],
    ['SPEAKS', 'English, Hindi, Kannada'],
    ['FOCUS', 'Product engineering, applied AI'],
  ],
  paragraph:
    "I grew up debugging the billing software at my father's shop in Jaipur. Today I design systems that have to survive *patchy 4G, budget phones* and *festival-day traffic spikes.* I obsess over the boring parts — latency, observability, graceful failure — because that is what makes the exciting parts feel effortless.",
  cards: [
    { n: '01', t: 'Ship small, ship daily', d: 'Tiny pull requests, feature flags, and a deploy button nobody is afraid of.' },
    { n: '02', t: 'Boring tech, bold product', d: 'Postgres and a queue go a very long way. Spend the novelty budget on the user.' },
    { n: '03', t: 'Measure everything', d: "If it isn't on a dashboard, it isn't fixed. p95 or it didn't happen." },
  ],
};

export const work = {
  kicker: '02 / SELECTED WORK',
  headline: ["THINGS I'VE", '*SHIPPED.*'],
  intro: 'Production systems used by real people every day — each one measured, monitored and still running.',
  projects: [
    { title: 'KIRANA OS', desc: 'Inventory, khata and UPI billing for neighbourhood stores, built offline-first.', tags: ['React Native', 'Node.js', 'Postgres'], metric: '40k', metricLabel: 'stores live', year: '2026' },
    { title: 'BOLO', desc: 'Realtime voice assistant that understands eight Indian languages and code-mixed Hinglish.', tags: ['Python', 'Whisper', 'Redis', 'LLMs'], metric: '180ms', metricLabel: 'response time', year: '2025' },
    { title: 'MONSOON WATCH', desc: 'Hyperlocal nowcasting with ward-level flood alerts for city commuters.', tags: ['TypeScript', 'ML', 'Kafka'], metric: '2M', metricLabel: 'alerts sent', year: '2024' },
    { title: 'TIFFIN ROUTE', desc: 'Route optimisation for dabba-style meal delivery across a dense metro.', tags: ['Go', 'PostGIS', 'React.js'], metric: '-30%', metricLabel: 'km per rider', year: '2023' },
  ],
};

export const experience = {
  kicker: '03 / TRACK RECORD',
  headline: ['FAST HANDS.', '*REAL RESULTS.*'],
  stat: { value: 40, suffix: '%' },
  caption: 'Faster checkout after rebuilding a payments flow used by 300k merchants.',
  rows: [
    { t: 'Senior Software Engineer', s: 'FINTECH STARTUP · PAYMENTS PLATFORM', y: '2026' },
    { t: 'Tech Lead, Bolo', s: 'VOICE AI · 6-PERSON TEAM', y: '2025' },
    { t: 'Software Engineer', s: 'B2B SAAS · REAL-TIME INFRA', y: '2023' },
    { t: 'Hackathon winner', s: 'NATIONAL HACKATHON · 1ST OF 400 TEAMS', y: '2022' },
    { t: 'B.Tech, Computer Science', s: 'ENGINEERING COLLEGE · JAIPUR', y: '2022' },
    { t: 'Writer & speaker', s: 'TALKS ON BUILDING AI FOR BHARAT', y: 'Now', now: true },
  ],
};

export const credo = {
  headline: ['LESS TALK.', '*MORE DEPLOYS.*'],
  para: 'Like small teams, short feedback loops and owning a problem end-to-end — from the first sketch to the on-call rota. Give me a messy problem and a staging environment.',
  card: { top: 'RULE #1', text: "IF IT ISN'T IN PRODUCTION, IT'S JUST A RUMOUR.", bottom: "AARAV'S HOUSE RULE" },
};

export const toolkit = {
  kicker: '04 / CAPABILITIES',
  headline: ['THE', '*TOOLKIT.*'],
  intro: "Full-stack by trade, product engineer by temperament. Here's where I spend most of my hours.",
  cards: [
    { t: 'Frontend Systems', d: 'Design-system-driven React apps that stay fast on low-end devices.', tags: ['React', 'TypeScript', 'Astro'] },
    { t: 'Backend & APIs', d: 'Event-driven services, idempotent payments, sane retries.', tags: ['Node.js', 'Go', 'Kafka'] },
    { t: 'Applied AI', d: 'LLM agents, RAG and speech pipelines tuned for Indic languages.', tags: ['LLMs', 'Whisper', 'RAG'] },
    { t: 'Data & ML', d: 'Forecasting and ranking models that ship as plain APIs.', tags: ['Python', 'dbt', 'SQL'] },
    { t: 'Cloud & DevOps', d: 'Boring observable infra with one-click rollbacks.', tags: ['AWS', 'Terraform', 'Docker'] },
    { t: 'Mobile', d: 'Offline-first apps with sync that survives a tunnel ride.', tags: ['React Native', 'Kotlin', 'Expo'] },
  ],
};

export const contact = {
  kicker: '05 / CONTACT',
  headline: ["LET'S BUILD", '*SOMETHING*', '*BOLD.*'],
  text: 'Open to senior engineering roles, founding-team conversations and the occasional ambitious side project. I usually reply within a day.',
  email: 'aarav.sharma@example.com', // placeholder — replace
  button: 'Say hello',
  links: [
    { label: 'GITHUB', value: 'github.com/aaravsharma', href: '' },
    { label: 'LINKEDIN', value: '/in/aaravsharma', href: '' },
    { label: 'DEV.TO', value: '@aarav', href: '' },
  ], // empty href = shown but not clickable until you add the real URL
  sphereCaption: 'THE WHOLE TEAM IS ALREADY HERE',
  footerLeft: 'BENGALURU · IST',
  footerRight: 'BUILT WITH CARE',
};

export const theme = {
  bg: '#050505',
  red: '#ff2a1f',
  red2: '#ff5a3c',
};

/* The agent team: id, role label shown on the cursor, colour. 16 agents. */
export const agents = [
  { id: 'a01', role: 'LAYOUT', color: '#ffd23f' },
  { id: 'a02', role: 'ASSET', color: '#ff8a2b' },
  { id: 'a03', role: 'TYPE', color: '#a97bff' },
  { id: 'a04', role: 'COPY', color: '#3da5ff' },
  { id: 'a05', role: 'UI', color: '#3ddc84' },
  { id: 'a06', role: 'BUILD', color: '#ff4a4a' },
  { id: 'a07', role: 'MOTION', color: '#ff5fd2' },
  { id: 'a08', role: 'DATA', color: '#ffd23f' },
  { id: 'a09', role: 'GRID', color: '#3da5ff' },
  { id: 'a10', role: 'COLOR', color: '#ff8a2b' },
  { id: 'a11', role: 'ICON', color: '#3ddc84' },
  { id: 'a12', role: 'A11Y', color: '#a97bff' },
  { id: 'a13', role: 'PERF', color: '#ff4a4a' },
  { id: 'a14', role: 'SEO', color: '#ff5fd2' },
  { id: 'a15', role: 'QA', color: '#3da5ff' },
  { id: 'a16', role: 'SHIP', color: '#ffd23f' },
];
