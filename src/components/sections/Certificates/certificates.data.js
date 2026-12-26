import certificatePlaceholder01 from "../../../assets/certificates/certificate-placeholder-01.pdf";
import certificatePlaceholder02 from "../../../assets/certificates/certificate-placeholder-02.pdf";

// Placeholder entries — replace with your actual certificates.
// To use your original PDF files:
//   1. Put the PDF files inside src/assets/certificates/
//   2. Import them above and set `certificateUrl` to the imported file.
// `certificateUrl` is optional: set it to null (or remove it) and the
// "View Certificate" control is hidden for that entry.
export const certificates = [
  {
    id: "certificate-01",
    title: "Certificate Title One",
    organization: "Issuing Organization",
    issueDate: "Year",
    description:
      "A short placeholder description for the first certificate. Replace it with a brief summary of the program, course, or achievement.",
    certificateUrl: certificatePlaceholder01,
  },
  {
    id: "certificate-02",
    title: "Certificate Title Two",
    organization: "Issuing Organization",
    issueDate: "Year",
    description:
      "A short placeholder description for the second certificate. Replace it with a brief summary of the program, course, or achievement.",
    certificateUrl: certificatePlaceholder02,
  },
];
