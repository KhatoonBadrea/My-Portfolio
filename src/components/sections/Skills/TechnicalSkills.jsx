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
      <div className="skills-container">
        <header className="skills-header">
          <p className="skills-eyebrow">
            TOOLS ARE SECONDARY. ENGINEERING COMES FIRST.
          </p>
          <h2 id="skills-title">Technical Expertise</h2>
          <span className="skills-accent" aria-hidden="true" />
        </header>

        <ul className="skills-panel" aria-label="Technical expertise categories">
          {skillCategories.map((category) => (
            <SkillCategoryRow key={category.id} category={category} />
          ))}
        </ul>
      </div>
    </section>
  );
}
