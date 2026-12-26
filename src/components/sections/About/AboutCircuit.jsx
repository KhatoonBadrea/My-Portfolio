
const AboutCircuit = () => {
  return (
    <svg
      className="about-circuit"
      viewBox="0 0 360 180"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M5 90 H75 Q95 90 95 70 V35 Q95 15 115 15 H190"
        stroke="currentColor"
        strokeWidth="1.5"
      />
      <path
        d="M95 90 H155 Q175 90 175 110 V140 Q175 160 195 160 H275"
        stroke="currentColor"
        strokeWidth="1.5"
      />
      <path
        d="M190 15 H250 Q270 15 270 35 V55 Q270 75 290 75 H350"
        stroke="currentColor"
        strokeWidth="1.5"
      />
      <path
        d="M175 110 H235 Q255 110 255 90 V75"
        stroke="currentColor"
        strokeWidth="1.5"
      />

      {[
        [5, 90],
        [190, 15],
        [275, 160],
        [350, 75],
        [255, 75],
      ].map(([cx, cy], index) => (
        <circle
          key={index}
          cx={cx}
          cy={cy}
          r="4"
          fill="#85CED1"
        />
      ))}
    </svg>
  );
};

export default AboutCircuit;
