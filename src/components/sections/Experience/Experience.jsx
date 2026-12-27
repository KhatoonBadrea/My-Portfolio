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
      <div className="container">
        <header className="experience-header" data-aos="fade-up">
          <h2  data-no-trail id="experience-title">Professional Experience</h2>
          <p>My professional journey, practical experience, and contributions.</p>
        </header>

        <ol className="experience-timeline">
          {experienceEntries.map((entry, index) => (
            <ExperienceItem key={entry.id} entry={entry} index={index} />
          ))}
        </ol>
      </div>
    </section>
  );
}
