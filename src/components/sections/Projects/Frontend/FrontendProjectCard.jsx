export default function FrontendProjectCard({
  project,
  expanded,
  onExpand,
  onCollapse,
}) {
  return (
    <article
      className={`fp-card${expanded ? " is-expanded" : ""}`}
      onMouseEnter={() => onExpand(project.id)}
      onMouseLeave={() => onCollapse(project.id)}
      onFocus={() => onExpand(project.id)}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) {
          onCollapse(project.id);
        }
      }}
    >
      <h4 className="fp-card-title">{project.title}</h4>
      <p className="fp-card-description">{project.description}</p>
      <a
        className="fp-card-link"
        href={project.projectUrl}
        target="_blank"
        rel="noreferrer"
        aria-label={`View ${project.title}`}
      >
        View project
      </a>
    </article>
  );
}
