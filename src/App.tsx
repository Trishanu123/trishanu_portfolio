import React, { Suspense, lazy } from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';
import { AnimatePresence, MotionConfig } from 'framer-motion';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';

// Secondary pages are split into their own chunks and loaded on demand.
const Projects = lazy(() => import('./pages/Projects'));
const Contact = lazy(() => import('./pages/Contact'));
const Resume = lazy(() => import('./pages/Resume'));
const Achievements = lazy(() => import('./pages/Achievements'));
const Impact = lazy(() => import('./pages/Impact'));

const PageFallback = () => <div className="min-h-screen" aria-busy="true" />;

const SITE_TITLE = 'Trishanu Roy | AI/ML Engineer & Robotics Innovator';
const PAGE_TITLES: Record<string, string> = {
  '/cv': 'CV',
  '/projects': 'Projects',
  '/achievements': 'Achievements',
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
    <div className="bg-bg-dark text-white min-h-screen font-sans selection:bg-neon-cyan selection:text-black">
      <a
        href="#main-content"
        onClick={(e) => {
          // HashRouter owns the URL hash, so move focus manually.
          e.preventDefault();
          document.getElementById('main-content')?.focus();
        }}
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:px-4 focus:py-2 focus:rounded focus:bg-neon-cyan focus:text-black focus:font-semibold"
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
      
      {/* Background grain texture effect */}
      <div className="fixed inset-0 pointer-events-none opacity-[0.03] z-[60] grain" aria-hidden="true" />
    </div>
    </MotionConfig>
  );
};

export default App;