import { BRAND } from '../data/content.js';

export default function Footer() {
  return (
    <footer>
      <div className="wrap">
        <div className="f-top">
          <div>
            <div className="f-brand">{BRAND.name}</div>
            <p className="f-note">Handmade crochet accessories, made with care in {BRAND.city}.</p>
          </div>
          <nav aria-label="Footer">
            <a href="#shop">Shop</a>
            <a href="#craft">How it's made</a>
            <a href="#faq">FAQ</a>
            <a href="#contact">Contact</a>
            <a href="#top">Back to top</a>
          </nav>
        </div>
        <div className="f-bot">&copy; {new Date().getFullYear()} {BRAND.name}. Handmade with love.</div>
      </div>
    </footer>
  );
}
