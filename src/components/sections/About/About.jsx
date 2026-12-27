import AboutHeader from "./AboutHeader";
import AboutIntroduction from "./AboutIntroduction";
import WorkApproach from "./WorkApproach";
import "./about.css";

const About = () => {
  return (
    <section id="about" className="about-section">
      <div className="container">
        <div className="about-layout">
          <AboutHeader />
          <AboutIntroduction />
        </div>
        <WorkApproach />
      </div>
    </section>
  );
};

export default About;
