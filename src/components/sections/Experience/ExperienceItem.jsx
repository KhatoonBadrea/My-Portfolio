import { useState } from "react";

export default function ExperienceItem({ entry, index = 0 }) {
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
    <li
      className="experience-item"
      data-aos="fade-up"
      data-aos-delay={index > 0 ? index * 100 : undefined}
    >
      <span className="experience-marker" aria-hidden="true" />

      <article className="experience-card">
        <div className="experience-card__meta">
          <span className="experience-type">{employmentType}</span>
          {period && <span className="experience-period">{period}</span>}
        </div>

        <div  data-no-trail className="experience-card__heading">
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
