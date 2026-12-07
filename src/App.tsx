import { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import { Routes, Route } from "react-router-dom";
import AOS from "aos";

import Header from "./components/Header/Header";
import Footer from "./components/Footer/Footer";
import ScrollTop from "./components/ScrollTop";

import HomePage from "./pages/HomePage";
import AboutPage from "./pages/AboutPage";
import ResumePage from "./pages/ResumePage";
import PortfolioPage from "./pages/PortfolioPage";
import PortfolioDetails from "./pages/PortfolioDetails";
import ServicesPage from "./pages/ServicesPage";
import ContactPage from "./pages/ContactPage";
import EventsPage from "./pages/EventsPage";

import PersonSchema from "./components/SEO/PersonSchema";
import ServiceSchema from "./components/SEO/ServiceSchema";
import SkillsPage from "./pages/SkillsPage";
import CertificatesPage from "./pages/CertificatesPage";
import WelcomePopup from "./components/WelcomePopup/WelcomePopup";

export default function App() {
  const { i18n } = useTranslation();
  const [theme, setTheme] = useState<"dark" | "light">(() => {
    const savedTheme = localStorage.getItem("theme");
    return savedTheme === "light" ? "light" : "dark";
  });

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    localStorage.setItem("theme", theme);
  }, [theme]);

  useEffect(() => {
    AOS.init({
      once: true,
      duration: 800,
      offset: 100,
    });
  }, []);

  useEffect(() => {
    const isRTL = i18n.language === "ur" || i18n.language === "ar";
    document.documentElement.dir = isRTL ? "rtl" : "ltr";
    document.documentElement.lang = i18n.language;
  }, [i18n.language]);

  return (
    <div className="app-shell">
      <Header
        theme={theme}
        onThemeChange={() =>
          setTheme((currentTheme) => (currentTheme === "dark" ? "light" : "dark"))
        }
      />

      <main className="app-main">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/resume" element={<ResumePage />} />
          <Route path="/skills" element={<SkillsPage />} />
          <Route path="/certificates" element={<CertificatesPage />} />
          <Route path="/projects" element={<PortfolioPage />} />
          <Route path="/projects/:id" element={<PortfolioDetails />} />
          <Route path="/services" element={<ServicesPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="/events" element={<EventsPage />} />
        </Routes>
      </main>

      <Footer />
      <ScrollTop />
      <WelcomePopup />
      <PersonSchema />
      <ServiceSchema />
    </div>
  );
}
