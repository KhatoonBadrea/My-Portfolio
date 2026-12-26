export default function CertificateCard({ certificate, onView }) {
  const { title, organization, issueDate, description, certificateUrl } =
    certificate;

  return (
    <article className="certificate-card">
      <div className="certificate-card__body">
        <div className="certificate-card__meta">
          <span className="certificate-organization">{organization}</span>
          {issueDate && <span className="certificate-date">{issueDate}</span>}
        </div>

        <h3 className="certificate-title">{title}</h3>
        {description && <p className="certificate-description">{description}</p>}
      </div>

      {certificateUrl && (
        <div className="certificate-card__footer">
          <button
            type="button"
            className="certificate-view-link"
            aria-haspopup="dialog"
            onClick={onView}
          >
            View Certificate
          </button>
        </div>
      )}
    </article>
  );
}
