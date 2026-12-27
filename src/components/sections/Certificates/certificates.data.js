import certificatePlaceholder01 from "../../../assets/certificates/khatoon eiad badrea Certificate.pdf";
import certificatePlaceholder02 from "../../../assets/certificates/khatoon eiad badrea Certificate2.pdf";
import focalLogo from "../../../assets/images/focal x.png";

// Placeholder entries — replace with your actual certificates.
// To use your original PDF files:
//   1. Put the PDF files inside src/assets/certificates/
//   2. Import them above and set `certificateUrl` to the imported file.
// `certificateUrl` is optional: set it to null (or remove it) and the
// "View Certificate" control is hidden for that entry.
export const certificates = [
  {
    id: "certificate-01",
    title: "Web Development – Back-end Level 1",
    organization: "Focal X",
    issueDate: "2024",
    organizationLogo: focalLogo,
    description:
      "Successfully completed a four-month Back-end Development internship program at Focal X, earning passing grades",
    certificateUrl: certificatePlaceholder01,
  },
  {
    id: "certificate-02",
    title: "Web Development – Back-end Level 2",
    organization: "Focal X",
    issueDate: "2025",
    organizationLogo: focalLogo,
    description:
      "Completed advanced coursework in back-end development, focusing on server-side programming and database management",
    certificateUrl: certificatePlaceholder02,
  },
];
