import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { createTeddy } from '../three/teddy.js';
import { STAGES } from '../data/content.js';
import CategoryStrip from './CategoryStrip.jsx';

gsap.registerPlugin(ScrollTrigger);

/*
 * The pinned top section. The page stays pinned for 5 screens of scrolling while a
 * teddy is wound from thread in the panel on the right. Scroll back up to unwind it.
 */
export default function Hero({ reduce, play, onProgress, onReady, onIntroDone }) {
  const stageRef = useRef(null);
  const panelRef = useRef(null);
  const barRef = useRef(null);
  const pctRef = useRef(null);
  const teddyRef = useRef(null);
  const ctxRef = useRef(null);
  const playedRef = useRef(false);
  const cb = useRef({});
  cb.current = { onProgress, onReady, onIntroDone };
  const [stage, setStage] = useState(0);
  const [noGL, setNoGL] = useState(false);

  // Build the 3D scene, wind the loading bar while its threads are made, and pin the section.
  useEffect(() => {
    const teddy = createTeddy({ panel: panelRef.current, reduce });
    teddyRef.current = teddy;
    let cancelled = false;
    let raf = 0;

    if (!teddy.ok) {
      setNoGL(true);
      cb.current.onProgress(1);
      cb.current.onReady();
      return () => teddy.dispose();
    }

    let lastIdx = -1;
    let lastPct = -1;
    teddy.onCaption((P) => {
      let idx = 0;
      for (let i = 0; i < STAGES.length; i++) if (P >= STAGES[i].at) idx = i;
      if (idx !== lastIdx) { lastIdx = idx; setStage(idx); }
      const pc = Math.round(P * 100);
      if (pc !== lastPct) {
        lastPct = pc;
        if (pctRef.current) pctRef.current.textContent = `${pc}%`;
        if (barRef.current) barRef.current.style.width = `${pc}%`;
      }
    });

    const trigger = ScrollTrigger.create({
      trigger: stageRef.current,
      start: 'top top',
      end: () => `+=${Math.round(window.innerHeight * 5)}`,
      pin: true,
      scrub: true,
      anticipatePin: 1,
      invalidateOnRefresh: true,
      onUpdate: (self) => { teddy.state.scroll = self.progress; },
    });

    const build = () => {
      if (cancelled) return;
      try {
        const r = teddy.step();
        cb.current.onProgress(r.progress);
        if (r.done) cb.current.onReady();
        else raf = requestAnimationFrame(build);
      } catch (err) {
        console.error('3D build failed', err);
        cb.current.onProgress(1);
        cb.current.onReady();
      }
    };
    build();

    return () => {
      cancelled = true;
      cancelAnimationFrame(raf);
      trigger.kill(true);
      teddy.dispose();
      teddyRef.current = null;
    };
  }, [reduce]);

  // Entrance animation once the loading screen has gone.
  useEffect(() => {
    if (!play || playedRef.current) return;
    playedRef.current = true;
    const teddy = teddyRef.current;
    ctxRef.current = gsap.context(() => {
      const tl = gsap.timeline({ onComplete: () => cb.current.onIntroDone() });
      tl.from('.copy > *', { opacity: 0, y: 24, duration: 0.8, stagger: 0.09, ease: 'power2.out' })
        .from('.cats', { opacity: 0, y: 20, duration: 0.6 }, '<0.3');
      if (teddy && teddy.ok) {
        tl.to(teddy.state, { intro: 1, duration: 1.4, ease: 'back.out(1.4)' }, '<0.1')
          .to(teddy.state, { base: 0.06, duration: 1.4, ease: 'power1.inOut' }, '-=0.4');
      }
    }, stageRef);
  }, [play]);

  useEffect(() => () => ctxRef.current && ctxRef.current.revert(), []);

  return (
    <section id="top">
      <div id="stage" ref={stageRef}>
        <div className="hero">
          <div className="copy">
            <div className="eyebrow">Handmade crochet accessories</div>
            <h1>
              Handmade Crochet Accessories,{' '}
              <span className="uline">
                Looped with Love
                <svg viewBox="0 0 300 12" preserveAspectRatio="none" aria-hidden="true">
                  <path d="M2 8 C60 2, 120 12, 180 5 S270 7, 298 4" stroke="#BF4A0A" strokeWidth="3" fill="none" strokeLinecap="round" />
                </svg>
              </span>
            </h1>
            <p className="sub">Scrunchies, bag charms, flower clips and cuddly keepsakes, crocheted one stitch at a time in soft cotton yarn.</p>
            <div className="btns">
              <a className="cta" href="#shop">Shop Now &rarr;</a>
              <a className="ghost" href="#contact">Custom Orders</a>
            </div>
            <div className="prog">
              <div className="prog-top"><span>{STAGES[stage].label}</span><span ref={pctRef}>0%</span></div>
              <div className="bar"><i ref={barRef} /></div>
              <p className="hint">{noGL ? '3D needs WebGL, which is not available in this browser.' : 'Scroll to wind a teddy from thread. Scroll back up to unravel it.'}</p>
            </div>
          </div>
          <div id="panel" ref={panelRef} />
        </div>
        <CategoryStrip />
      </div>
    </section>
  );
}
