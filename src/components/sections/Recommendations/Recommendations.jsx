import RecommendationCard from "./RecommendationCard";
import { recommendations } from "./recommendations.data";
import "./recommendations.css";

export default function Recommendations() {
  return (
    <section
      id="recommendations"
      className="recommendations-section"
      aria-labelledby="recommendations-title"
    >
      <div className="container">
        <header className="recommendations-header" data-aos="fade-up">
          <h2  data-no-trail id="recommendations-title">Recommendations</h2>
          <p  data-no-trail>Kind words from people I&apos;ve had the opportunity to work with.</p>
        </header>

        <div className="recommendations-grid">
          {recommendations.map((recommendation, index) => (
            <div
              key={recommendation.id}
              className="recommendation-reveal"
              data-aos="fade-up"
              data-aos-delay={index > 0 ? index * 100 : undefined}
            >
              <RecommendationCard recommendation={recommendation} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
