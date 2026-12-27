import { useState } from "react";
import BackendCaseCard from "./Backend/BackendCaseCard";
import CaseStudyModal from "./Backend/CaseStudyModal";
import { backendProjects } from "./projects.data";
import FrontendProjects from "./Frontend/FrontendProjects";
import "./projects.css";

export default function Projects() {
  const [activeProject, setActiveProject] = useState(null);

  return (
    <section id="projects" className="projects-section">
      <div className="container">
        <div className="projects-heading" data-aos="fade-up">
          <span className="projects-eyebrow">
            <span className="projects-eyebrow-line" />
            Selected work
          </span>
          <h2  data-no-trail>
            Projects built with <span>purpose.</span>
          </h2>
          <p  data-no-trail>
            A closer look at the problems I worked on, the systems behind them,
            and the solutions they deliver.
          </p>
        </div>

        <div className="projects-category-heading" data-aos="fade-up">
          <div>
            <span className="projects-category-index"></span>
            <h3>Backend <span>Case Studies</span></h3>
          </div>
        </div>

        <div className="backend-projects-grid">
          {backendProjects.map((project, index) => (
            <div
              key={project.id}
              className="backend-case-reveal"
              data-aos="fade-up"
              data-aos-delay={index > 0 ? index * 100 : undefined}
            >
              <BackendCaseCard
                project={project}
                onOpen={() => setActiveProject(project)}
              />
            </div>
          ))}
        </div>

        <FrontendProjects />
      </div>

      {activeProject && (
        <CaseStudyModal
          project={activeProject}
          onClose={() => setActiveProject(null)}
        />
      )}
    </section>
  );
}
