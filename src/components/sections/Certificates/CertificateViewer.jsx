import { useEffect, useRef } from "react";
import { createPortal } from "react-dom";

const FOCUSABLE_SELECTOR =
  'a[href], button:not([disabled]), iframe, [tabindex]:not([tabindex="-1"])';

function CloseIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="m6 6 12 12M18 6 6 18" />
    </svg>
  );
}

export default function CertificateViewer({ certificate, onClose }) {
  const { title, organization, issueDate, certificateUrl } = certificate;
  const dialogRef = useRef(null);
  const closeRef = useRef(null);
  const isPdf =
    /\.pdf($|[?#])/i.test(certificateUrl || "") ||
    /^data:application\/pdf/i.test(certificateUrl || "");

  useEffect(() => {
    const previousOverflow = document.body.style.overflow;
    const previouslyFocused = document.activeElement;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();

    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        onClose();
        return;
      }

      if (event.key !== "Tab") return;

      const dialog = dialogRef.current;
      if (!dialog) return;
      const focusable = Array.from(dialog.querySelectorAll(FOCUSABLE_SELECTOR));
      if (focusable.length === 0) return;

      const first = focusable[0];
      const last = focusable[focusable.length - 1];

      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", handleKeyDown);
      if (
        previouslyFocused instanceof HTMLElement &&
        previouslyFocused.isConnected
      ) {
        previouslyFocused.focus();
      }
    };
  }, [onClose]);

  const handleBackdropClick = (event) => {
    if (event.target === event.currentTarget) onClose();
  };

  return createPortal(
    <div
      className="certificate-viewer-backdrop"
      role="presentation"
      onClick={handleBackdropClick}
    >
      <section
        ref={dialogRef}
        className="certificate-viewer"
        role="dialog"
        aria-modal="true"
        aria-labelledby="certificate-viewer-title"
      >
        <header className="certificate-viewer__topbar">
          <div className="certificate-viewer__heading">
            <span className="certificate-viewer__eyebrow">
              {organization}
              {issueDate ? ` · ${issueDate}` : ""}
            </span>
            <h2 id="certificate-viewer-title">{title}</h2>
          </div>

          <button
            ref={closeRef}
            type="button"
            className="certificate-viewer__close"
            onClick={onClose}
            aria-label="Close certificate viewer"
          >
            <CloseIcon />
          </button>
        </header>

        <div className="certificate-viewer__stage">
          {isPdf ? (
            <iframe
              className="certificate-viewer__frame"
              src={certificateUrl}
              title={`${title} certificate PDF`}
            />
          ) : (
            <img
              className="certificate-viewer__image"
              src={certificateUrl}
              alt={`${title} certificate`}
            />
          )}
        </div>

        <footer className="certificate-viewer__footer">
          <a
            className="text-link certificate-viewer__open"
            href={certificateUrl}
            target="_blank"
            rel="noreferrer"
          >
            {isPdf ? "Open PDF in new tab" : "Open image in new tab"}
          </a>
        </footer>
      </section>
    </div>,
    document.body,
  );
}
