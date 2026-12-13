import { $, $$, bx, pageRect } from './dom.js';
import { monotoneKeys } from './camera.js';

/**
 * The deterministic ~49 s build, as data.
 * Times are virtual milliseconds. Every box job has:  sel (when the agent starts dragging the
 * glass wireframe) and res (when the wireframe resolves into real content). The camera
 * (camera keys below) scrolls continuously so each section is on screen before its first `sel`.
 */
export const TOTAL = 49000;

export const PHASES = [
  [0, 'LOADING'],
  [1500, 'WIREFRAMING'],
  [3500, 'BUILDING HERO'],
  [6900, 'ABOUT'],
  [14200, 'PROJECTS'],
  [24300, 'EXPERIENCE'],
  [30900, 'PHILOSOPHY'],
  [35800, 'TOOLKIT'],
  [41900, 'CONTACT'],
  [47500, 'FINALISING'],
];
export const phaseAt = (t) => PHASES.reduce((p, [ts, l]) => (t >= ts ? l : p), PHASES[0][1]);

export function buildChoreography(A) {
  const tasks = [];
  const nth = (id, n) => bx(`${id}-${n}`);
  const typeMs = (el, cps) => ((el?.querySelectorAll('.ch').length || 10) / cps) * 1000;

  /** A box job: drag a wireframe at `sel`, resolve it at `res`, then run `after`. */
  const job = (agent, id, sel, res, bxId, name, label, after, requires = []) =>
    tasks.push({
      id,
      phase: 'build',
      owner: agent,
      at: sel,
      label,
      requires,
      weight: 1,
      locks: [`el:${bxId}`],
      run: async ({ agent: ag }) => {
        await A.until(ag, sel);
        const el = bx(bxId);
        if (!el) return;
        const box = await A.select(ag, el, name, label);
        await A.until(ag, res);
        A.commit(ag, el, box);
        if (after) await after(ag, el);
      },
    });

  const typeThenHl = (cps, hl = true) => async (ag, el) => {
    await A.type(ag, el, { ms: typeMs(el, cps) });
    if (hl) await A.highlight(ag, el);
  };
  const typeOnly = (cps) => async (ag, el) => A.type(ag, el, { ms: typeMs(el, cps) });

  /* ----------------------------- HERO ----------------------------- */
  job('a01', 'hero-giant', 1700, 3300, 'hero-giant', 'Heading', 'sizing title', async (ag, el) => {
    A.say(ag, 'filling gradient');
    await A.fill(ag, el, 1700);
  });
  job('a02', 'hero-portrait', 2200, 4300, 'hero-portrait', 'Image', 'placing portrait');
  job('a03', 'hero-name', 2000, 3500, 'hero-name', 'Name', 'setting name', typeOnly(18));
  job('a04', 'hero-hello', 1900, 3100, 'hero-hello', 'Text', 'writing', typeOnly(12));
  job('a05', 'hero-role', 2300, 3700, 'hero-role', 'Text', 'role line', typeOnly(30));
  job('a06', 'hero-desc', 2600, 3900, 'hero-desc', 'Paragraph', 'copy', typeOnly(90));
  job('a07', 'hero-cta', 2900, 4400, 'hero-cta', 'Button', 'wiring button');
  job('a08', 'hero-card', 2500, 4000, 'hero-card', 'Card', 'styling card');
  job('a09', 'hero-stat-1', 2900, 4700, 'hero-stat-1', 'Stat', 'data', async (ag, el) => A.countUp(ag, $$('[data-count]', el), 1400));
  job('a10', 'hero-stat-2', 3000, 4800, 'hero-stat-2', 'Stat', 'data', async (ag, el) => A.countUp(ag, $$('[data-count]', el), 1400));
  job('a11', 'hero-stat-3', 3100, 4900, 'hero-stat-3', 'Stat', 'data', async (ag, el) => A.countUp(ag, $$('[data-count]', el), 1400));
  job('a12', 'hero-grid', 1800, 3000, 'hero-grid', 'Grid', 'drawing grid floor');
  job('a13', 'nav', 3700, 5200, 'nav', 'Nav', 'building nav');
  job('a14', 'edges', 4500, 5000, 'edges', 'Frame', 'edge lighting');
  job('a15', 'ticker-1', 3400, 5300, 'ticker-1', 'Ticker', 'starting ticker');

  /* ----------------------------- ABOUT ----------------------------- */
  job('a03', 'about-head', 7200, 8200, 'about-head', 'Heading', 'writing title', typeOnly(24));
  job('a05', 'about-meta', 7600, 8800, 'about-meta', 'List', 'meta rows');
  job('a04', 'about-para', 8000, 9000, 'about-para', 'Paragraph', 'writing story', typeThenHl(120));
  job('a06', 'about-card-1', 11300, 12400, 'about-card-1', 'Card', 'building card');
  job('a07', 'about-card-2', 11600, 12800, 'about-card-2', 'Card', 'building card');
  job('a08', 'about-card-3', 11900, 13200, 'about-card-3', 'Card', 'building card');

  /* ----------------------------- WORK ------------------------------ */
  job('a09', 'work-head', 14800, 15800, 'work-head', 'Heading', 'writing title', typeThenHl(26));
  job('a10', 'work-intro', 15200, 16300, 'work-intro', 'Text', 'copy', typeOnly(70));
  job('a11', 'work-row-1', 17000, 18600, 'work-row-1', 'Row', 'project row');
  job('a12', 'work-row-2', 18500, 20100, 'work-row-2', 'Row', 'project row');
  job('a13', 'work-row-3', 20000, 21600, 'work-row-3', 'Row', 'project row');
  job('a14', 'work-row-4', 21500, 23100, 'work-row-4', 'Row', 'project row');

  /* --------------------------- EXPERIENCE -------------------------- */
  job('a01', 'exp-head', 24800, 25800, 'exp-head', 'Heading', 'writing title', typeThenHl(26));
  job('a02', 'exp-stat', 25200, 26200, 'exp-stat', 'Stat', 'counting', async (ag, el) => A.countUp(ag, $$('[data-count]', el), 3600));
  for (let i = 1; i <= 6; i++) {
    const agent = ['a03', 'a04', 'a05', 'a06', 'a07', 'a08'][i - 1];
    job(agent, `exp-row-${i}`, 26000 + (i - 1) * 650, 27100 + (i - 1) * 650, `exp-row-${i}`, 'Row', 'timeline');
  }

  /* ----------------------------- CREDO ----------------------------- */
  job('a09', 'credo-head', 31200, 32200, 'credo-head', 'Heading', 'writing title', typeThenHl(24));
  job('a10', 'credo-card', 31600, 33000, 'credo-card', 'Card', 'red card', async (ag, el) => A.activate(ag, el, 'adding glow'));
  job('a11', 'credo-para', 33200, 34200, 'credo-para', 'Paragraph', 'copy', typeOnly(80));

  /* ---------------------------- TOOLKIT ---------------------------- */
  job('a12', 'tk-head', 36300, 37300, 'tk-head', 'Heading', 'writing title', typeThenHl(24));
  job('a13', 'tk-intro', 36700, 37800, 'tk-intro', 'Text', 'copy', typeOnly(70));
  const tkAgents = ['a14', 'a15', 'a16', 'a01', 'a02', 'a03'];
  for (let i = 1; i <= 6; i++) job(tkAgents[i - 1], `tk-card-${i}`, 37300 + (i - 1) * 450, 38200 + (i - 1) * 450, `tk-card-${i}`, 'Card', 'stack card');
  job('a04', 'ticker-2', 40800, 42000, 'ticker-2', 'Ticker', 'starting ticker');

  /* ---------------------------- CONTACT ---------------------------- */
  job('a05', 'ct-head', 42400, 43500, 'ct-head', 'Heading', 'writing title', typeThenHl(22));
  job('a06', 'ct-sphere', 42800, 44000, 'ct-sphere', 'Canvas', 'spinning team', async (ag, el) => A.activate(ag, el, 'spawning cursors'));
  job('a07', 'ct-text', 43800, 44800, 'ct-text', 'Paragraph', 'copy', typeOnly(90));
  job('a08', 'ct-actions', 44400, 45400, 'ct-actions', 'Buttons', 'wiring mailto');
  job('a09', 'ct-links', 44700, 45700, 'ct-links', 'Links', 'adding links');
  job('a10', 'ct-name', 45600, 46600, 'ct-name', 'Footer', 'outlining name', typeOnly(11));
  job('a11', 'ct-foot', 46500, 47300, 'ct-foot', 'Footer', 'footer line');

  // Chronological per-agent order (TaskManager runs each agent's tasks in array order).
  tasks.sort((a, b) => a.at - b.at);
  return tasks;
}

