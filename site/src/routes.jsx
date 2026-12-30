import { code, pieces } from 'virtual:facts';
import { DOCS } from './docs.jsx';
import { LIBRARY, LOGOS } from './library.js';
import { PIECES } from './pieceList.js';
import { ABOUT, LINE, NAME } from './project.js';

// A page is loaded when someone goes there, so the first one is on the screen sooner.
const getPage = (file, load) => {
  const page = { file, Show: null, load: async () => { page.Show ??= (await load()).default; } };
  return page;
};
const HOME = getPage('Home', () => import('./pages/Home.jsx'));
const DETAIL = getPage('Detail', () => import('./pages/Detail.jsx'));
const PIECE = getPage('Piece', () => import('./pages/Piece.jsx'));
const DOC = getPage('Docs', () => import('./pages/Docs.jsx'));
const COMMUNITY = getPage('Community', () => import('./pages/Community.jsx'));
const PRICING = getPage('Pricing', () => import('./pages/Pricing.jsx'));
const ACCOUNT = getPage('Account', () => import('./pages/Account.jsx'));
const MISSING = getPage('NotFound', () => import('./pages/NotFound.jsx'));

export const loadAll = () => Promise.all([HOME, DETAIL, PIECE, DOC, COMMUNITY, PRICING, ACCOUNT, MISSING].map((page) => page.load()));

// Every page there is: { path, title, about, page, props, isPrivate }. Search engines skip a private one. The build writes a file for each of them.
export const ROUTES = [
  { path: '', title: `${NAME}: ${LINE}`, about: ABOUT, page: HOME },
  ...DOCS.map((doc) => ({ path: doc.path, title: `${doc.title}, ${NAME} docs`, about: doc.summary, page: DOC, props: { doc } })),
  { path: 'community', title: `Community, ${NAME}`, about: 'Flourishes people make for their own apps, and how to add yours.', page: COMMUNITY },
  { path: 'pricing', title: `Pro, ${NAME}`, about: 'Free to start. Pro gives your whole app one feel, from $4 a month.', page: PRICING },
  { path: 'account', title: `Your account, ${NAME}`, about: 'Sign in to Flourishes Pro.', page: ACCOUNT, isPrivate: true },
  ...LIBRARY.map((entry) => ({
    path: entry.name, title: `${entry.title}, an animated icon with sound and haptics, ${NAME}`, about: `${entry.about}. ${code[entry.name].use}`, page: DETAIL, props: { entry },
  })),
  ...LOGOS.map((entry) => ({
    path: entry.name, title: `${entry.title} logo with motion, sound and haptics, ${NAME}`, about: `${entry.about}. ${code[entry.name].use}`, page: DETAIL, props: { entry },
  })),
  ...PIECES.map((piece) => ({
    path: piece.name, title: `${piece.title} for React, with motion and sound, ${NAME}`, about: `${piece.about}. ${pieces[piece.name].use}`, page: PIECE, props: { piece },
  })),
];

export const NOT_FOUND = { path: '404', title: `Not found, ${NAME}`, about: ABOUT, page: MISSING, isPrivate: true };
export const findRoute = (path) => ROUTES.find((route) => route.path === path) ?? NOT_FOUND;
