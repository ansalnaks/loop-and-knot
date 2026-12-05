import { useCallback, useEffect, useRef, useState } from 'react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import useReducedMotion from './hooks/useReducedMotion.js';
import { PiecesProvider } from './components/PiecesContext.jsx';
import Loader from './components/Loader.jsx';
import Nav from './components/Nav.jsx';
import Hero from './components/Hero.jsx';
import FeaturedPieces from './components/FeaturedPieces.jsx';
import Process from './components/Process.jsx';
import ColourPicker from './components/ColourPicker.jsx';
import Reviews from './components/Reviews.jsx';
import Faq from './components/Faq.jsx';
import Contact from './components/Contact.jsx';
import Footer from './components/Footer.jsx';

// phase: loading -> intro (loader fades, hero animates in) -> done (scroll unlocked)
export default function App() {
  const reduce = useReducedMotion();
  const [pct, setPct] = useState(0);
  const [phase, setPhase] = useState('loading');
  const startRef = useRef(performance.now());
  const timerRef = useRef(0);

  const onProgress = useCallback((p) => setPct(p), []);

  const onReady = useCallback(() => {
    clearTimeout(timerRef.current);
    const wait = Math.max(0, (reduce ? 200 : 1300) - (performance.now() - startRef.current));
    timerRef.current = setTimeout(() => setPhase((p) => (p === 'loading' ? 'intro' : p)), wait);
  }, [reduce]);

  const onIntroDone = useCallback(() => setPhase('done'), []);

  useEffect(() => () => clearTimeout(timerRef.current), []);

  // The page cannot scroll while the loading screen and entrance animation play.
  useEffect(() => {
    const locked = phase !== 'done';
    document.body.classList.toggle('lock', locked);
    if (!locked) ScrollTrigger.refresh();
    return () => document.body.classList.remove('lock');
  }, [phase]);

  return (
    <PiecesProvider reduce={reduce}>
      <Loader pct={pct} hidden={phase !== 'loading'} />
      <Nav />
      <Hero
        reduce={reduce}
        play={phase !== 'loading'}
        onProgress={onProgress}
        onReady={onReady}
        onIntroDone={onIntroDone}
      />
      <main>
        <FeaturedPieces />
        <Process />
        <ColourPicker />
        <Reviews />
        <Faq />
        <Contact />
        <Footer />
      </main>
    </PiecesProvider>
  );
}
