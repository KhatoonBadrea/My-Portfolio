import { useLayoutEffect, useRef, useState } from "react";

function getInitials(name = "") {
  return (
    name
      .trim()
      .split(/\s+/)
      .slice(0, 2)
      .map((word) => word[0])
      .join("")
      .toUpperCase() || "?"
  );
}

export default function RecommendationCard({ recommendation }) {
  const {
    id,
    message,
    companyName,
    companyLogo,
    authorName,
    authorPosition,
  } = recommendation;

  const messageId = `${id}-message`;
  const messageRef = useRef(null);
  const clipRef = useRef(null);
  const collapsedHeightRef = useRef(null);

  const [open, setOpen] = useState(false);
  const [clamped, setClamped] = useState(true);
  const [canToggle, setCanToggle] = useState(false);
  const [failedLogo, setFailedLogo] = useState(null);

  // Keeps the clip height in sync with the message so expand/collapse can be
  // animated with a simple CSS max-height transition, including on resize.
  useLayoutEffect(() => {
    const messageEl = messageRef.current;
    const clipEl = clipRef.current;
    if (!messageEl || !clipEl) return;

    const syncHeight = () => {
      if (clamped) {
        const height = messageEl.getBoundingClientRect().height;
        collapsedHeightRef.current = height;
        clipEl.style.maxHeight = `${height}px`;
        setCanToggle(messageEl.scrollHeight > messageEl.clientHeight + 1);
      } else if (open) {
        clipEl.style.maxHeight = `${Math.ceil(
          messageEl.getBoundingClientRect().height,
        )}px`;
      } else if (collapsedHeightRef.current != null) {
        clipEl.style.maxHeight = `${collapsedHeightRef.current}px`;
      }
    };

    syncHeight();

    const observer = new ResizeObserver(syncHeight);
    observer.observe(messageEl);
    return () => observer.disconnect();
  }, [clamped, open]);

  const handleToggle = () => {
    if (open) {
      setOpen(false);
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        setClamped(true);
      }
      return;
    }

    setClamped(false);
    setOpen(true);
  };

  const handleTransitionEnd = (event) => {
    if (
      event.target !== clipRef.current ||
      event.propertyName !== "max-height"
    ) {
      return;
    }
    if (!open) setClamped(true);
  };

  const hasLogo = Boolean(companyLogo) && failedLogo !== companyLogo;

  return (
    <article className="recommendation-card">
      <div className="rc-body">
        <div
          ref={clipRef}
          className="rc-message-clip"
          onTransitionEnd={handleTransitionEnd}
        >
          <p
            ref={messageRef}
            id={messageId}
            className={`rc-message${clamped ? " is-clamped" : ""}`}
          >
            {message}
          </p>
        </div>

        {canToggle && (
          <button
            type="button"
            className="rc-toggle"
            aria-expanded={open}
            aria-controls={messageId}
            onClick={handleToggle}
          >
            {open ? "See less" : "See more"}
          </button>
        )}
      </div>

      <footer className="rc-company">
        <span className="rc-logo-box">
          {hasLogo ? (
            <img
              className="rc-logo"
              src={companyLogo}
              alt={`${companyName} logo`}
              decoding="async"
              onError={() => setFailedLogo(companyLogo)}
            />
          ) : (
            <span
              className="rc-logo-fallback"
              role="img"
              aria-label={`${companyName} logo`}
            >
              {getInitials(companyName)}
            </span>
          )}
        </span>

        <div className="rc-company-meta">
          <p className="rc-company-name">{companyName}</p>
          <p className="rc-author">{authorName}</p>
          {authorPosition && (
            <p className="rc-author-position">{authorPosition}</p>
          )}
        </div>
      </footer>
    </article>
  );
}
