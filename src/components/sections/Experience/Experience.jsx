import ExperienceItem from "./ExperienceItem";
import { experienceEntries } from "./experience.data";
import "./experience.css";

export default function Experience() {
  return (
    <section
      id="experience"
      className="experience-section"
      aria-labelledby="experience-title"
    >
      <div className="experience-container">
        <header className="experience-header">
          <h2 id="experience-title">Professional Experience</h2>
          <p>My professional journey, practical experience, and contributions.</p>
        </header>

        <ol className="experience-timeline">
          {experienceEntries.map((entry) => (
            <ExperienceItem key={entry.id} entry={entry} />
          ))}
        </ol>
      </div>
    </section>
  );
}
