import React, { useRef, useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Projects from './components/Projects';
import About from './components/About';
import Contact from './components/Contact';
import Footer from './components/Footer';
import ProjectDetail from './components/ProjectDetail';
import { Routes, Route, useLocation } from 'react-router-dom';
import Lenis from 'lenis';

const Home = () => (
  <>
    <Navbar />
    <main>
      <Hero />
      <Projects />
      <About />
      <Contact />
    </main>
    <Footer />
  </>
);

function App() {
  const lenisRef = useRef(null);
  const { pathname } = useLocation();

  useEffect(() => {
    // Initialize Lenis
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });

    lenisRef.current = lenis;

    function raf(time) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }

    requestAnimationFrame(raf);

    return () => {
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  // Handle scroll reset on route change
  useEffect(() => {
    if (lenisRef.current) {
      // Immediate scroll to top, killing any ongoing animation/momentum
      lenisRef.current.scrollTo(0, { immediate: true });
    }
  }, [pathname]);

  return (
    <div className="relative w-full min-h-screen bg-[#0a0e12] text-white overflow-hidden">
      {/* Global Background Blobs */}
      <div className="fixed top-[-10%] left-[-20%] md:top-[-20%] md:left-[-10%] w-[500px] md:w-[60%] h-[500px] md:h-[60%] bg-[#39C5BB]/20 rounded-full blur-[100px] md:blur-[120px] pointer-events-none z-0" />
      <div className="fixed bottom-[-10%] right-[-20%] md:bottom-[-20%] md:right-[-10%] w-[500px] md:w-[60%] h-[500px] md:h-[60%] bg-[#E5007F]/15 rounded-full blur-[100px] md:blur-[120px] pointer-events-none z-0" />

      {/* Content Wrapper */}
      <div className="relative z-10">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/project/:id" element={<><ProjectDetail /><Footer /></>} />
        </Routes>
      </div>
    </div>
  );
}

export default App;
