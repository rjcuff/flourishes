import { useEffect } from 'react';
import { Footer } from './parts/Footer.jsx';
import { Header } from './parts/Header.jsx';
import { useRoute } from './parts/useRoute.js';
import { findRoute } from './routes.jsx';

export function App({ path }) {
  const route = useRoute(path);
  const { path: name, title, page: { file, Show }, props } = findRoute(route);
  useEffect(() => { document.title = title; }, [title]);
  return (
    <>
      <Header route={route} />
      <main><Show key={file === 'Docs' ? file : name} {...props} /></main>
      <Footer />
    </>
  );
}
