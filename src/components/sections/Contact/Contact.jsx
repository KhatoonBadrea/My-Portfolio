import ContactInfo from "./ContactInfo";
import { emailHref } from "./contact.data";
import "./contact.css";

export default function Contact() {
  return (
    <section
      id="contact"
      className="contact-section"
      aria-labelledby="contact-title"
    >
      <div className="container">
        <div className="contact-panel">
          <svg
            className="contact-circuit contact-circuit--top"
            viewBox="0 0 260 120"
            fill="none"
            aria-hidden="true"
          >
            <path
              d="M0 18h48c16 0 22 12 34 24l18 18h44c14 0 20 10 32 10h84"
              stroke="currentColor"
              strokeWidth="1.5"
            />
            <path
              d="M28 58h38c12 0 18 14 30 14h46c12 0 18 8 30 8h58"
              stroke="currentColor"
              strokeWidth="1.5"
            />
            <circle cx="44" cy="18" r="4" fill="currentColor" />
            <circle cx="176" cy="70" r="5" fill="currentColor" />
            <circle cx="230" cy="78" r="4" fill="currentColor" />
          </svg>

          <svg
            className="contact-circuit contact-circuit--bottom"
            viewBox="0 0 300 130"
            fill="none"
            aria-hidden="true"
          >
            <path
              d="M0 38h42c14 0 20 12 34 12h42c12 0 18 16 34 16h56c12 0 18 12 32 12h60"
              stroke="currentColor"
              strokeWidth="1.5"
            />
            <path
              d="M0 74h68c10 0 16-12 28-12h40"
              stroke="currentColor"
              strokeWidth="1.5"
            />
            <circle cx="34" cy="38" r="4" fill="currentColor" />
            <circle cx="92" cy="50" r="4" fill="currentColor" />
            <circle cx="232" cy="78" r="5" fill="currentColor" />
          </svg>

          <div className="contact-panel__top">
            <div className="contact-intro" data-aos="fade-up">
              <p className="contact-eyebrow">Let&apos;s connect</p>
              <h2 id="contact-title">
                Have a project or <span>opportunity</span> in mind?
              </h2>
            </div>

            <div className="contact-action" data-aos="fade-up" data-aos-delay="100">
              <p className="contact-description">
                I&apos;m always open to discussing new opportunities,
                interesting projects, and collaborations.
              </p>

              <div className="contact-cta">
                <h3 className="contact-cta__title">Let&apos;s work together.</h3>
                <a  data-no-trail className="contact-cta__button" href={emailHref}>
                  <span >Send me an email</span>
                  <span className="contact-cta__arrow" aria-hidden="true">
                    ↗
                  </span>
                </a>
              </div>
            </div>
          </div>

          <ContactInfo />
        </div>
      </div>
    </section>
  );
}
