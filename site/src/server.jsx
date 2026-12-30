import { renderToString } from 'react-dom/server';
import { App } from './App.jsx';
import { loadAll, NOT_FOUND, ROUTES } from './routes.jsx';

await loadAll();

// Every page as html, for prerender.js.
export const pages = [...ROUTES, NOT_FOUND].map(({ path, title, about, page, isPrivate = false }) => ({ path, title, about, isPrivate, file: page.file, html: renderToString(<App path={path} />) }));
export { ADDRESS, REPOSITORY } from './project.js';
