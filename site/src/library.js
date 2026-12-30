import * as logos from 'flourishes/logos';
import * as flourishes from 'flourishes/vanilla';
import { LOGOS as FACTS } from '../../agent/logos.js';

// What the page says about each flourish, in the order of the grid.
export const LIBRARY = [
  { name: 'liked', title: 'Liked', about: 'One soft beat, and its echo', group: 'Switches' },
  { name: 'saved', title: 'Saved', about: 'Drops in, fills with ink', group: 'Switches' },
  { name: 'sent', title: 'Sent', about: 'Leaves in a curve', group: 'Actions' },
  { name: 'copied', title: 'Copied', about: 'Slides over and signs', group: 'Actions' },
  { name: 'deleted', title: 'Deleted', about: 'The lid tips and shuts', group: 'Actions' },
  { name: 'added', title: 'Added', about: 'Drops in, the bag dips', group: 'Actions' },
  { name: 'uploaded', title: 'Uploaded', about: 'Leaves through the top', group: 'Actions' },
  { name: 'locked', title: 'Locked', about: 'Clicks home with the key', group: 'Switches' },
  { name: 'starred', title: 'Starred', about: 'Turns a point and lights up', group: 'Switches' },
  { name: 'followed', title: 'Followed', about: 'A nod, then a check', group: 'Switches' },
  { name: 'pinned', title: 'Pinned', about: 'Goes in, and trembles', group: 'Switches' },
  { name: 'hidden', title: 'Hidden', about: 'Blinks, and is crossed out', group: 'Switches' },
  { name: 'opened', title: 'Opened', about: 'Two lines meet, and cross', group: 'Switches' },
  { name: 'played', title: 'Played', about: 'Comes apart into pause', group: 'Switches' },
  { name: 'dimmed', title: 'Dimmed', about: 'Sun goes in, moon comes out', group: 'Switches' },
  { name: 'muted', title: 'Muted', about: 'The waves go back in', group: 'Switches' },
  { name: 'expanded', title: 'Expanded', about: 'Flips over and settles', group: 'Switches' },
  { name: 'checked', title: 'Checked', about: 'Fills up, then the check', group: 'Switches' },
  { name: 'reacted', title: 'Reacted', about: 'Blinks, and grins', group: 'Switches' },
  { name: 'voted', title: 'Voted', about: 'Ducks, and jumps a step up', group: 'Switches' },
  { name: 'recorded', title: 'Recorded', about: 'The dot turns into stop', group: 'Switches' },
  { name: 'connected', title: 'Connected', about: 'Two ends click together', group: 'Switches' },
  { name: 'filtered', title: 'Filtered', about: 'Two knobs slide past each other', group: 'Switches' },
  { name: 'approved', title: 'Approved', about: 'Down first, then up for real', group: 'Switches' },
  { name: 'silenced', title: 'Silenced', about: 'Ducks, and is crossed out', group: 'Switches' },
  { name: 'published', title: 'Published', about: 'Turns half around the world', group: 'Actions' },
  { name: 'mailed', title: 'Mailed', about: 'A last look, then the flap shuts', group: 'Actions' },
  { name: 'translated', title: 'Translated', about: 'One turns over, the other answers', group: 'Actions' },
  { name: 'generated', title: 'Generated', about: 'Turns, and lights up two more', group: 'Actions' },
  { name: 'joined', title: 'Joined', about: 'Wakes up, and looks around', group: 'Actions' },
  { name: 'called', title: 'Called', about: 'Shakes, and rings out', group: 'Actions' },
  { name: 'captured', title: 'Captured', about: 'The lens shuts and opens', group: 'Actions' },
  { name: 'granted', title: 'Granted', about: 'Goes in, and turns over', group: 'Actions' },
  { name: 'switched', title: 'Switched', about: 'Four rooms trade places', group: 'Actions' },
  { name: 'launched', title: 'Launched', about: 'Crouches, and takes off', group: 'Actions' },
  { name: 'located', title: 'Located', about: 'Jumps, and lands on the spot', group: 'Actions' },
  { name: 'gifted', title: 'Gifted', about: 'A look inside, and the lid drops', group: 'Actions' },
  { name: 'adjusted', title: 'Adjusted', about: 'Two teeth on, and a click', group: 'Actions' },
  { name: 'commented', title: 'Commented', about: 'Pops up, and writes', group: 'Actions' },
  { name: 'searched', title: 'Searched', about: 'Looks around, and finds it', group: 'Actions' },
  { name: 'reminded', title: 'Reminded', about: 'Once around, then it stops hard', group: 'Actions' },
  { name: 'shared', title: 'Shared', about: 'Reaches out to two others', group: 'Actions' },
  { name: 'downloaded', title: 'Downloaded', about: 'Falls into the tray', group: 'Actions' },
  { name: 'edited', title: 'Edited', about: 'Writes a line', group: 'Actions' },
  { name: 'archived', title: 'Archived', about: 'Slides in under the lid', group: 'Actions' },
  { name: 'undone', title: 'Undone', about: 'The arrow pulls back', group: 'Actions' },
  { name: 'refreshed', title: 'Refreshed', about: 'Once round, then a click', group: 'Actions' },
  { name: 'scheduled', title: 'Scheduled', about: 'Flips, and marks the day', group: 'Actions' },
  { name: 'loading', title: 'Loading', about: 'Goes round until it knows', group: 'Status' },
  { name: 'paid', title: 'Paid', about: 'Slides through, gets signed', group: 'Status' },
  { name: 'lit', title: 'Lit', about: 'Flares up, and burns steady', group: 'Status' },
  { name: 'won', title: 'Won', about: 'Held up high, the star turns in', group: 'Status' },
  { name: 'warned', title: 'Warned', about: 'Rocks on its foot', group: 'Status' },
  { name: 'celebrated', title: 'Celebrated', about: 'One pop, and it all hangs in the air', group: 'Status' },
  { name: 'done', title: 'Done', about: 'Opens up with a check', group: 'Status' },
  { name: 'failed', title: 'Failed', about: 'A short, firm no', group: 'Status' },
  { name: 'notified', title: 'Notified', about: 'Swings, and the dot answers', group: 'Status' },
].map((entry) => {
  const flourish = flourishes[entry.name];
  // Here every icon is on show, so they all go back to rest when they are done.
  return { ...entry, flourish: { ...flourish, toggles: false, keeps: false } };
});

// What the page says about each logo. The names and the order come from agent/logos.js.
const ABOUT_LOGOS = {
  google: 'Hops up, and four dots answer',
  apple: 'One deep click, and a ring',
  github: 'Two hops, and a week of green',
  x: 'Pulled tight, and let go',
  discord: 'Shakes, and somebody is typing',
  figma: 'A cursor picks it up',
  notion: 'Drops into place, and kicks up dust',
  linear: 'Away and back, with a trail',
  stripe: 'Swiped, and approved',
  paypal: 'Leans in, and a coin jumps out',
  spotify: 'Three beats, and each one travels',
  youtube: 'Presses play, and the bar runs',
  instagram: 'Takes a picture, and gets a heart',
  chatgpt: 'Thinks for a moment, and answers',
  claude: 'Opens up, and gives off sparks',
};
export const LOGOS = Object.entries(FACTS).map(([name, { title }]) => ({ name, title, about: ABOUT_LOGOS[name], group: 'Logos', flourish: logos[name] }));

export const EVERYTHING = [...LIBRARY, ...LOGOS];
export const GROUPS = ['All', 'Actions', 'Switches', 'Status', 'Logos'].map((name) => ({
  name, entries: EVERYTHING.filter(({ group }) => name === 'All' || group === name),
}));
