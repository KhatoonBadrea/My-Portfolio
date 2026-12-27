import { aboutContent } from "./about.data";

const WorkApproach = () => {
  return (
    <div className="work-approach">
      <h3 className="work-approach__title" data-no-trail data-aos="fade-up">
        How I turn ideas into meaningful solutions.
      </h3>

      <div className="work-approach__grid">
        {aboutContent.workflow.map((item, index) => (
          <article
            className="approach-step"
            key={item.number}
            data-aos="fade-up"
            data-aos-delay={index > 0 ? index * 100 : undefined}
          >
            {/* <span className="approach-step__number" data-no-trail>
              {item.number}
            </span> */}

            <h4 data-no-trail>{item.title}</h4>

            <span className="approach-step__subtitle" data-no-trail>
              {item.subtitle}
            </span>

            <span className="approach-step__accent" aria-hidden="true" />

            <p data-no-trail>{item.description}</p>
          </article>
        ))}
      </div>
    </div>
  );
};

export default WorkApproach;
