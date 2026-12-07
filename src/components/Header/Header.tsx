import { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import "./header.css";
import { Link } from "react-router-dom";

type HeaderProps = {
  theme: "dark" | "light";
  onThemeChange: () => void;
};

export default function Header({ theme, onThemeChange }: HeaderProps) {
  const [open, setOpen] = useState(false);
  const { t, i18n } = useTranslation();

  useEffect(() => {
    document.body.classList.toggle("sidebar-active", open);
  }, [open]);

  // 🔁 Handle RTL / LTR automatically
  useEffect(() => {
    document.documentElement.lang = i18n.language;
    document.documentElement.dir =
      i18n.language === "ur" || i18n.language === "ar" ? "rtl" : "ltr";
  }, [i18n.language]);

  return (
    <>
      {/* ===== TOGGLE BUTTON ===== */}
      <button className="header-toggle" onClick={() => setOpen(!open)}>
        <i className={`bi ${open ? "bi-x" : "bi-list"}`} />
      </button>

      <button
        className="theme-toggle"
        type="button"
        onClick={onThemeChange}
        aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} theme`}
        title={`Switch to ${theme === "dark" ? "light" : "dark"} theme`}
      >
        <i className={`bi ${theme === "dark" ? "bi-sun-fill" : "bi-moon-stars-fill"}`} />
      </button>

      {/* ===== SIDEBAR ===== */}
      <header
        id="header"
        className={`header d-flex flex-column ${open ? "header-show" : ""}`}
      >
        {/* SITE NAME */}
        <Link to="/" onClick={() => setOpen(false)} style={{ textDecoration: "none" }}>
          <h1 className="sitename">{t("header.name")}</h1>
        </Link>

        {/* NAV MENU */}
        <nav className="navmenu">
          <ul>
            <li>
              <Link to="/" onClick={() => setOpen(false)}>
                {t("header.menu.home")}
              </Link>
            </li>
            <li>
              <Link to="/about" onClick={() => setOpen(false)}>
                {t("header.menu.about")}
              </Link>
            </li>
            <li>
              <Link to="/resume" onClick={() => setOpen(false)}>
                {t("header.menu.resume")}
              </Link>
            </li>
            <li>
              <Link to="/skills" onClick={() => setOpen(false)}>
                {t("header.menu.skills")}
              </Link>
            </li>
            <li>
              <Link to="/projects" onClick={() => setOpen(false)}>
                {t("header.menu.projects")}
              </Link>
            </li>
            <li>
              <Link to="/certificates" onClick={() => setOpen(false)}>
                {t("header.menu.certificates")}
              </Link>
            </li>
            <li>
              <Link to="/services" onClick={() => setOpen(false)}>
                {t("header.menu.services")}
              </Link>
            </li>
            <li>
              <Link to="/events" onClick={() => setOpen(false)}>
                {t("header.menu.events")}
              </Link>
            </li>
            <li>
              <Link to="/contact" onClick={() => setOpen(false)}>
                {t("header.menu.contact")}
              </Link>
            </li>
          </ul>
        </nav>
      </header>
    </>
  );
}
