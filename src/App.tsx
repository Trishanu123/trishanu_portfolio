import React, { Suspense, lazy } from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';
import { AnimatePresence, MotionConfig } from 'framer-motion';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';

// Secondary pages are split into their own chunks and loaded on demand.
// If a chunk is missing (the site was redeployed while this tab was open),
// reload once to pick up the new version instead of showing a blank page.
const RELOAD_KEY = 'chunk-reload';
const lazyPage = (load: () => Promise<{ default: React.ComponentType }>) =>
  lazy(() =>
    load()
      .then((module) => {
        sessionStorage.removeItem(RELOAD_KEY);
        return module;
      })
      .catch((error) => {
        if (!sessionStorage.getItem(RELOAD_KEY)) {
          sessionStorage.setItem(RELOAD_KEY, '1');
          window.location.reload();
          return new Promise<never>(() => {});
        }
        throw error;
      })
  );

const Projects = lazyPage(() => import('./pages/Projects'));
const Contact = lazyPage(() => import('./pages/Contact'));
const Resume = lazyPage(() => import('./pages/Resume'));
const Achievements = lazyPage(() => import('./pages/Achievements'));
const Impact = lazyPage(() => import('./pages/Impact'));

const PageFallback = () => <div className="min-h-screen" aria-busy="true" />;

const SITE_TITLE = 'Trishanu Roy | AI/ML Engineer & Robotics Innovator';
const PAGE_TITLES: Record<string, string> = {
  '/cv': 'CV',
  '/projects': 'Projects',
  '/achievements': 'Awards',
  '/impact': 'Impact & Outreach',
  '/contact': 'Contact',
};

// Scroll to top and update the tab title on route change
const RouteEffects = () => {
  const { pathname } = useLocation();
  React.useEffect(() => {
    window.scrollTo(0, 0);
    const page = PAGE_TITLES[pathname];
    document.title = page ? `${page} | Trishanu Roy` : SITE_TITLE;
  }, [pathname]);
  return null;
};

const App: React.FC = () => {
  return (
    <MotionConfig reducedMotion="user">
    <div className="bg-ink text-silk min-h-screen font-sans">
      <a
        href="#main-content"
        onClick={(e) => {
          // HashRouter owns the URL hash, so move focus manually.
          e.preventDefault();
          document.getElementById('main-content')?.focus();
        }}
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:px-4 focus:py-2 focus:rounded focus:bg-gold focus:text-ink focus:font-semibold"
      >
        Skip to content
      </a>
      <RouteEffects />
      <Navbar />
      
      <main id="main-content" tabIndex={-1} className="relative z-10 outline-none">
        <AnimatePresence mode="wait">
          <Suspense fallback={<PageFallback />}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/cv" element={<Resume />} />
            <Route path="/projects" element={<Projects />} />
            <Route path="/achievements" element={<Achievements />} />
            <Route path="/impact" element={<Impact />} />
            <Route path="/contact" element={<Contact />} />
          </Routes>
          </Suspense>
        </AnimatePresence>
      </main>

      <Footer />
      
    </div>
    </MotionConfig>
  );
};

export default App;