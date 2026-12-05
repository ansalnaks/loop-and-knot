import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { REVIEWS } from '../data/content.js';
import useReducedMotion from '../hooks/useReducedMotion.js';
import Reveal from './Reveal.jsx';

gsap.registerPlugin(ScrollTrigger);

const REST_ANGLES = [-1.8, 0.5, 1.8];

function StarRow() {
  return (
    <span className="quote-stars" aria-hidden="true">
      {[0, 1, 2, 3, 4].map((n) => (
        <svg key={n} className="quote-star" viewBox="0 0 20 20">
          <path d="M10 2.2l2.3 4.7 5.2.8-3.8 3.6.9 5.2L10 14l-4.6 2.5.9-5.2-3.8-3.6 5.2-.8z" />
        </svg>
      ))}
    </span>
  );
}

export default function Reviews() {
  const reduce = useReducedMotion();
  const sectionRef = useRef(null);
  const cardRefs = useRef([]);
  const [spotlight, setSpotlight] = useState(0);
  const [paused, setPaused] = useState(false);
  const [inView, setInView] = useState(false);

  // Scroll-triggered pinned-note drop and pendulum settle.
  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return undefined;

    const cards = cardRefs.current.filter(Boolean);

    if (reduce) {
      setInView(true);
      return undefined;
    }

    const ctx = gsap.context(() => {
      gsap.set(cards, {
        opacity: 0,
        y: -36,
        scale: 0.92,
        rotate: (i) => (i % 2 === 0 ? -7.5 : 7.5),
        transformOrigin: '50% 8px',
      });

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: '.quotes',
          start: 'top 80%',
          once: true,
          onEnter: () => setInView(true),
        },
      });

      cards.forEach((card, i) => {
        const at = i * 0.14;
        tl.to(card, {
          opacity: 1,
          y: 0,
          scale: 1,
          duration: 0.55,
          ease: 'power2.out',
        }, at).to(card, {
          rotate: i === 0 ? 0 : REST_ANGLES[i % REST_ANGLES.length],
          duration: 1.15,
          ease: 'elastic.out(1.05, 0.42)',
          clearProps: 'transform,opacity',
        }, at + 0.08);

        const stars = card.querySelectorAll('.quote-star');
        if (stars.length) {
          tl.fromTo(
            stars,
            { scale: 0, rotate: -35, opacity: 0 },
            { scale: 1, rotate: 0, opacity: 1, duration: 0.4, stagger: 0.05, ease: 'back.out(1.8)' },
            at + 0.3
          );
        }
      });
    }, section);

    return () => ctx.revert();
  }, [reduce]);

  // Auto-cycle spotlight across customer cards when idle in view.
  useEffect(() => {
    if (reduce || !inView || paused) return undefined;
    const id = window.setInterval(() => {
      setSpotlight((prev) => (prev + 1) % REVIEWS.length);
    }, 3800);
    return () => window.clearInterval(id);
  }, [reduce, inView, paused]);

  // Play crisp pendulum + star shimmer whenever spotlight changes.
  useEffect(() => {
    if (!inView || reduce) return;
    const card = cardRefs.current[spotlight];
    if (!card) return;

    const mark = card.querySelector('.quote-mark path');
    if (mark && mark.getTotalLength) {
      const len = mark.getTotalLength();
      gsap.fromTo(
        mark,
        { strokeDasharray: len, strokeDashoffset: len },
        { strokeDashoffset: 0, duration: 0.7, ease: 'power2.out', overwrite: 'auto' }
      );
    }

    const stars = card.querySelectorAll('.quote-star');
    if (stars.length) {
      gsap.fromTo(
        stars,
        { scale: 0.72 },
        { scale: 1, duration: 0.42, stagger: 0.045, ease: 'back.out(2)', overwrite: 'auto' }
      );
    }
  }, [spotlight, inView, reduce]);

  const selectSpotlight = (i, manual = false) => {
    setSpotlight(i);
    if (manual) setPaused(true);
  };

  const handleCardMove = (i, e) => {
    if (reduce) return;
    const card = cardRefs.current[i];
    if (!card) return;
    const r = card.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width - 0.5;
    card.style.setProperty('--sway', `${(px * 4.5).toFixed(2)}deg`);
  };

  const resetCardMove = (i) => {
    const card = cardRefs.current[i];
    if (!card) return;
    card.style.setProperty('--sway', '0deg');
  };

  return (
    <section id="reviews" ref={sectionRef} className="band peach center">
      <div className="wrap">
        <Reveal as="h2" className="h2">Loved by people who wear handmade</Reveal>
        <Reveal as="p" className="lead">Replace these placeholders with real customer reviews as they come in.</Reveal>

        <div
          className="quotes-stage"
          onMouseLeave={() => setPaused(false)}
        >
          <div className="quotes">
            {REVIEWS.map((r, i) => {
              const isSpot = spotlight === i;
              const restAngle = REST_ANGLES[i % REST_ANGLES.length];
              return (
                <figure
                  key={i}
                  ref={(el) => { cardRefs.current[i] = el; }}
                  className={`quote${isSpot ? ' is-spot' : ''}`}
                  style={{ '--rest-rot': `${restAngle}deg` }}
                  tabIndex={0}
                  aria-current={isSpot ? 'true' : undefined}
                  onMouseEnter={() => { setSpotlight(i); setPaused(true); }}
                  onMouseMove={(e) => handleCardMove(i, e)}
                  onMouseLeave={() => resetCardMove(i)}
                  onFocus={() => { setSpotlight(i); setPaused(true); }}
                  onBlur={() => setPaused(false)}
                  onClick={() => selectSpotlight(i, true)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      selectSpotlight(i, true);
                    }
                  }}
                >
                  <span className="quote-pin" aria-hidden="true" />
                  <svg className="quote-mark" viewBox="0 0 40 32" aria-hidden="true">
                    <path d="M14 6C8 9 5 14 5 21c0 4 3 7 6.5 7 3.2 0 5.5-2.3 5.5-5.3 0-2.9-2.2-5-5-5-1.1 0-2 .3-2.6.8.5-3.4 2.4-6.4 6-8.7L14 6zm19 0c-6 3-9 8-9 15 0 4 3 7 6.5 7 3.2 0 5.5-2.3 5.5-5.3 0-2.9-2.2-5-5-5-1.1 0-2 .3-2.6.8.5-3.4 2.4-6.4 6-8.7L33 6z" />
                  </svg>

                  <div className="quote-top">
                    <StarRow />
                    <div className="r">{r.rating}</div>
                  </div>

                  <blockquote>{r.text}</blockquote>

                  <figcaption>
                    <span className="quote-avatar" aria-hidden="true">
                      <svg viewBox="0 0 24 24">
                        <circle cx="12" cy="9" r="3.5" />
                        <path d="M5.5 19.5c1.4-3 3.8-4.5 6.5-4.5s5.1 1.5 6.5 4.5" />
                      </svg>
                    </span>
                    <span>{r.who}</span>
                  </figcaption>
                </figure>
              );
            })}
          </div>

          <div className="quotes-nav" aria-label="Review spotlight controls">
            <button
              type="button"
              className="q-btn"
              aria-label="Previous review"
              onClick={() => selectSpotlight((spotlight - 1 + REVIEWS.length) % REVIEWS.length, true)}
            >
              &larr;
            </button>
            <div className="q-dots" role="tablist" aria-label="Select customer review">
              {REVIEWS.map((_, i) => (
                <button
                  key={i}
                  type="button"
                  role="tab"
                  aria-selected={spotlight === i}
                  aria-label={`Review ${i + 1}`}
                  className={`q-dot${spotlight === i ? ' on' : ''}`}
                  onClick={() => selectSpotlight(i, true)}
                />
              ))}
            </div>
            <button
              type="button"
              className="q-btn"
              aria-label="Next review"
              onClick={() => selectSpotlight((spotlight + 1) % REVIEWS.length, true)}
            >
              &rarr;
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
