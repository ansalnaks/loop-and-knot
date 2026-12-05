import { FAQ } from '../data/content.js';
import Reveal from './Reveal.jsx';

export default function Faq() {
  return (
    <section id="faq" className="band center">
      <div className="wrap">
        <Reveal as="h2" className="h2">Questions, answered</Reveal>
        <div className="faq">
          {FAQ.map((f) => (
            <Reveal as="details" key={f.q}>
              <summary>{f.q}</summary>
              <p>{f.a}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
