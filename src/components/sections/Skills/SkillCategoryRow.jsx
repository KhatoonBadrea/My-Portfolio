const icons = {
  backend: (
    <>
      <rect x="4" y="4" width="16" height="7" rx="2" />
      <rect x="4" y="13" width="16" height="7" rx="2" />
      <path d="M8 7.5h.01M8 16.5h.01M12 7.5h5M12 16.5h5" />
    </>
  ),
  frontend: (
    <>
      <rect x="3" y="4" width="18" height="16" rx="2" />
      <path d="M3 9h18" />
      <path d="M7 6.5h.01M10 6.5h.01" />
    </>
  ),
  database: (
    <>
      <ellipse cx="12" cy="5" rx="7" ry="3" />
      <path d="M5 5v7c0 1.7 3.1 3 7 3s7-1.3 7-3V5" />
      <path d="M5 12v7c0 1.7 3.1 3 7 3s7-1.3 7-3v-7" />
    </>
  ),
  layers: (
    <>
      <path d="m12 3 9 5-9 5-9-5 9-5Z" />
      <path d="m3 12 9 5 9-5" />
      <path d="m3 16 9 5 9-5" />
    </>
  ),
};

export default function SkillCategoryRow({ category, index = 0 }) {
  const { id, title, description, icon } = category;

  return (
    <li
      className="skill-row"
      data-skill-category={id}
      data-aos="fade-up"
      data-aos-delay={index > 0 ? index * 100 : undefined}
    >
      <div className="skill-row__identity">
        <span className="skill-row__icon" aria-hidden="true">
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinecap="round"
            strokeLinejoin="round"
            focusable="false"
          >
            {icons[icon] ?? icons.layers}
          </svg>
        </span>
        <h3 className="skill-row__title">{title}</h3>
      </div>

      <p className="skill-row__description">{description}</p>
    </li>
  );
}
