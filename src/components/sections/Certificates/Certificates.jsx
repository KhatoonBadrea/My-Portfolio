import CertificateCard from "./CertificateCard";
import { certificates } from "./certificates.data";
import "./certificates.css";

export default function Certificates() {
  return (
    <section
      id="certificates"
      className="certificates-section"
      aria-labelledby="certificates-title"
    >
      <div className="container">
        <header className="certificates-header" data-aos="fade-up">
          <h2   id="certificates-title">Certificates</h2>
        </header>

        <div  data-no-trail className="certificates-grid">
          {certificates.map((certificate, index) => (
            <div
              key={certificate.id}
              className="certificate-reveal"
              data-aos="fade-up"
              data-aos-delay={index > 0 ? index * 100 : undefined}
            >
              <CertificateCard certificate={certificate} />
            </div>
          ))}
        </div>
      </div>

    </section>
  );
}
