import { BRAND } from '../data/content.js';
import Reveal from './Reveal.jsx';

export default function Contact() {
  return (
    <section id="contact" className="band cta-band">
      <div className="wrap cta-row">
        <div>
          <Reveal as="h2" className="h2">Want a custom colour or a matching set?</Reveal>
          <Reveal as="p" className="lead">Tell us what you have in mind and we'll crochet it.</Reveal>
        </div>
        <Reveal className="contact-list">
          <span>Email: {BRAND.email}</span>
          <span>WhatsApp: {BRAND.whatsapp}</span>
          <span>Instagram: {BRAND.instagram}</span>
          <a className="btn-w" href="#shop">Browse the shop</a>
        </Reveal>
      </div>
    </section>
  );
}
