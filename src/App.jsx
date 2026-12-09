import { useEffect } from 'react';
import { Routes, Route, Navigate, useLocation } from 'react-router-dom';
import Homepage from './home/Homepage';
import Navbar from './navbar/Navbar';
import WhatsAppButton from './components/WhatsAppButton';
import { cityNames } from './home/homedata';
import BusinessBayPage from './pages/business-bay/BusinessBay';
import { allBusinessBayOfficeCards } from './pages/business-bay/businessBayData';
import DowntownDubaiPage from './pages/downtown-dubai/DowntownDubai';
import { allDowntownDubaiOfficeCards } from './pages/downtown-dubai/downtownDubaiData';
import DifcPage from './pages/difc/Difc';
import { allDifcOfficeCards } from './pages/difc/difcData';
import JumeirahLakeTowersPage from './pages/jumeirah-lake-towers/JumeirahLakeTowers';
import { allJumeirahLakeTowersOfficeCards } from './pages/jumeirah-lake-towers/jumeirahLakeTowersData';
import DubaiMarinaPage from './pages/dubai-marina/DubaiMarina';
import { allDubaiMarinaOfficeCards } from './pages/dubai-marina/dubaiMarinaData';
import InternetCityPage from './pages/internet-city/InternetCity';
import { allInternetCityOfficeCards } from './pages/internet-city/internetCityData';
import SheikhZayedRoadPage from './pages/sheikh-zayed-road/SheikhZayedRoad';
import { allSheikhZayedRoadOfficeCards } from './pages/sheikh-zayed-road/sheikhZayedRoadData';
import BurDubaiPage from './pages/bur-dubai/BurDubai';
import { allBurDubaiOfficeCards } from './pages/bur-dubai/burDubaiData';
import AlBarshaPage from './pages/al-barsha/AlBarsha';
import { allAlBarshaOfficeCards } from './pages/al-barsha/alBarshaData';
import DeiraPage from './pages/deira/Deira';
import { allDeiraOfficeCards } from './pages/deira/deiraData';
import MediaCityPage from './pages/media-city/MediaCity';
import { allMediaCityOfficeCards } from './pages/media-city/mediaCityData';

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

// City listing pages: the name and sub-areas used in the title and description, plus the cards shown.
const CITY_PAGES = {
  '/coworking/business-bay': {
    city: 'Business Bay, Dubai',
    highlights: 'Marasi Drive, Bay Square',
    cards: allBusinessBayOfficeCards,
  },
  '/coworking/downtown-dubai': {
    city: 'Downtown Dubai',
    highlights: 'Emaar Square, Boulevard Plaza',
    cards: allDowntownDubaiOfficeCards,
  },
  '/coworking/difc': {
    city: 'and near DIFC, Dubai',
    highlights: 'Gate Avenue, Emirates Towers',
    cards: allDifcOfficeCards,
  },
  '/coworking/jumeirah-lake-towers': {
    city: 'Jumeirah Lake Towers (JLT), Dubai',
    highlights: 'Almas Tower, One JLT',
    cards: allJumeirahLakeTowersOfficeCards,
  },
  '/coworking/dubai-marina': {
    city: 'Dubai Marina and JBR, Dubai',
    highlights: 'Marina Plaza, Al Habtoor Business Tower',
    cards: allDubaiMarinaOfficeCards,
  },
  '/coworking/internet-city': {
    city: 'Dubai Internet City',
    highlights: 'in5 Tech, Innovation Hub',
    cards: allInternetCityOfficeCards,
  },
  '/coworking/sheikh-zayed-road': {
    city: 'Sheikh Zayed Road, Dubai',
    highlights: 'Dubai World Trade Centre, One Central',
    cards: allSheikhZayedRoadOfficeCards,
  },
  '/coworking/bur-dubai': {
    city: 'Bur Dubai',
    highlights: 'Burjuman, Oud Metha',
    cards: allBurDubaiOfficeCards,
  },
  '/coworking/al-barsha': {
    city: 'Al Barsha, Dubai',
    highlights: 'Barsha Heights, Mall of the Emirates',
    cards: allAlBarshaOfficeCards,
  },
  '/coworking/deira': {
    city: 'Deira, Dubai',
    highlights: 'Port Saeed, Al Garhoud',
    cards: allDeiraOfficeCards,
  },
  '/coworking/media-city': {
    city: 'Dubai Media City',
    highlights: 'Concord Tower, Media One Tower',
    cards: allMediaCityOfficeCards,
  },
};

// SEO for a city listing page, built from the cards shown on it.
const buildCitySeo = ({ city, highlights, cards }) => {
  const count = cards.length;
  const monthly = cards
    .filter((card) => card.period === '/ Month' && card.price.startsWith('AED'))
    .map((card) => Number(card.price.replace(/\D/g, '')));
  const from = monthly.length > 0 ? `AED ${Math.min(...monthly).toLocaleString('en-US')}` : '';
  return {
    title: `Coworking Space in ${city} | ${count} Workspaces${from ? ` | Monthly from ${from}` : ''} | ${SITE_NAME}`,
    description: `Compare ${count} coworking spaces and business centres in ${city}, across ${highlights} and more${from ? `, with monthly plans from ${from}` : ''}. Get a free quote.`,
    structuredData: {
      '@context': 'https://schema.org',
      '@type': 'ItemList',
      name: `Coworking spaces in ${city}`,
      numberOfItems: count,
      itemListElement: cards.map((card, index) => ({
        '@type': 'ListItem',
        position: index + 1,
        item: {
          '@type': 'LocalBusiness',
          name: card.name,
          address: { '@type': 'PostalAddress', streetAddress: card.location, addressLocality: 'Dubai', addressCountry: 'AE' },
        },
      })),
    },
  };
};

// Works out the title and description for the current URL.
const resolveSeo = (pathname) => {
  const page = CITY_PAGES[pathname.replace(/\/+$/, '')];
  return page ? buildCitySeo(page) : HOME_SEO;
};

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
          <Route path="/coworking/business-bay" element={<BusinessBayPage />} />
          <Route path="/coworking/downtown-dubai" element={<DowntownDubaiPage />} />
          <Route path="/coworking/difc" element={<DifcPage />} />
          <Route path="/coworking/jumeirah-lake-towers" element={<JumeirahLakeTowersPage />} />
          <Route path="/coworking/dubai-marina" element={<DubaiMarinaPage />} />
          <Route path="/coworking/internet-city" element={<InternetCityPage />} />
          <Route path="/coworking/media-city" element={<MediaCityPage />} />
          <Route path="/coworking/sheikh-zayed-road" element={<SheikhZayedRoadPage />} />
          <Route path="/coworking/deira" element={<DeiraPage />} />
          <Route path="/coworking/bur-dubai" element={<BurDubaiPage />} />
          <Route path="/coworking/al-barsha" element={<AlBarshaPage />} />
          {/* Other city pages and virtual-office pages are not built yet: send them to the home page. */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>
      <WhatsAppButton />
    </div>
  );
};

export default App;
