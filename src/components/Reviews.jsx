import { REVIEWS } from '../data/content.js';
import Reveal from './Reveal.jsx';

export default function Reviews() {
  return (
    <section id="reviews" className="band peach center">
      <div className="wrap">
        <Reveal as="h2" className="h2">Loved by people who wear handmade</Reveal>
        <Reveal as="p" className="lead">Replace these placeholders with real customer reviews as they come in.</Reveal>
        <div className="quotes">
          {REVIEWS.map((r, i) => (
            <Reveal as="figure" className="quote" key={i}>
              <div className="r">{r.rating}</div>
              <blockquote>{r.text}</blockquote>
              <figcaption>{r.who}</figcaption>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
