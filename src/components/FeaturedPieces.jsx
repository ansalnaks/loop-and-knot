import { useContext, useEffect, useRef } from 'react';
import { PRODUCTS } from '../data/content.js';
import { PiecesContext } from './PiecesContext.jsx';
import { ProductArt } from './ProductArt.jsx';
import Reveal from './Reveal.jsx';

function ProductCard({ product }) {
  const pieces = useContext(PiecesContext);
  const imgRef = useRef(null);

  // Hand this card's image area to the shared 3D renderer.
  useEffect(() => {
    if (!pieces || !imgRef.current) return undefined;
    return pieces.add(imgRef.current, product.kind);
  }, [pieces, product.kind]);

  return (
    <article className="pcard">
      <div className="pimg" ref={imgRef} style={{ background: product.bg }}>
        <ProductArt kind={product.kind} label={product.name} />
      </div>
      <div className="pbody">
        <h3>{product.name}</h3>
        <p>{product.note}</p>
        <div className="prow">
          <strong>{product.price}</strong>
          <a href="#contact">Enquire</a>
        </div>
      </div>
    </article>
  );
}

export default function FeaturedPieces() {
  return (
    <section id="shop" className="band center">
      <div className="wrap">
        <Reveal as="h2" className="h2">Featured Crochet Pieces</Reveal>
        <Reveal as="p" className="lead">
          Sample pieces shown here. Scroll to spin them, hover to tilt. Replace the names, colours and prices with your own products.
        </Reveal>
        <div className="grid">
          {PRODUCTS.map((p) => <ProductCard key={p.id} product={p} />)}
        </div>
      </div>
    </section>
  );
}
