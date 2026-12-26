
import { aboutContent } from "./about.data";

const ProfessionalCard = () => {
  const { professional } = aboutContent;

  return (
    <article className="professional-card">
      <div className="professional-card__top">
        <span data-no-trail className="professional-card__label">
          PROFESSIONAL IDENTITY
        </span>

        <span data-no-trail className="professional-card__status">
          <span />
          SOFTWARE ENGINEER
        </span>
      </div>

      <h3 data-no-trail >{professional.role}</h3>

      <div data-no-trail className="professional-card__focus">
        {professional.focus.map((item) => (
          <span key={item}>{item}</span>
        ))}
      </div>

      <div className="professional-card__details">
        {/* <div>
          <span className="detail-label">EDUCATION</span>
          <strong>{professional.education}</strong>
          <small>{professional.university}</small>
        </div> */}

        <div>
          <span className="detail-label" data-no-trail>APPROACH</span>
          <strong data-no-trail>{professional.approach}</strong>
          <small data-no-trail>From architecture to interface</small>
        </div>
      </div>

      <blockquote data-no-trail>
        “{professional.philosophy}”
      </blockquote>
    </article>
  );
};

export default ProfessionalCard;
