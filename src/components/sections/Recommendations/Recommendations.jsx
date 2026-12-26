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
      <div className="recommendations-container">
        <header className="recommendations-header">
          <h2 id="recommendations-title">Recommendations</h2>
          <p>Kind words from people I&apos;ve had the opportunity to work with.</p>
        </header>

        <div className="recommendations-grid">
          {recommendations.map((recommendation) => (
            <RecommendationCard
              key={recommendation.id}
              recommendation={recommendation}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
