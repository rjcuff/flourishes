import { RULES } from './words.js';

const paint = (code) => (text) => (process.stdout.isTTY && !process.env.NO_COLOR ? `\x1b[${code}m${text}\x1b[0m` : text);
const bold = paint(1);
const quiet = paint(2);
const pink = paint(95);

const SHOWN = 6; // of each kind

// The result of a scan, for people to read.
export function report({ files, spots, answering, score, deadSpots, unreadable }, { isFull = false } = {}) {
  if (spots === 0) return `\n  Read ${files} files, and found nothing to press. The scan reads React code.\n`;
  const out = ['', `  ${bold(`Feel score ${score}`)}   ${answering} of ${spots} spots answer when you touch them`, ''];
  for (const [rule, { title }] of Object.entries(RULES)) {
    const found = deadSpots.filter((spot) => spot.rule === rule);
    if (found.length === 0) continue;
    out.push(`  ${pink(String(found.length).padStart(3))}  ${bold(title)}`);
    for (const { path, line, label, flourish } of isFull ? found : found.slice(0, SHOWN)) {
      out.push(`       ${path}:${line}${label ? `  "${label}"` : ''}${flourish ? `  ${quiet(`try ${flourish}`)}` : ''}`);
    }
    if (!isFull && found.length > SHOWN) out.push(quiet(`       and ${found.length - SHOWN} more, see them with --all`));
    out.push('');
  }
  if (unreadable.length > 0) out.push(quiet(`  Could not read ${unreadable.join(', ')}`), '');
  out.push(deadSpots.length > 0 ? '  To fix them, ask your coding agent: "Use flourishes to fix the dead spots."' : '  No dead spots.', '');
  return out.join('\n');
}
