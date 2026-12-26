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
      <div className="projects-container">
        <div className="projects-heading">
          <span className="projects-eyebrow">
            <span className="projects-eyebrow-line" />
            SELECTED WORK
          </span>
          <h2>
            Projects built with <span>purpose.</span>
          </h2>
          <p>
            A closer look at the problems I worked on, the systems behind them,
            and the solutions they deliver.
          </p>
        </div>

        <div className="projects-category-heading">
          <div>
            <span className="projects-category-index">01</span>
            <h3>Backend Case Studies</h3>
          </div>
          <span className="projects-category-note">SYSTEMS · LOGIC · ARCHITECTURE</span>
        </div>

        <div className="backend-projects-grid">
          {backendProjects.map((project) => (
            <BackendCaseCard
              key={project.id}
              project={project}
              onOpen={() => setActiveProject(project)}
            />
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
