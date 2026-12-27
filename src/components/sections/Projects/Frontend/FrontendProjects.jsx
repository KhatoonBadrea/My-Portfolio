import FrontendProjectCard from "./FrontendProjectCard";
import { frontendProjects } from "./frontend-projects.data";
import "./frontend-projects.css";

function SectionCircuitTop() {
  return (
    <svg
      className="fp-decor fp-decor--top"
      viewBox="0 0 280 120"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M280 10h-42c-18 0-26 8-38 22l-22 24h-44"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
      <path
        d="M280 32h-34c-16 0-24 8-35 20l-24 27h-36"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
      <path
        d="M280 68h-58c-15 0-24-7-36-18l-14-12h-34"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
      <circle cx="134" cy="56" r="4" fill="currentColor" />
      <circle cx="151" cy="79" r="4" fill="currentColor" />
      <circle cx="138" cy="38" r="4" fill="currentColor" />
    </svg>
  );
}

function SectionCircuitBottom() {
  return (
    <svg
      className="fp-decor fp-decor--bottom"
      viewBox="0 0 220 90"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M0 16h38c16 0 24 8 36 21l22 23h42"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
      <path
        d="M0 40h30c14 0 22 8 33 20l20 24h34"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
      <path
        d="M0 70h44c13 0 21-6 31-16l9-9h28"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
      <circle cx="138" cy="60" r="4" fill="currentColor" />
      <circle cx="117" cy="84" r="4" fill="currentColor" />
      <circle cx="112" cy="45" r="4" fill="currentColor" />
    </svg>
  );
}

export default function FrontendProjects() {
  return (
    <section className="fp-section" aria-labelledby="frontend-projects-title">
      <svg
        className="fp-waves"
        viewBox="0 0 1440 120"
        preserveAspectRatio="none"
        fill="none"
        aria-hidden="true"
      >
        <path
          d="M0 62C190 24 360 28 570 66c230 42 430 36 630 0 120-22 250-30 240-8v62H0V62Z"
          fill="#EAF7F8"
        />
        <path
          d="M0 100c240-40 450-28 680 6 240 36 430 10 758-40v34H0v-20Z"
          fill="#DDF2F3"
          fillOpacity="0.7"
        />
      </svg>

      <SectionCircuitTop />
      <SectionCircuitBottom />

      <div className="fp-inner">
        <header className="fp-header" data-aos="fade-up">
          <h3 id="frontend-projects-title" className="fp-heading">
            Frontend <span>Projects</span>
          </h3>
          {/* <p className="fp-intro">
            Interactive, responsive, and pixel-perfect client-side experiences
            crafted with modern frontend technologies.
          </p> */}
        </header>

        <ul className="fp-grid" aria-label="Frontend projects">
          {frontendProjects.map((project, index) => (
            <li key={project.id} className="fp-grid-item">
              <div
                className="fp-reveal"
                data-aos="fade-up"
                data-aos-delay={index > 0 ? index * 100 : undefined}
              >
                <FrontendProjectCard project={project} />
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
