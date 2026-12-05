import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { STEPS } from '../data/content.js';
import useReducedMotion from '../hooks/useReducedMotion.js';
import Reveal from './Reveal.jsx';

gsap.registerPlugin(ScrollTrigger);

// Percentage along the horizontal yarn track corresponding to each card center.
const THREAD_STOPS = [0.125, 0.375, 0.625, 0.875];

function StepMotif({ index }) {
  switch (index) {
    case 0:
      // 01: Wound yarn skein with trailing thread
      return (
        <svg className="step-motif" viewBox="0 0 48 48" aria-hidden="true">
          <circle className="motif-draw" cx="22" cy="24" r="14" />
          <path className="motif-draw" d="M11 16c6 4 16 4 22 0" />
          <path className="motif-draw" d="M9 24c8 4 18 4 26 0" />
          <path className="motif-draw" d="M11 32c6-4 16-4 22 0" />
          <path className="motif-draw motif-tail" d="M35 28c4 2 7 7 10 5" />
        </svg>
      );
    case 1:
      // 02: Crochet hook & interlocking chain stitches
      return (
        <svg className="step-motif" viewBox="0 0 48 48" aria-hidden="true">
          <path className="motif-draw" d="M10 34L33 11c2-2 5-1 5 2 0 2-2 3-4 2" />
          <ellipse className="motif-draw" cx="15" cy="34" rx="4.5" ry="3" transform="rotate(-20 15 34)" />
          <ellipse className="motif-draw" cx="24" cy="34" rx="4.5" ry="3" transform="rotate(-20 24 34)" />
          <ellipse className="motif-draw" cx="33" cy="34" rx="4.5" ry="3" transform="rotate(-20 33 34)" />
        </svg>
      );
    case 2:
      // 03: Shaped petals & whipped seam
      return (
        <svg className="step-motif" viewBox="0 0 48 48" aria-hidden="true">
          <path className="motif-draw" d="M24 10c5 0 9 4 9 9s-4 9-9 9-9-4-9-9 4-9 9-9z" />
          <path className="motif-draw" d="M15 24c-4 0-7 3-7 7s3 7 7 7c4 0 7-3 9-7" />
          <path className="motif-draw" d="M33 24c4 0 7 3 7 7s-3 7-7 7c-4 0-7-3-9-7" />
          <path className="motif-draw" d="M24 22v16M21 27l6 2M21 32l6 2" />
        </svg>
      );
    default:
      // 04: Packed parcel & care card ribbon
      return (
        <svg className="step-motif" viewBox="0 0 48 48" aria-hidden="true">
          <rect className="motif-draw" x="10" y="16" width="28" height="22" rx="4" />
          <path className="motif-draw" d="M24 16v22M10 26h28" />
          <path className="motif-draw" d="M24 16c-4-5-10-4-9 0 1 3 9 0 9 0z" />
          <path className="motif-draw" d="M24 16c4-5 10-4 9 0-1 3-9 0-9 0z" />
        </svg>
      );
  }
}

