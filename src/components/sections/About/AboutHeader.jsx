import { aboutContent } from "./about.data";
import AboutCircuit from "./AboutCircuit";

const AboutHeader = () => {
  return (
    <header className="about-header">
      <div className="about-header__main">
        <h2 className="about-header__title" data-no-trail>
          {aboutContent.title.first}
          <br />
          <span>{aboutContent.title.second}</span>
        </h2>

        <AboutCircuit />
      </div>
    </header>
  );
};

export default AboutHeader;
