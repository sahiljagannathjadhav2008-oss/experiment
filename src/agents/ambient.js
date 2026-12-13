import { rng } from './rng.js';
import { $$, pageRect } from './dom.js';
import { CancelledError } from './Scheduler.js';

/**
 * Ambient mode — after the build, agents keep gentle, purposeful background
 * activity: they drift to visible built elements, "review" them and move on.
 * Positions hug element corners/edges so a cursor never sits on top of text,
 * and cursors are pointer-events:none anyway.
 */
const NOTES = { default: ['reviewing layout', 'checking spacing', 'polishing details', 'testing hover', 'tuning easing', 'proofreading'] };

export function startAmbient({ agents, scheduler, actions, count = 5, seed = 7 }) {
  let stopped = false;
  const rand = rng(seed);
  const active = agents.slice(0, count);

  const visibleTargets = () =>
    $$('[data-amb]').filter((el) => {
      const r = el.getBoundingClientRect();
      return r.bottom > 80 && r.top < window.innerHeight - 40 && r.width > 40 && r.height > 20;
    });

  const loop = async (agent, i) => {
    agent.mode = 'ambient';
    agent.visible = true;
    await scheduler.sleep(400 + i * 650).catch(() => {});
    while (!stopped) {
      try {
        const targets = visibleTargets();
        if (targets.length) {
          const el = targets[Math.floor(rand() * targets.length)];
          const r = pageRect(el);
          // Park on an edge (right/bottom/top-left), outside the text block.
          const side = Math.floor(rand() * 3);
          const x = side === 0 ? r.x + r.w - 6 : side === 1 ? r.x + r.w * (0.2 + rand() * 0.6) : r.x + 4;
          const y = side === 0 ? r.y + r.h * (0.2 + rand() * 0.6) : side === 1 ? r.y + r.h + 8 : r.y - 6;
          const notes = NOTES.default;
          agent.label = notes[Math.floor(rand() * notes.length)];
          await agent.moveTo(x, y, { duration: 1100 + rand() * 900 });
          el.classList.add('amb-hover');
          if (rand() > 0.55) {
            agent.click();
            actions.r.ripple(agent.pos.x, agent.pos.y, agent.color);
          }
          await scheduler.sleep(1100 + rand() * 1600);
          el.classList.remove('amb-hover');
        } else {
          await scheduler.sleep(800);
        }
        await scheduler.sleep(500 + rand() * 1500);
      } catch (e) {
        if (e instanceof CancelledError) return;
        throw e;
      }
    }
  };

  active.forEach((a, i) => loop(a, i));
  return () => {
    stopped = true;
    $$('.amb-hover').forEach((e) => e.classList.remove('amb-hover'));
  };
}
