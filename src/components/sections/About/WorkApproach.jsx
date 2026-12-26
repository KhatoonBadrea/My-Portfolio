
import { aboutContent } from "./about.data";

const WorkApproach = () => {
  return (
    <div className="work-approach">
      <div className="work-approach__heading">
        <span data-no-trail>MY APPROACH</span>
        <p data-no-trail>How I turn ideas into meaningful solutions.</p>
      </div>

      <div  className="work-approach__grid">
        {aboutContent.workflow.map((item) => (
          <article data-no-trail className="approach-card" key={item.number}>
            <span data-no-trail className="approach-card__number">
              {item.number}
            </span>

            <h3 data-no-trail>{item.title}</h3>
            <span  data-no-trail className="approach-card__subtitle">
              {item.subtitle}
            </span>

            <p data-no-trail>{item.description}</p>

            <span data-no-trail className="approach-card__arrow">↗</span>
          </article>
        ))}
      </div>
    </div>
  );
};

export default WorkApproach;