/** Camera keyframes — computed from the live layout so they adapt to every screen size. */
export function cameraKeys() {
  const vh = window.innerHeight;
  const navH = 70;
  const top = (sel, frac = 0) => {
    const el = typeof sel === 'string' ? $(sel) : sel;
    return el ? pageRect(el).y - vh * frac - navH * (frac ? 0 : 1) + (frac ? 0 : 0) : 0;
  };
  const sect = (id) => Math.max(0, (($(id) && pageRect($(id)).y) || 0) - 56);
  const bottomAt = (sel, frac) => {
    const el = $(sel);
    if (!el) return 0;
    const r = pageRect(el);
    return r.y + r.h - vh * frac;
  };
  const rowTop = (n) => top(bx(`work-row-${n}`), 0.3);
  const max = Math.max(0, document.documentElement.scrollHeight - vh);
  const keys = [
    { t: 0, y: 0 },
    { t: 5400, y: 0 },
    { t: 6900, y: sect('#about') },
    { t: 10600, y: top(bx('about-card-1'), 0.42) },
    { t: 14200, y: sect('#work') },
    { t: 16800, y: rowTop(1) },
    { t: 18400, y: rowTop(2) },
    { t: 19900, y: rowTop(3) },
    { t: 21400, y: rowTop(4) },
    { t: 24300, y: sect('#experience') },
    { t: 29500, y: bottomAt('#experience .exp-list', 0.82) },
    { t: 30900, y: sect('#credo') },
    { t: 33600, y: bottomAt('#credo', 0.9) },
    { t: 35800, y: sect('#stack') },
    { t: 38800, y: bottomAt('#stack .tk-grid', 0.86) },
    { t: 41900, y: sect('#contact') },
    { t: 46800, y: max },
    { t: TOTAL, y: max },
  ].map((k) => ({ t: k.t, y: Math.min(max, Math.max(0, k.y)) }));
  return monotoneKeys(keys);
}
