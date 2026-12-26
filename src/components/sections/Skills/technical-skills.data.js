// Editable technical expertise categories.
// - Add / remove a category: add or remove an object in this array.
// - Reorder categories: move objects within the array.
// - Edit `title` or `description` to update the row content.
// - `icon` selects the small line icon: "backend", "frontend", "database", or "layers".
// The categories are based on technologies referenced in the portfolio projects.
export const skillCategories = [
  {
    id: "backend-development",
    title: "Backend Development",
    icon: "backend",
    description:
      "Server-side application logic and REST APIs built with PHP and Laravel, including JWT authentication, queues and jobs, scheduled Cron tasks, and dependency management with Composer.",
  },
  {
    id: "frontend-development",
    title: "Frontend Development",
    icon: "frontend",
    description:
      "Responsive interfaces built with React and JavaScript, structured with semantic HTML and CSS, styled with Tailwind CSS, and developed using Vite and the Context API.",
  },
  {
    id: "databases-tools",
    title: "Databases & Tools",
    icon: "database",
    description:
      "Data storage and development tooling including MySQL, API testing with Postman, containerized environments with Docker, version control through Git and GitHub, and payment handling with Stripe.",
  },
  {
    id: "architecture-development-practices",
    title: "Architecture & Development Practices",
    icon: "layers",
    description:
      "Engineering practices shaped by REST API design, authentication and authorization, role-based access control, and database design, alongside responsive design, clean code, and problem solving.",
  },
];
