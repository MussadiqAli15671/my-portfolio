import { useEffect, useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import "./welcomePopup.css";

export default function WelcomePopup() {
  const { t } = useTranslation();
  const [isOpen, setIsOpen] = useState(true);
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!isOpen) return;

    closeButtonRef.current?.focus();
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setIsOpen(false);
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen]);

  if (!isOpen) return null;

  return (
    <div
      className="welcome-popup-backdrop"
      onClick={() => setIsOpen(false)}
    >
      <section
        aria-labelledby="welcome-popup-title"
        aria-modal="true"
        className="welcome-popup"
        role="dialog"
        onClick={() => setIsOpen(false)}
      >
        <button
          aria-label="Close welcome message"
          className="welcome-popup-close"
          onClick={() => setIsOpen(false)}
          ref={closeButtonRef}
          type="button"
        >
          <i aria-hidden="true" className="bi bi-x-lg" />
        </button>

        <div aria-hidden="true" className="welcome-popup-orb">
          <i className="bi bi-chat-heart-fill" />
        </div>

        <p className="welcome-popup-eyebrow">OPEN TO COLLABORATE</p>
        <h2 id="welcome-popup-title">Let&apos;s come together, let&apos;s talk!</h2>
        <p className="welcome-popup-message">
          Feel free to contact me for AI software solutions, web development,
          app development, or any other software solution or research
          assistance.
        </p>

        <a
          aria-label="Email Mussadiq at mussadiqdev@gmail.com"
          className="welcome-popup-email"
          href="mailto:mussadiqdev@gmail.com"
          rel="noopener noreferrer"
          target="_blank"
        >
          <i aria-hidden="true" className="bi bi-envelope-fill" />
          mussadiqdev@gmail.com
        </a>
        <a
          className="welcome-popup-cta"
          onClick={() => setIsOpen(false)}
          href="https://wa.me/923105292088"
          rel="noopener noreferrer"
          target="_blank"
        >
          <i aria-hidden="true" className="bi bi-whatsapp" />
          {t("hero.whatsapp")} — <span>{t("hero.whatsappCta")}</span>
        </a>
        <p className="welcome-popup-dismiss-hint">Tap anywhere to close</p>
      </section>
    </div>
  );
}
