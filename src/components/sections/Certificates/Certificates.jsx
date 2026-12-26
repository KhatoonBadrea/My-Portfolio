import { useCallback, useState } from "react";
import CertificateCard from "./CertificateCard";
import CertificateViewer from "./CertificateViewer";
import { certificates } from "./certificates.data";
import "./certificates.css";

export default function Certificates() {
  const [activeCertificate, setActiveCertificate] = useState(null);

  const handleClose = useCallback(() => setActiveCertificate(null), []);

  return (
    <section
      id="certificates"
      className="certificates-section"
      aria-labelledby="certificates-title"
    >
      <div className="certificates-container">
        <header className="certificates-header">
          <h2 id="certificates-title">Certificates</h2>
        </header>

        <div className="certificates-grid">
          {certificates.map((certificate) => (
            <CertificateCard
              key={certificate.id}
              certificate={certificate}
              onView={() => setActiveCertificate(certificate)}
            />
          ))}
        </div>
      </div>

      {activeCertificate && (
        <CertificateViewer
          certificate={activeCertificate}
          onClose={handleClose}
        />
      )}
    </section>
  );
}
