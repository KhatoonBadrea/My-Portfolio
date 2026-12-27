// Editable contact details.
// - email: enter only the email address (the mailto: prefix is added below)
// - github / linkedin: enter the full profile URL
// - whatsapp: replace YOUR_WHATSAPP_NUMBER with the full international
//   number in digits only (no +, spaces, or dashes), e.g. "15551234567".
export const contactDetails = {
  email: "khatoonbadrea11@gmail.com",
  github: "https://github.com/KhatoonBadrea",
  linkedin: "https://linkedin.com/in/khatoonbadrea",
  whatsapp: "963932944920",
};

export const emailHref = `mailto:${contactDetails.email}`;

const whatsappNumber = contactDetails.whatsapp.replace(/\D/g, "");

export const whatsappHref = `https://wa.me/${
  whatsappNumber || "YOUR_WHATSAPP_NUMBER"
}`;

export const contactLinks = [
  {
    id: "email",
    label: "Email",
    value: "Send a message",
    href: emailHref,
    external: false,
  },
  {
    id: "github",
    label: "GitHub",
    value: "View profile",
    href: contactDetails.github,
    external: true,
  },
  {
    id: "linkedin",
    label: "LinkedIn",
    value: "View profile",
    href: contactDetails.linkedin,
    external: true,
  },
  {
    id: "whatsapp",
    label: "WhatsApp",
    value: "Start a chat",
    href: whatsappHref,
    external: true,
  },
];
