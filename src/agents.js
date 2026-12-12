import { clonePortfolio } from './content.js';
// A deterministic local build-command engine. It is intentionally not presented as an LLM.
export function runBuildCommand(state, raw) {
  const text = String(raw || '').trim();
  if (!text) return { state, message: 'Type a build command first.' };
  const next = structuredClone(state);
  let match;
  if ((match = text.match(/^set headline\s*:\s*(.+)$/i))) {
    next.headline = match[1].replace(/\\n/g, '\n');
    return { state: next, message: 'Updated the hero headline.' };
  }
  if ((match = text.match(/^set accent\s*:\s*(#[0-9a-f]{6})$/i))) {
    next.accent = match[1];
    return { state: next, message: `Accent changed to ${match[1]}.` };
  }
  if ((match = text.match(/^add section\s*:\s*(.+)$/i))) {
    const id = match[1].toLowerCase().replace(/[^a-z0-9-]/g, '-');
    if (!id || next.sections.includes(id)) return { state, message: 'That section already exists or has an invalid name.' };
    next.sections.splice(Math.max(1, next.sections.length - 1), 0, id);
    return { state: next, message: `Added a ${id} section placeholder to the page.` };
  }
  if (/reset portfolio/i.test(text)) return { state: clonePortfolio(), message: 'Portfolio reset to the starter content.' };
  return { state, message: 'Command not recognised. Try “set headline: …”, “set accent: #ff3038”, “add section: testimonials” or “reset portfolio”.' };
}
