import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { COLLECTIONS, SWATCHES } from '../data/content.js';
import useReducedMotion from '../hooks/useReducedMotion.js';
import { ScrunchieArt, ToteArt, FlowerArt } from './ProductArt.jsx';
import Reveal from './Reveal.jsx';

gsap.registerPlugin(ScrollTrigger);

const ART = { scrunchie: ScrunchieArt, bag: ToteArt, flower: FlowerArt };

export default function ColourPicker() {
  const reduce = useReducedMotion();
  const [tab, setTab] = useState('scrunchie');
  const [color, setColor] = useState(SWATCHES[0].color);
  const sectionRef = useRef(null);
  const tabsRef = useRef(null);
  const pillRef = useRef(null);
  const tabRefs = useRef({});
  const artStageRef = useRef(null);
  const artPieceRef = useRef(null);
  const rippleRef = useRef(null);
  const detailRef = useRef(null);
  const mountedRef = useRef(false);

  const current = COLLECTIONS.find((c) => c.id === tab);
  const activeSwatch = SWATCHES.find((s) => s.color === color) || SWATCHES[0];
  const Art = ART[tab];

  // Position the sliding ink pill under the active tab button.
  useLayoutEffect(() => {
    const pill = pillRef.current;
    const btn = tabRefs.current[tab];
    const group = tabsRef.current;
    if (!pill || !btn || !group) return;

    const x = btn.offsetLeft;
    const y = btn.offsetTop;
    const w = btn.offsetWidth;
    const h = btn.offsetHeight;

    if (reduce || !mountedRef.current) {
      gsap.set(pill, { x, y, width: w, height: h, opacity: 1 });
    } else {
      gsap.to(pill, {
        x,
        y,
        width: w,
        height: h,
        opacity: 1,
        duration: 0.45,
        ease: 'back.out(1.4)',
        overwrite: 'auto',
      });
    }
  }, [tab, reduce]);

  // Reposition pill on resize so it stays aligned if tabs wrap.
  useEffect(() => {
    const onResize = () => {
      const pill = pillRef.current;
      const btn = tabRefs.current[tab];
      if (!pill || !btn) return;
      gsap.set(pill, { x: btn.offsetLeft, y: btn.offsetTop, width: btn.offsetWidth, height: btn.offsetHeight });
    };
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, [tab]);

  // Initial scroll-triggered reveal of the studio stage.
  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return undefined;

    if (reduce) {
      mountedRef.current = true;
      return undefined;
    }

    const ctx = gsap.context(() => {
      gsap.from(['.art-stage', '.detail > *'], {
        opacity: 0,
        y: 30,
        duration: 0.75,
        stagger: 0.06,
        ease: 'power2.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: '.showcase',
          start: 'top 80%',
          once: true,
        },
      });
    }, section);

    mountedRef.current = true;
    return () => ctx.revert();
  }, [reduce]);

  // Piece swap choreography when changing collection tab.
  useEffect(() => {
    if (!mountedRef.current || reduce) return;
    const piece = artPieceRef.current;
    const detail = detailRef.current;

    if (piece) {
      gsap.fromTo(
        piece,
        { opacity: 0, scale: 0.86, rotateY: -18, y: 12, transformPerspective: 900 },
        { opacity: 1, scale: 1, rotateY: 0, y: 0, duration: 0.55, ease: 'back.out(1.45)', clearProps: 'transform' }
      );
    }

    if (detail) {
      const items = detail.querySelectorAll('h3, p, ul li');
      gsap.fromTo(
        items,
        { opacity: 0, y: 12 },
        { opacity: 1, y: 0, duration: 0.42, stagger: 0.045, ease: 'power2.out', overwrite: 'auto', clearProps: 'transform' }
      );
    }
  }, [tab, reduce]);

  // Dye-bloom ripple & plush bounce when choosing a new colourway.
  useEffect(() => {
    if (!mountedRef.current || reduce) return;
    const piece = artPieceRef.current;
    const ripple = rippleRef.current;

    if (ripple) {
      gsap.fromTo(
        ripple,
        { scale: 0.18, opacity: 0.55 },
        { scale: 1.75, opacity: 0, duration: 0.75, ease: 'power2.out', overwrite: 'auto' }
      );
    }

    if (piece) {
      gsap.fromTo(
        piece,
        { scale: 0.93, rotate: -2.5 },
        { scale: 1, rotate: 0, duration: 0.52, ease: 'elastic.out(1.15, 0.55)', overwrite: 'auto', clearProps: 'transform' }
      );
    }
  }, [color, reduce]);

  const handleArtMove = (e) => {
    if (reduce || !artStageRef.current) return;
    const r = artStageRef.current.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width;
    const py = (e.clientY - r.top) / r.height;
    artStageRef.current.style.setProperty('--arx', `${((0.5 - py) * 8).toFixed(2)}deg`);
    artStageRef.current.style.setProperty('--ary', `${((px - 0.5) * 8).toFixed(2)}deg`);
    artStageRef.current.style.setProperty('--apx', `${((px - 0.5) * 14).toFixed(1)}px`);
    artStageRef.current.style.setProperty('--apy', `${((py - 0.5) * 14).toFixed(1)}px`);
  };

  const resetArtMove = () => {
    if (!artStageRef.current) return;
    artStageRef.current.style.setProperty('--arx', '0deg');
    artStageRef.current.style.setProperty('--ary', '0deg');
    artStageRef.current.style.setProperty('--apx', '0px');
    artStageRef.current.style.setProperty('--apy', '0px');
  };

  return (
    <section id="custom" ref={sectionRef} className="band center" style={{ '--swatch': color }}>
      <div className="wrap">
        <Reveal as="h2" className="h2">Pick your colour</Reveal>
        <Reveal as="p" className="lead">Choose a piece and try a colourway. Custom mixes are always welcome.</Reveal>

        <div ref={tabsRef} className="tabs" role="group" aria-label="Collections">
          <span ref={pillRef} className="tab-pill" aria-hidden="true" />
          {COLLECTIONS.map((c) => (
            <button
              key={c.id}
              ref={(el) => { tabRefs.current[c.id] = el; }}
              type="button"
              className="tab"
              aria-pressed={tab === c.id}
              onClick={() => setTab(c.id)}
            >
              {c.tab}
            </button>
          ))}
        </div>

        <div className="showcase">
          <div
            ref={artStageRef}
            className="art art-stage"
            onMouseMove={handleArtMove}
            onMouseLeave={resetArtMove}
          >
            <div className="art-halo" aria-hidden="true" />
            <div ref={rippleRef} className="art-ripple" aria-hidden="true" />
            <svg className="art-ring" viewBox="0 0 360 360" aria-hidden="true">
              <circle cx="180" cy="180" r="166" />
            </svg>
            <div className="art-tag" aria-live="polite">
              <i style={{ background: color }} />
              <span>{activeSwatch.name}</span>
            </div>
            <div ref={artPieceRef} className="art-piece">
              <Art color={color} />
            </div>
          </div>

          <div ref={detailRef} className="detail">
            <h3>{current.title}</h3>
            <p>{current.text}</p>
            <ul className="detail-points">
              {current.points.map((p) => <li key={p}>{p}</li>)}
            </ul>
            <div className="sw" role="group" aria-label="Colourways">
              <span>Colour</span>
              {SWATCHES.map((s) => (
                <button
                  key={s.color}
                  type="button"
                  aria-label={s.name}
                  aria-pressed={color === s.color}
                  style={{ '--sw-color': s.color, background: s.color }}
                  onClick={() => setColor(s.color)}
                />
              ))}
              <em className="sw-name">{activeSwatch.name}</em>
            </div>
            <div className="price">
              <strong>From [PRICE]</strong>
              <a className="cta" href="#contact">Order this</a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
