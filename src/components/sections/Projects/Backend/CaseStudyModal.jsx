import { useEffect } from "react";

function CloseIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="m6 6 12 12M18 6 6 18" />
    </svg>
  );
}

export default function CaseStudyModal({ project, onClose }) {
  useEffect(() => {
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (event) => {
      if (event.key === "Escape") onClose();
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [onClose]);

  return (
    <div  data-no-trail
      className="case-modal-backdrop"
      role="presentation"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <section
        className="case-modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="case-modal-title"
      >
        <div className="case-modal-topbar">
          <span>Project case study <i> / </i> {project.number}</span>
          <button type="button" className="case-modal-close" onClick={onClose} aria-label="Close case study">
            <CloseIcon />
          </button>
        </div>

        <div className="case-modal-scroll">
          <header className="case-modal-header">
            <span className="case-modal-eyebrow">Backend development · Team project</span>
            <h2 id="case-modal-title">{project.title}</h2>
            <p>{project.overview}</p>
            <div className="case-modal-header-meta">
              <span><small>Project type</small>{project.role}</span>
              <span><small>Technology</small>PHP · Laravel · MySQL</span>
            </div>
          </header>

          <div className="case-modal-body">
            <section className="case-modal-section">
              <div className="case-modal-section-heading">
                <span>01</span>
                <h3>Core capabilities</h3>
              </div>
              <div className="case-capabilities-grid">
                {project.capabilities.map((item) => (
                  <article className="case-capability" key={item.title}>
                    <span className="case-capability-mark">✳</span>
                    <div>
                      <h4>{item.title}</h4>
                      <p>{item.description}</p>
                    </div>
                  </article>
                ))}
              </div>
            </section>

            <section className="case-modal-section">
              <div className="case-modal-section-heading">
                <span>02</span>
                <h3>Reservation workflow</h3>
              </div>
              <ol className="case-workflow">
                {project.workflow.map((step, index) => (
                  <li key={step}>
                    <span>{String(index + 1).padStart(2, "0")}</span>
                    <p>{step}</p>
                  </li>
                ))}
              </ol>
            </section>

            <section className="case-modal-section case-modal-two-columns">
              <div>
                <div className="case-modal-section-heading">
                  <span>03</span>
                  <h3>Security</h3>
                </div>
                <ul className="case-security-list">
                  {project.security.map((item) => <li key={item}>{item}</li>)}
                </ul>
              </div>
              <div>
                <div className="case-modal-section-heading">
                  <span>04</span>
                  <h3>Technology stack</h3>
                </div>
                <div className="case-modal-stack">
                  {project.stack.map((item) => <span key={item}>{item}</span>)}
                </div>
              </div>
            </section>

            <div className="case-modal-footer">
              <p>{project.note}</p>
              <a
                className="text-link"
                href={project.links.github}
                target="_blank"
                rel="noreferrer"
              >
                View repository <span aria-hidden="true">↗</span>
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
