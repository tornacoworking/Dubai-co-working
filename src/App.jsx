import { useEffect } from 'react';
import { Routes, Route, Navigate, useLocation } from 'react-router-dom';
import Homepage from './home/Homepage';
import Navbar from './navbar/Navbar';
import WhatsAppButton from './components/WhatsAppButton';
import { cityNames } from './home/homedata';

const SITE_NAME = 'DubaiCoworking';

const HOME_SEO = {
  title: `Coworking Space in Dubai | Private Offices, Dedicated Desks & Virtual Offices | ${SITE_NAME}`,
  description: `Find and book coworking spaces, private offices, dedicated desks, meeting rooms and virtual offices across ${cityNames.length}+ areas in Dubai, including Business Bay, DIFC, JLT and Dubai Marina. Get a free quote with ${SITE_NAME}.`,
  structuredData: {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: SITE_NAME,
    description: 'Marketplace for coworking spaces, private offices and virtual offices in Dubai.',
    areaServed: { '@type': 'City', name: 'Dubai' },
  },
};

// Works out the title and description for the current URL. Only the home page exists for now.
const resolveSeo = () => HOME_SEO;

const upsertHeadTag = (selector, tagName, attributes) => {
  let element = document.head.querySelector(selector);
  if (!element) {
    element = document.createElement(tagName);
    document.head.appendChild(element);
  }
  Object.entries(attributes).forEach(([name, value]) => element.setAttribute(name, value));
};

// Keeps document.title, the meta description, the canonical link and the Open Graph tags in sync with the route.
const SeoManager = () => {
  const { pathname } = useLocation();

  useEffect(() => {
    const { title, description, structuredData } = resolveSeo(pathname);
    const canonical = `${window.location.origin}${pathname === '/' ? '/' : pathname.replace(/\/+$/, '')}`;

    document.title = title;
    upsertHeadTag('meta[name="description"]', 'meta', { name: 'description', content: description });
    upsertHeadTag('link[rel="canonical"]', 'link', { rel: 'canonical', href: canonical });
    upsertHeadTag('meta[property="og:title"]', 'meta', { property: 'og:title', content: title });
    upsertHeadTag('meta[property="og:description"]', 'meta', { property: 'og:description', content: description });
    upsertHeadTag('meta[property="og:url"]', 'meta', { property: 'og:url', content: canonical });
    upsertHeadTag('meta[property="og:type"]', 'meta', { property: 'og:type', content: 'website' });
    upsertHeadTag('meta[property="og:site_name"]', 'meta', { property: 'og:site_name', content: SITE_NAME });

    document.head.querySelector('script[data-seo-ld]')?.remove();
    if (structuredData) {
      const script = document.createElement('script');
      script.type = 'application/ld+json';
      script.setAttribute('data-seo-ld', 'true');
      script.textContent = JSON.stringify(structuredData);
      document.head.appendChild(script);
    }
  }, [pathname]);

  return null;
};

const App = () => {
  return (
    <div className="w-full max-w-[1440px] mx-auto min-h-screen overflow-x-hidden flex flex-col bg-white">
      <SeoManager />
      <Navbar />
      <main className="flex-grow w-full">
        <Routes>
          <Route path="/" element={<Homepage />} />
          {/* City, office and virtual-office pages are not built yet: send them to the home page. */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>
      <WhatsAppButton />
    </div>
  );
};

export default App;
