// Two moments of one flourish are the same text with other numbers in it.
// So a moment in between is that text, with every number in between.
const NUMBER = /#[0-9a-f]{6}|-?\d*\.?\d+/gi;

// share goes from 0 (all of from) to 1 (all of to).
export function mixDrawings(from, to, share) {
  if (share >= 1 || from === to) return to;
  const starts = from.match(NUMBER) ?? [];
  const ends = to.match(NUMBER) ?? [];
  // A part came or went, so there is nothing to mix it with.
  if (starts.length !== ends.length || from.replace(NUMBER, '') !== to.replace(NUMBER, '')) return to;
  let i = 0;
  return to.replace(NUMBER, (end) => {
    const start = starts[i++];
    if (start === end || end[0] === '#') return end;
    return String(Math.round((Number(start) + (end - start) * share) * 100) / 100);
  });
}
