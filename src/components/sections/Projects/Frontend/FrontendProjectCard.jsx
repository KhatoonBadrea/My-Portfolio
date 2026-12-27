function ProjectIcon({ name }) {
  const sharedProps = {
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: "1.8",
    strokeLinecap: "round",
    strokeLinejoin: "round",
    "aria-hidden": "true",
  };

  if (name === "shopping") {
    return (
      <svg {...sharedProps}>
        <path d="M5.5 8.5h13l1 11.5h-15l1-11.5Z" />
        <path d="M9 8.5V7a3 3 0 0 1 6 0v1.5" />
      </svg>
    );
  }

  if (name === "building") {
    return (
      <svg {...sharedProps}>
        <path d="M4.5 9.5 12 4l7.5 5.5V20" />
        <path d="M3 20.5h18" />
        <path d="M9 20.5v-5h6v5" />
        <path d="M9 11.5h1.5M13.5 11.5H15M9 14.5h1.5M13.5 14.5H15" />
      </svg>
    );
  }

  if (name === "beauty") {
    return (
      <svg {...sharedProps} strokeWidth="1.6">
        <g transform="translate(12 12)">
          <ellipse cx="0" cy="-5.2" rx="2.2" ry="3.2" />
          <ellipse cx="0" cy="-5.2" rx="2.2" ry="3.2" transform="rotate(72)" />
          <ellipse cx="0" cy="-5.2" rx="2.2" ry="3.2" transform="rotate(144)" />
          <ellipse cx="0" cy="-5.2" rx="2.2" ry="3.2" transform="rotate(216)" />
          <ellipse cx="0" cy="-5.2" rx="2.2" ry="3.2" transform="rotate(288)" />
          <circle cx="0" cy="0" r="1.8" />
        </g>
      </svg>
    );
  }

  if (name === "bank") {
    return (
      <svg {...sharedProps}>
        <path d="M3.5 9.5 12 4l8.5 5.5" />
        <path d="M5 9.5h14" />
        <path d="M6.5 9.5v8M10 9.5v8M14 9.5v8M17.5 9.5v8" />
        <path d="M4.5 20.5h15" />
      </svg>
    );
  }

  return (
    <svg {...sharedProps}>
      <path d="M2.5 9.5 12 5l9.5 4.5L12 14 2.5 9.5Z" />
      <path d="M6.5 11.6v4.1c0 1.6 2.5 3 5.5 3s5.5-1.4 5.5-3v-4.1" />
      <path d="M21.5 9.5v5" />
    </svg>
  );
}

function ArrowIcon() {
  return (
    <svg
      className="fp-card-arrow"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M5 12h14" />
      <path d="m13 6 6 6-6 6" />
    </svg>
  );
}

function ExternalLinkIcon() {
  return (
    <svg
      className="fp-card-external"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M14 4h6v6" />
      <path d="M20 4 11 13" />
      <path d="M18 13.5V19a1.5 1.5 0 0 1-1.5 1.5h-11A1.5 1.5 0 0 1 4 19V8a1.5 1.5 0 0 1 1.5-1.5H11" />
    </svg>
  );
}

function CardCircuit() {
  return (
    <svg
      className="fp-card-circuit"
      viewBox="0 0 140 72"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M140 8h-34c-10 0-16 4-22 12L68 42H50"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
      <path
        d="M140 25h-26c-9 0-15 4-21 12L76 57H58"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
      <path
        d="M140 43h-18c-8 0-14 4-20 12l-8 11h-14"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
      <circle cx="50" cy="42" r="3" fill="currentColor" />
      <circle cx="58" cy="57" r="3" fill="currentColor" />
      <circle cx="80" cy="66" r="3" fill="currentColor" />
    </svg>
  );
}

export default function FrontendProjectCard({ project }) {
  const liveUrl =
    typeof project.projectUrl === "string" && project.projectUrl.trim()
      ? project.projectUrl.trim()
      : null;

  const actionContent = (
    <>
      <span className="fp-card-action-label">
        View Project
        <ArrowIcon />
      </span>
      <ExternalLinkIcon />
    </>
  );

  return (
    <article data-no-trail className="fp-card">
      <CardCircuit />
      <span className="fp-card-icon" aria-hidden="true">
        <ProjectIcon name={project.icon} />
      </span>

      <h4 className="fp-card-title">{project.title}</h4>
      <p className="fp-card-description">{project.description}</p>

      {liveUrl ? (
        <a
          className="fp-card-action"
          href={liveUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`View ${project.title} live project (opens in a new tab)`}
        >
          {actionContent}
        </a>
      ) : (
        <span
          className="fp-card-action fp-card-action--disabled"
          aria-disabled="true"
          title="Live project link coming soon"
        >
          {actionContent}
        </span>
      )}
    </article>
  );
}
