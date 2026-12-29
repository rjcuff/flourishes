import { useEffect, useState } from 'react';
import { flushSync } from 'react-dom';
import { findRoute } from '../routes.jsx';

export const getRoute = () => location.pathname.replace(/^\/|\/$/g, '');

function showPlace() {
  const place = document.getElementById(location.hash.slice(1));
  if (place) place.scrollIntoView(); else window.scrollTo({ top: 0, behavior: 'instant' });
}

// The path is the name of a page, like docs or liked, and nothing for the home page. A # is a place on it.
// Links are normal links. A press on one changes the page without loading it again.
export function useRoute(first) {
  const [route, setRoute] = useState(first);
  useEffect(() => {
    async function update() {
      const { page } = findRoute(getRoute());
      if (!page.Show) {
        try { await page.load(); } catch { location.reload(); return; } // there is a newer version of the site
      }
      flushSync(() => setRoute(getRoute()));
    }
    function press(event) {
      const link = event.target.closest?.('a[href^="/"]:not([href$=".txt"])');
      if (!link || event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      if (link.href !== location.href) history.pushState(null, '', link.href);
      update().then(showPlace);
    }
    const back = () => { update(); };
    document.addEventListener('click', press);
    window.addEventListener('popstate', back);
    return () => {
      document.removeEventListener('click', press);
      window.removeEventListener('popstate', back);
    };
  }, []);
  return route;
}
