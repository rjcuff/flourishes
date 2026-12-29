// What each kind of dead spot means, and how to bring it to life.
export const RULES = {
  press: {
    title: 'Nothing moves when you press it',
    fix: 'Give it a pressed state, like active:scale-[0.97] with a 150 ms ease-out transition. If it is one of the main things people do here and a flourish fits, use that instead.',
  },
  wait: {
    title: 'It works in the background and does not say so',
    fix: 'Show that it is busy from the press until the answer, for example with loading and its until option.',
  },
  fail: {
    title: 'It fails and nobody hears about it',
    fix: 'Tell people what went wrong and what they can do. failed gives it a shake and a sound.',
  },
  copy: {
    title: 'It copies, but nothing says that it worked',
    fix: 'Confirm it in the button itself. copied turns the page into a check.',
  },
  mouse: {
    title: 'It only works with a mouse',
    fix: 'Make it a real <button>, so that it works with a keyboard and has a pressed state.',
  },
};
