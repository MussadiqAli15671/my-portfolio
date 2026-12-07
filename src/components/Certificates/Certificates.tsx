import { useTranslation } from "react-i18next";
import { Helmet } from "react-helmet-async";
import "./certificates.css";

type Certificate = {
  title: string;
  issuer: string;
  date: string;
  credentialId?: string;
  skills?: string;
  image?: string;
  credentialUrl?: string;
};

const certificates: Certificate[] = [
  {
    title: "AI Workshop: Building with LLMs: From Prompts to Agents",
    issuer: "Jobskillshare (QAU Chapter)",
    date: "Issued Nov 2026",
    credentialId: "271213-76515-35948",
    skills: "Large Language Models (LLM), AI Agents, Prompt Engineering",
    credentialUrl: "https://jobskillshare.org/view-certificate/3d2e1348-b7c1-213c-aa1b-f6703f3291c8",
  },
  {
    title: "Gold Medal Merit Certificate",
    issuer: "National University of Modern Languages",
    date: "Merit Award",
  },
  {
    title: "Artificial Intelligence Foundations: Machine Learning",
    issuer: "LinkedIn",
    date: "Issued Nov 2025",
    skills: "Artificial Intelligence (AI)",
    credentialUrl: "https://www.linkedin.com/learning/certificates/5420992520040ec827bf0bc60aa1ee9fd62f8be9809a35daab76b811143ee0cc/",
  },
  {
    title: "React: Creating and Hosting a Full-Stack Site",
    issuer: "LinkedIn",
    date: "Issued Aug 2025",
    skills: "Full-Stack Development, React.js",
    credentialUrl: "https://www.linkedin.com/learning/certificates/418242732eb07892b8517349547c256cfdd46bdff2f7c04d3a6492c682fb1de0/",
  },
  {
    title: ".NET Fundamentals: Concepts, APIs, and Libraries in the .NET Framework",
    issuer: "LinkedIn",
    date: "Issued Aug 2025",
    skills: ".NET Framework",
    credentialUrl: "https://www.linkedin.com/learning/certificates/b8eab716f530a8ce4657c562e1f9580b207441b7ccef5260044a4157c481887a/",
  },
  {
    title: "Digital Marketing Course",
    issuer: "Ultimate Digital Learning",
    date: "Issued Jun 2021",
    skills: "Digital Marketing, Freelancing",
  },
  {
    title: "Web Dev Marathon (NasCon'24)",
    issuer: "FAST National University of Computer and Emerging Sciences",
    date: "Issued Mar 2024",
  },
  {
    title: "Shell Tameer Enterprise Development Bootcamp",
    issuer: "Shell",
    date: "Issued Feb 2024",
  },
  {
    title: "Community Work",
    issuer: "Maham Imran Foundation",
    date: "Issued May 2022",
  },
];

export default function Certificates() {
  const { t } = useTranslation();

  return (
    <>
      <Helmet>
        <title>{t("certificates.seo.title")} | Mussadiq Ali</title>
        <meta name="description" content={t("certificates.seo.description")} />
        <meta name="keywords" content={t("certificates.seo.keywords")} />
        <link
          rel="canonical"
          href="https://mussadiq-ali-portfolio.vercel.app/certificates"
        />
      </Helmet>

      <section id="certificates" className="certificates-section">
        <div className="container">
          <div className="certificates-title" data-aos="fade-up">
            <h2>{t("certificates.title")}</h2>
            <p>{t("certificates.subtitle")}</p>
          </div>

          <div className="row g-4">
            {certificates.map((certificate, index) => (
              <div
                key={`${certificate.title}-${certificate.issuer}`}
                className="col-lg-4 col-md-6"
                data-aos="fade-up"
                data-aos-delay={index * 100}
              >
                <article className="certificate-card">
                  {certificate.image && (
                    <img
                      className="certificate-image"
                      src={`/assets/img/certificates/${certificate.image}`}
                      alt={certificate.title}
                    />
                  )}
                  <div className="certificate-icon">
                    <i className="bi bi-award-fill" />
                  </div>
                  <h3>{certificate.title}</h3>
                  <p className="certificate-issuer">
                    {certificate.issuer}
                  </p>
                  <span className="certificate-date">
                    {certificate.date}
                  </span>
                  {certificate.credentialId && (
                    <p className="certificate-meta">
                      Credential ID: {certificate.credentialId}
                    </p>
                  )}
                  {certificate.skills && (
                    <p className="certificate-meta">Skills: {certificate.skills}</p>
                  )}
                  {certificate.credentialUrl && (
                    <a
                      className="certificate-link"
                      href={certificate.credentialUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      Show credential <i className="bi bi-box-arrow-up-right" />
                    </a>
                  )}
                </article>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
