import { contactDetails } from "../../sections/Contact/contact.data";
import "./footer.css";

const currentYear = new Date().getFullYear();

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="site-footer__container">
        <div className="site-footer__bar">
          <p className="site-footer__brand">Khatoon Badrea</p>

          <nav className="site-footer__social" aria-label="Footer social links">
            <a
              href={contactDetails.github}
              target="_blank"
              rel="noopener noreferrer"
            >
              GitHub
              <span className="sr-only"> (opens in a new tab)</span>
            </a>
            <a
              href={contactDetails.linkedin}
              target="_blank"
              rel="noopener noreferrer"
            >
              LinkedIn
              <span className="sr-only"> (opens in a new tab)</span>
            </a>
          </nav>
        </div>

        <div className="site-footer__meta">
          <p>© {currentYear} Khatoon Badrea. All rights reserved.</p>
          <p>Designed &amp; Built with care.</p>
        </div>
      </div>
    </footer>
  );
}
