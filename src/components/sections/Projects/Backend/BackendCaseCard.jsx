export default function BackendCaseCard({ project, onOpen }) {
  return (
    <article  data-no-trail className="backend-case-card">
      {/* <span className="backend-case-number">Case study {project.number}</span> */}
      <h4 className="backend-case-title">{project.title}</h4>
      <p className="backend-case-summary">{project.summary}</p>
      <span className="text-link backend-case-cue" aria-hidden="true">
        View case study
      </span>
      <button
        type="button"
        className="backend-case-trigger"
        onClick={onOpen}
        aria-label={`Open ${project.title} case study`}
      />
    </article>
  );
}
