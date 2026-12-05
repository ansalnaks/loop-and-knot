import { useState } from 'react';
import { COLLECTIONS, SWATCHES } from '../data/content.js';
import { ScrunchieArt, ToteArt, FlowerArt } from './ProductArt.jsx';
import Reveal from './Reveal.jsx';

const ART = { scrunchie: ScrunchieArt, bag: ToteArt, flower: FlowerArt };

export default function ColourPicker() {
  const [tab, setTab] = useState('scrunchie');
  const [color, setColor] = useState(SWATCHES[0].color);
  const current = COLLECTIONS.find((c) => c.id === tab);
  const Art = ART[tab];

  return (
    <section id="custom" className="band center">
      <div className="wrap">
        <Reveal as="h2" className="h2">Pick your colour</Reveal>
        <Reveal as="p" className="lead">Choose a piece and try a colourway. Custom mixes are always welcome.</Reveal>
        <div className="tabs" role="group" aria-label="Collections">
          {COLLECTIONS.map((c) => (
            <button key={c.id} type="button" className="tab" aria-pressed={tab === c.id} onClick={() => setTab(c.id)}>
              {c.tab}
            </button>
          ))}
        </div>
        <div className="showcase">
          <div className="art"><Art color={color} /></div>
          <div className="detail">
            <h3>{current.title}</h3>
            <p>{current.text}</p>
            <ul>{current.points.map((p) => <li key={p}>{p}</li>)}</ul>
            <div className="sw" role="group" aria-label="Colourways">
              <span>Colour</span>
              {SWATCHES.map((s) => (
                <button
                  key={s.color}
                  type="button"
                  aria-label={s.name}
                  aria-pressed={color === s.color}
                  style={{ background: s.color }}
                  onClick={() => setColor(s.color)}
                />
              ))}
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