export default function Process() {
  const reduce = useReducedMotion();
  const sectionRef = useRef(null);
  const trackLitRef = useRef(null);
  const trackBaseRef = useRef(null);
  const cardRefs = useRef([]);
  const [active, setActive] = useState(0);
  const [hovered, setHovered] = useState(-1);
  const [paused, setPaused] = useState(false);
  const [inView, setInView] = useState(false);

  // Scroll-triggered "Loom Deal & Thread-Weave" card choreography.
  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return undefined;

    const cards = cardRefs.current.filter(Boolean);
    const basePath = trackBaseRef.current;
    const litPath = trackLitRef.current;

    if (reduce) {
      setInView(true);
      if (litPath) {
        const len = litPath.getTotalLength();
        litPath.style.strokeDasharray = `${len}`;
        litPath.style.strokeDashoffset = `${len * (1 - THREAD_STOPS[0])}`;
      }
      return undefined;
    }

    const ctx = gsap.context(() => {
      const stitchRects = cards.map((c) => c.querySelector('.step-stitch-path')).filter(Boolean);
      const motifPaths = cards.map((c) => Array.from(c.querySelectorAll('.motif-draw')));

      stitchRects.forEach((rect) => {
        const len = rect.getTotalLength ? rect.getTotalLength() : 900;
        gsap.set(rect, { strokeDasharray: len, strokeDashoffset: len });
      });

      motifPaths.forEach((paths) => {
        paths.forEach((p) => {
          const len = p.getTotalLength ? p.getTotalLength() : 120;
          gsap.set(p, { strokeDasharray: len, strokeDashoffset: len });
        });
      });

      if (basePath) {
        const len = basePath.getTotalLength();
        gsap.set(basePath, { strokeDasharray: len, strokeDashoffset: len });
      }
      if (litPath) {
        const len = litPath.getTotalLength();
        gsap.set(litPath, { strokeDasharray: len, strokeDashoffset: len });
      }

      gsap.set(cards, {
        opacity: 0,
        y: 56,
        rotateX: 22,
        rotateY: (i) => (i % 2 === 0 ? -16 : 16),
        rotateZ: (i) => (i % 2 === 0 ? -3.5 : 3.5),
        scale: 0.9,
        transformPerspective: 1000,
        transformOrigin: '50% 60%',
      });

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: '.steps-stage',
          start: 'top 78%',
          once: true,
          onEnter: () => setInView(true),
        },
      });

      if (basePath) {
        tl.to(basePath, {
          strokeDashoffset: 0,
          duration: 1.35,
          ease: 'power2.inOut',
        }, 0);
      }

      cards.forEach((card, i) => {
        const at = 0.1 + i * 0.14;
        tl.to(card, {
          opacity: 1,
          y: 0,
          rotateX: 0,
          rotateY: 0,
          rotateZ: 0,
          scale: 1,
          duration: 0.85,
          ease: 'back.out(1.45)',
          clearProps: 'transform',
        }, at);

        const rect = stitchRects[i];
        if (rect) {
          tl.to(rect, {
            strokeDashoffset: 0,
            duration: 0.9,
            ease: 'power2.out',
          }, at + 0.25);
        }

        const paths = motifPaths[i];
        if (paths.length) {
          tl.to(paths, {
            strokeDashoffset: 0,
            duration: 0.7,
            stagger: 0.06,
            ease: 'power2.out',
          }, at + 0.3);
        }
      });

      if (litPath) {
        const len = litPath.getTotalLength();
        tl.to(litPath, {
          strokeDashoffset: len * (1 - THREAD_STOPS[0]),
          duration: 0.85,
          ease: 'power2.out',
        }, 0.55);
      }
    }, section);

    return () => ctx.revert();
  }, [reduce]);

  // Animate the lit yarn thread to the currently focused/active step.
  useEffect(() => {
    if (!inView || !trackLitRef.current) return;
    const path = trackLitRef.current;
    const len = path.getTotalLength();
    const targetIdx = hovered >= 0 ? hovered : active;
    const targetOffset = len * (1 - THREAD_STOPS[targetIdx]);

    if (reduce) {
      path.style.strokeDasharray = `${len}`;
      path.style.strokeDashoffset = `${targetOffset}`;
      return;
    }

    gsap.to(path, {
      strokeDashoffset: targetOffset,
      duration: 0.65,
      ease: 'power3.out',
      overwrite: 'auto',
    });
  }, [active, hovered, inView, reduce]);

  // Gentle auto-advancing stitch spotlight while idle and in view.
  useEffect(() => {
    if (reduce || !inView || paused || hovered >= 0) return undefined;
    const id = window.setInterval(() => {
      setActive((prev) => (prev + 1) % STEPS.length);
    }, 3400);
    return () => window.clearInterval(id);
  }, [reduce, inView, paused, hovered]);

  const handlePointerMove = (i, e) => {
    if (reduce) return;
    const card = cardRefs.current[i];
    if (!card) return;
    const r = card.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width;
    const py = (e.clientY - r.top) / r.height;
    const ry = (px - 0.5) * 11;
    const rx = (0.5 - py) * 11;
    card.style.setProperty('--rx', `${rx.toFixed(2)}deg`);
    card.style.setProperty('--ry', `${ry.toFixed(2)}deg`);
    card.style.setProperty('--mx', `${(px * 100).toFixed(1)}%`);
    card.style.setProperty('--my', `${(py * 100).toFixed(1)}%`);
  };

  const resetTilt = (i) => {
    const card = cardRefs.current[i];
    if (!card) return;
    card.style.setProperty('--rx', '0deg');
    card.style.setProperty('--ry', '0deg');
    card.style.setProperty('--mx', '50%');
    card.style.setProperty('--my', '50%');
  };

  const selectStep = (i) => {
    setActive(i);
    setPaused(true);
    if (reduce) return;

    const card = cardRefs.current[i];
    if (!card) return;

    // Tactile "pull the stitch tight" bounce + re-stitch pulse.
    gsap.fromTo(
      card,
      { scale: 0.965 },
      { scale: 1, duration: 0.45, ease: 'elastic.out(1.2, 0.5)', clearProps: 'scale' }
    );

    const motifPaths = card.querySelectorAll('.motif-draw');
    if (motifPaths.length) {
      motifPaths.forEach((p) => {
        const len = p.getTotalLength ? p.getTotalLength() : 120;
        gsap.fromTo(
          p,
          { strokeDashoffset: len },
          { strokeDashoffset: 0, duration: 0.65, ease: 'power2.out', overwrite: 'auto' }
        );
      });
    }
  };

  const currentFocus = hovered >= 0 ? hovered : active;

  return (
    <section id="craft" ref={sectionRef} className="band peach center">
      <div className="wrap">
        <Reveal as="h2" className="h2">From skein to finished piece</Reveal>
        <Reveal as="p" className="lead">
          Every piece is made the same way you just watched the teddy take shape: one thread, wound with patience.
        </Reveal>

        <div
          className="steps-stage"
          data-hovering={hovered >= 0 ? 'true' : 'false'}
          onMouseLeave={() => {
            setHovered(-1);
          }}
        >
          {/* Continuous looping yarn thread connecting 01 -> 04 on desktop */}
          <svg
            className="steps-yarn-track"
            viewBox="0 0 1200 120"
            preserveAspectRatio="none"
            aria-hidden="true"
          >
            <path
              ref={trackBaseRef}
              className="steps-yarn-base"
              d="M 40 60 C 110 22, 190 22, 260 60 S 410 98, 480 60 S 630 22, 720 60 S 870 98, 940 60 S 1090 22, 1160 60"
            />
            <path
              ref={trackLitRef}
              className="steps-yarn-lit"
              d="M 40 60 C 110 22, 190 22, 260 60 S 410 98, 480 60 S 630 22, 720 60 S 870 98, 940 60 S 1090 22, 1160 60"
            />
          </svg>

          <ol className="steps">
            {STEPS.map((s, i) => {
              const isFocus = currentFocus === i;
              const isPassed = i <= currentFocus;
              return (
                <li
                  key={s.n}
                  ref={(el) => { cardRefs.current[i] = el; }}
                  className={`step-card${isFocus ? ' is-active' : ''}${isPassed ? ' is-passed' : ''}`}
                  tabIndex={0}
                  aria-current={isFocus ? 'step' : undefined}
                  onMouseEnter={() => setHovered(i)}
                  onMouseMove={(e) => handlePointerMove(i, e)}
                  onMouseLeave={() => resetTilt(i)}
                  onFocus={() => { setHovered(i); setPaused(true); }}
                  onBlur={() => setHovered(-1)}
                  onClick={() => selectStep(i)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      selectStep(i);
                    }
                  }}
                >
                  <svg className="step-stitch" viewBox="0 0 260 300" preserveAspectRatio="none" aria-hidden="true">
                    <rect
                      className="step-stitch-dash"
                      x="8"
                      y="8"
                      width="244"
                      height="284"
                      rx="12"
                      ry="12"
                    />
                    <rect
                      className="step-stitch-path"
                      x="8"
                      y="8"
                      width="244"
                      height="284"
                      rx="12"
                      ry="12"
                    />
                  </svg>

                  <div className="step-head">
                    <div className="step-num">
                      <svg className="step-ring" viewBox="0 0 56 56" aria-hidden="true">
                        <circle cx="28" cy="28" r="24" />
                      </svg>
                      <span className="n">{s.n}</span>
                    </div>
                    <StepMotif index={i} />
                  </div>

                  <div className="step-body">
                    <b>{s.title}</b>
                    <span>{s.text}</span>
                  </div>

                  <div className="step-foot" aria-hidden="true">
                    <span className="step-knot" />
                    <span className="step-rail"><i /></span>
                  </div>
                </li>
              );
            })}
          </ol>
        </div>
      </div>
    </section>
  );
}
