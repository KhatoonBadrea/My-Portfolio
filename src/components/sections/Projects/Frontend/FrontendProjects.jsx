import { useCallback, useState } from "react";
import FrontendProjectCard from "./FrontendProjectCard";
import { frontendProjects } from "./frontend-projects.data";
import "./frontend-projects.css";

export default function FrontendProjects() {
  const [expandedId, setExpandedId] = useState(null);

  const handleExpand = useCallback((id) => setExpandedId(id), []);

  const handleCollapse = useCallback((id) => {
    setExpandedId((current) => (current === id ? null : current));
  }, []);

  return (
    <div className="fp-section">
      <div className="projects-category-heading fp-category-heading">
        <div>
          <span className="projects-category-index">02</span>
          <h3>Frontend Projects</h3>
        </div>
        <span className="projects-category-note">
          INTERFACES · MOTION · CRAFT
        </span>
      </div>

      <ul className="fp-rail" aria-label="Frontend projects">
        {frontendProjects.map((project) => {
          const expanded = expandedId === project.id;
          return (
            <li
              key={project.id}
              className={`fp-rail-item${expanded ? " is-expanded" : ""}`}
            >
              <FrontendProjectCard
                project={project}
                expanded={expanded}
                onExpand={handleExpand}
                onCollapse={handleCollapse}
              />
            </li>
          );
        })}
      </ul>
    </div>
  );
}
