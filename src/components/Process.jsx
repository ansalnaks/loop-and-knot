import { STEPS } from '../data/content.js';
import Reveal from './Reveal.jsx';

export default function Process() {
  return (
    <section id="craft" className="band peach center">
      <div className="wrap">
        <Reveal as="h2" className="h2">From skein to finished piece</Reveal>
        <Reveal as="p" className="lead">
          Every piece is made the same way you just watched the teddy take shape: one thread, wound with patience.
        </Reveal>
        <ol className="steps">
          {STEPS.map((s) => (
            <Reveal as="li" key={s.n}>
              <div className="n">{s.n}</div>
              <b>{s.title}</b>
              <span>{s.text}</span>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}
