export default function CertificateCard({ certificate }) {
  const {
    title,
    organization,
    organizationLogo,
    issueDate,
    description,
    certificateUrl,
  } = certificate;

  return (
    <article className="certificate-card">
      <div className="certificate-card__body">
        <div className="certificate-card__meta">
          <div className="certificate-organization">
            {organizationLogo && (
              <img
                className="certificate-organization-logo"
                src={organizationLogo}
                alt={`${organization} logo`}
                decoding="async"
              />
            )}
            <span>{organization}</span>
          </div>
          {issueDate && <span className="certificate-date">{issueDate}</span>}
        </div>

        <h3 className="certificate-title">{title}</h3>
        {description && <p className="certificate-description">{description}</p>}
      </div>

      {certificateUrl && (
        <div className="certificate-card__footer">
          <a
            className="text-link certificate-view-link"
            href={certificateUrl}
            target="_blank"
            rel="noopener noreferrer"
          >
            View certificate
          </a>
        </div>
      )}
    </article>
  );
}
