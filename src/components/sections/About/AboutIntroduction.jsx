
import { aboutContent } from "./about.data";

const AboutIntroduction = () => {
  return (
    <div className="about-introduction">
      <div className="about-introduction__label" data-no-trail>
        A LITTLE ABOUT MYSELF
      </div>

      <div className="about-introduction__content" data-no-trail>
        {aboutContent.introduction.map((paragraph, index) => (
          <p key={index}>
            {paragraph.text}
          </p>
        ))}
      </div>
    </div>
  );
};

export default AboutIntroduction;
