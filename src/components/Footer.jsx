import { FOOTER_LINKS } from '../data/content';

/**
 * Compact site footer placed below the dashboard grid.
 */
export default function Footer() {
  return (
    <footer className="site-footer">
      <p className="site-footer__copy">© 2026 TravelNest. All rights reserved.</p>
      <nav className="site-footer__links" aria-label="Footer navigation">
        {FOOTER_LINKS.map((link) => (
          <a key={link.id} href={link.href} className="site-footer__link">
            {link.label}
          </a>
        ))}
      </nav>
    </footer>
  );
}
