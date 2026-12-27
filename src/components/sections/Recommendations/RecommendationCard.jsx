import { useState } from "react";

function getInitials(name = "") {
  return (
    name
      .trim()
      .split(/\s+/)
      .slice(0, 2)
      .map((word) => word[0])
      .join("")
      .toUpperCase() || "?"
  );
}

export default function RecommendationCard({ recommendation }) {
  const {
    message,
    companyName,
    companyLogo,
    authorName,
    authorPosition,
  } = recommendation;

  const [failedLogo, setFailedLogo] = useState(null);
  const hasLogo = Boolean(companyLogo) && failedLogo !== companyLogo;

  return (
    <article data-no-trail className="recommendation-card">
      <div className="rc-body">
        <p className="rc-message">{message}</p>
      </div>

      <footer className="rc-company">
        <span className="rc-logo-box">
          {hasLogo ? (
            <img
              className="rc-logo"
              src={companyLogo}
              alt={`${companyName} logo`}
              decoding="async"
              onError={() => setFailedLogo(companyLogo)}
            />
          ) : (
            <span
              className="rc-logo-fallback"
              role="img"
              aria-label={`${companyName} logo`}
            >
              {getInitials(companyName)}
            </span>
          )}
        </span>

        <div className="rc-company-meta">
          <p className="rc-company-name">{companyName}</p>
          <p className="rc-author">{authorName}</p>
          {authorPosition && (
            <p className="rc-author-position">{authorPosition}</p>
          )}
        </div>
      </footer>
    </article>
  );
}
