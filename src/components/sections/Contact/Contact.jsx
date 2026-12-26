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
      <div className="contact-container">
        <div className="contact-panel">
          <div className="contact-panel__top">
            <div className="contact-intro">
              <p className="contact-eyebrow">Let&apos;s Connect</p>
              <h2 id="contact-title">
                Have a project or opportunity in mind?
              </h2>
            </div>

            <div className="contact-action">
              <p className="contact-description">
                I&apos;m always open to discussing new opportunities,
                interesting projects, and collaborations.
              </p>

              <div className="contact-cta">
                <h3 className="contact-cta__title">Let&apos;s work together.</h3>
                <a className="contact-cta__button" href={emailHref}>
                  Send me an email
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
