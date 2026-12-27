import { aboutContent } from "./about.data";

const AboutHeader = () => {
  return (
    <header className="about-header" data-aos="fade-up">
      <h2 className="about-header__title" data-no-trail>
        {aboutContent.title.first}
        <br />
        <span>{aboutContent.title.second}</span>
      </h2>
    </header>
  );
};

export default AboutHeader;
