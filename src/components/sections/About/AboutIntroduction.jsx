import { aboutContent } from "./about.data";

const AboutIntroduction = () => {
  return (
    <div
      className="about-introduction"
      data-no-trail
      data-aos="fade-up"
      data-aos-delay="100"
    >
      {aboutContent.introduction.map((paragraph, index) => (
        <p key={index}>{paragraph.text}</p>
      ))}
    </div>
  );
};

export default AboutIntroduction;
