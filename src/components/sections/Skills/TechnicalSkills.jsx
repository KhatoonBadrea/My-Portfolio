import SkillCategoryRow from "./SkillCategoryRow";
import { skillCategories } from "./technical-skills.data";
import "./technical-skills.css";

export default function TechnicalSkills() {
  return (
    <section
      id="skills"
      className="skills-section"
      aria-labelledby="skills-title"
    >
      <div className="container">
        <header className="skills-header" data-aos="fade-up">
          <p className="skills-eyebrow">
            TOOLS ARE SECONDARY. ENGINEERING COMES FIRST.
          </p>
          <h2  data-no-trail id="skills-title">Technical Expertise</h2>
          <span className="skills-accent" aria-hidden="true" />
        </header>

        <ul  data-no-trail className="skills-panel" aria-label="Technical expertise categories">
          {skillCategories.map((category, index) => (
            <SkillCategoryRow
              key={category.id}
              category={category}
              index={index}
            />
          ))}
        </ul>
      </div>
    </section>
  );
}
