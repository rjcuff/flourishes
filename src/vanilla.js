// What people get from 'flourishes/vanilla': everything, without React.
export * from './flourishes/index.js';
export { addFlourish, connectFlourish } from './engine/connect.js';
export { createPlayer, drawFlourish } from './engine/player.js';
export { fromData } from './engine/fromData.js';
export { addSounds } from './sound/ownSounds.js';
export { play as playSound } from './sound/play.js';
export { addTapBuzz } from './sound/tapBuzz.js';
export { getMuted, onMutedChange, setMuted } from './sound/speaker.js';
