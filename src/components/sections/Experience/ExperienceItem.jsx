import { useState } from "react";

export default function ExperienceItem({ entry }) {
  const {
    position,
    organization,
    employmentType,
    startDate,
    endDate,
    description,
    logo,
  } = entry;
  const [logoFailed, setLogoFailed] = useState(false);
  const hasLogo = Boolean(logo) && !logoFailed;
  const period = [startDate, endDate].filter(Boolean).join(" – ");

  return (
    <li className="experience-item">
      <span className="experience-marker" aria-hidden="true" />

      <article className="experience-card">
        <div className="experience-card__meta">
          <span className="experience-type">{employmentType}</span>
          {period && <span className="experience-period">{period}</span>}
        </div>

        <div className="experience-card__heading">
          {hasLogo && (
            <div className="experience-logo">
              <img
                src={logo}
                alt={`${organization} logo`}
                onError={() => setLogoFailed(true)}
              />
            </div>
          )}

          <div className="experience-heading">
            <h3 className="experience-position">{position}</h3>
            <p className="experience-organization">{organization}</p>
          </div>
        </div>

        <p className="experience-description">{description}</p>
      </article>
    </li>
  );
}
