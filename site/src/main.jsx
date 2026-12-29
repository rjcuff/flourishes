import '@fontsource-variable/geist';
import '@fontsource-variable/geist-mono';
import './styles.css';
import { createRoot, hydrateRoot } from 'react-dom/client';
import { App } from './App.jsx';
import { getRoute } from './parts/useRoute.js';
import { findRoute, loadAll } from './routes.jsx';

const root = document.getElementById('root');
const path = getRoute();
await findRoute(path).page.load();

// The build has already written the page into root. While you work on it, root is empty.
const app = <App path={path} />;
if (root.firstElementChild) hydrateRoot(root, app); else createRoot(root).render(app);

// The other pages come in when there is nothing else to do, so going there takes no time.
setTimeout(() => loadAll().catch(() => {}), 2500);
