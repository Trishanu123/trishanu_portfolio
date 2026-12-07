import React, { Suspense, lazy } from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';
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

// Helper to scroll to top on route change
const ScrollToTop = () => {
  const { pathname } = useLocation();
  React.useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
};

const App: React.FC = () => {
  return (
    <div className="bg-bg-dark text-white min-h-screen font-sans selection:bg-neon-cyan selection:text-black">
      <ScrollToTop />
      <Navbar />
      
      <main className="relative z-10">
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
      <div className="fixed inset-0 pointer-events-none opacity-[0.03] z-[60] bg-[url('https://grainy-gradients.vercel.app/noise.svg')]" />
    </div>
  );
};

export default App;