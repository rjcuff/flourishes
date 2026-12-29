import * as flourishes from 'flourishes/vanilla';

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
  { name: 'shared', title: 'Shared', about: 'Reaches out to two others', group: 'Actions' },
  { name: 'downloaded', title: 'Downloaded', about: 'Falls into the tray', group: 'Actions' },
  { name: 'edited', title: 'Edited', about: 'Writes a line', group: 'Actions' },
  { name: 'archived', title: 'Archived', about: 'Slides in under the lid', group: 'Actions' },
  { name: 'undone', title: 'Undone', about: 'The arrow pulls back', group: 'Actions' },
  { name: 'refreshed', title: 'Refreshed', about: 'Once round, then a click', group: 'Actions' },
  { name: 'scheduled', title: 'Scheduled', about: 'Flips, and marks the day', group: 'Actions' },
  { name: 'loading', title: 'Loading', about: 'Goes round until it knows', group: 'Status' },
  { name: 'paid', title: 'Paid', about: 'Slides through, gets signed', group: 'Status' },
  { name: 'done', title: 'Done', about: 'Opens up with a check', group: 'Status' },
  { name: 'failed', title: 'Failed', about: 'A short, firm no', group: 'Status' },
  { name: 'notified', title: 'Notified', about: 'Swings, and the dot answers', group: 'Status' },
].map((entry) => {
  const flourish = flourishes[entry.name];
  // Here every icon is on show, so they all go back to rest when they are done.
  return { ...entry, flourish: { ...flourish, toggles: false, keeps: false } };
});

export const GROUPS = ['All', 'Actions', 'Switches', 'Status'].map((name) => ({
  name, entries: LIBRARY.filter(({ group }) => name === 'All' || group === name),
}));
