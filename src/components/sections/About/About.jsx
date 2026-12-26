import AboutHeader from "./AboutHeader";
import AboutIntroduction from "./AboutIntroduction";
import ProfessionalCard from "./ProfessionalCard";
import WorkApproach from "./WorkApproach";
import "./about.css";

const About = () => {
  return (
    <section id="about" className="about-section">
      <div className="about-container">
        <AboutHeader />
        <AboutIntroduction />
        <ProfessionalCard />
        <WorkApproach />
      </div>
    </section>
  );
};

export default About;
