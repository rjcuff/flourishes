import { during, spring } from '../engine/motion.js';
import { bit, logo, visit } from './logo.js';

const ART = '<g transform="matrix(1.02222 0 0 1.02222 5.697 5.933)"><path fill="#002991" d="M38.914 13.35c0 5.574-5.144 12.15-12.927 12.15H18.49l-.368 2.322L16.373 39H7.056l5.605-36h15.095c5.083 0 9.082 2.833 10.555 6.77a9.687 9.687 0 0 1 .603 3.58z"/><path fill="#60CDFF" d="M44.284 23.7A12.894 12.894 0 0 1 31.53 34.5h-5.206L24.157 48H14.89l1.483-9 1.75-11.178.367-2.322h7.497c7.773 0 12.927-6.576 12.927-12.15 3.825 1.974 6.055 5.963 5.37 10.35z"/><path fill="#008CFF" d="M38.914 13.35C37.31 12.511 35.365 12 33.248 12h-12.64L18.49 25.5h7.497c7.773 0 12.927-6.576 12.927-12.15z"/></g>';
const DISC = 'M0-7a7 7 0 1 1 0 14a7 7 0 1 1 0-14z';

// Leans in, and a coin jumps out.
export const paypal = logo({
  name: 'paypal', color: '#002991', length: 1040, impact: 150,
  sounds: [[0, 'tap', 0.4, 0], [145, 'success', 0.8, [12, 80, 20]]],
  art: ART,
  pose(time) {
    const push = -0.6 * during(time, 0, 80, 'out') + 1.6 * during(time, 80, 150) - spring(time - 150, 2.6, 0.5);
    return { x: 5 * push, size: 1 + 0.1 * push };
  },
  extra(time) {
    const go = during(time, 150, 700, 'linear');
    return bit(DISC, { x: 50 + 13 * go, y: 18 - 52 * go + 72 * go * go, size: 0.72 * visit(time, 145, 720), color: '#FFC43A' });
  },
});
