// Editable contact details.
// Replace these placeholder values with your own details.
// - email: enter only the email address (the mailto: prefix is added below)
// - github / linkedin: enter the full profile URL
export const contactDetails = {
  email: "hello@example.com",
  github: "https://github.com/your-username",
  linkedin: "https://www.linkedin.com/in/your-profile",
};

const displayUrl = (url) =>
  url.replace(/^https?:\/\/(www\.)?/i, "").replace(/\/$/, "");

export const emailHref = `mailto:${contactDetails.email}`;

export const contactLinks = [
  {
    id: "email",
    label: "Email",
    value: contactDetails.email,
    href: emailHref,
    external: false,
  },
  {
    id: "github",
    label: "GitHub",
    value: displayUrl(contactDetails.github),
    href: contactDetails.github,
    external: true,
  },
  {
    id: "linkedin",
    label: "LinkedIn",
    value: displayUrl(contactDetails.linkedin),
    href: contactDetails.linkedin,
    external: true,
  },
];
