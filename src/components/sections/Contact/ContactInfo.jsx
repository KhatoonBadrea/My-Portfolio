import { contactLinks } from "./contact.data";

export default function ContactInfo() {
  return (
    <ul className="contact-info" aria-label="Contact information">
      {contactLinks.map((item) => (
        <li key={item.id} className="contact-info__item">
          <a
            className="contact-info__link"
            href={item.href}
            {...(item.external
              ? { target: "_blank", rel: "noopener noreferrer" }
              : {})}
          >
            <span className="contact-info__label">{item.label}</span>
            <span className="contact-info__value">
              {item.value}
              {item.external && (
                <span className="sr-only"> (opens in a new tab)</span>
              )}
            </span>
          </a>
        </li>
      ))}
    </ul>
  );
}
