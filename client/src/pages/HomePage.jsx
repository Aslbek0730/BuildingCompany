import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Helmet } from "react-helmet-async";
import { Link } from "react-router-dom";
import api from "../api/client.js";
import { useLanguage } from "../context/LanguageContext.jsx";

const HomePage = () => {
  const [services, setServices] = useState([]);
  const [projects, setProjects] = useState([]);
  const { t } = useLanguage();
  const stats = t("home.stats");
  const fallbackServices = t("home.servicesFallback");
  const testimonials = t("home.testimonials");

  useEffect(() => {
    const load = async () => {
      try {
        const [servicesRes, projectsRes] = await Promise.all([
          api.get("/services"),
          api.get("/projects")
        ]);
        setServices(servicesRes.data.slice(0, 3));
        setProjects(projectsRes.data.slice(0, 3));
      } catch (err) {
        setServices([]);
        setProjects([]);
      }
    };
    load();
  }, []);

  return (
    <motion.div className="page" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
      <Helmet>
        <title>{t("home.metaTitle")}</title>
        <meta name="description" content={t("home.metaDescription")} />
      </Helmet>

      <section className="container section hero">
        <div>
          <span className="pill">{t("home.heroBadge")}</span>
          <h1>{t("home.heroTitle")}</h1>
          <p>
            {t("home.heroText")}
          </p>
          <div className="hero-actions">
            <Link className="button dark" to="/contact">{t("home.heroPrimaryAction")}</Link>
            <Link className="button outline" to="/portfolio">{t("home.heroSecondaryAction")}</Link>
          </div>
          <div className="stats">
            {stats.map((stat) => (
              <div key={stat.label} className="stat">
                <strong>{stat.value}</strong>
                <p>{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
        <div className="hero-media">
          <img
            alt={t("home.heroImageAlt")}
            src="https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&w=900&q=80"
          />
        </div>
      </section>

      <section className="container section">
        <div className="section">
          <p className="eyebrow">{t("home.servicesEyebrow")}</p>
          <h2>{t("home.servicesTitle")}</h2>
        </div>
        <div className="grid grid-3">
          {services.length === 0 &&
            fallbackServices.map((item) => (
              <div key={item.title} className="card service-card">
                <div className="service-icon">SB</div>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </div>
            ))}
          {services.map((item) => (
            <div key={item._id} className="card service-card">
              <div className="service-icon">SB</div>
              <h3>{item.title}</h3>
              <p>{item.description}</p>
              <Link className="button outline" to={`/services/${item.slug}`}>{t("common.details")}</Link>
            </div>
          ))}
        </div>
      </section>

      <section className="container section">
        <div className="section">
          <p className="eyebrow">{t("home.portfolioEyebrow")}</p>
          <h2>{t("home.portfolioTitle")}</h2>
        </div>
        <div className="grid grid-2">
          <div className="grid grid-2">
            {projects.map((project) => (
              <div key={project._id} className="portfolio-card">
                <img
                  alt={project.title}
                  src="https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=900&q=80"
                />
                <div className="portfolio-overlay">
                  <h4>{project.title}</h4>
                  <p>{project.category}</p>
                </div>
              </div>
            ))}
          </div>
          <div className="card soft">
            <h3>{t("home.clientTrustTitle")}</h3>
            {testimonials.map((item) => (
              <div key={item.author} className="testimonial">
                <p>{item.quote}</p>
                <strong>{item.author}</strong>
              </div>
            ))}
            <Link className="button" to="/portfolio">{t("home.exploreProjects")}</Link>
          </div>
        </div>
      </section>

      <section className="container section">
        <div className="cta-block">
          <p className="eyebrow">{t("home.ctaEyebrow")}</p>
          <h2>{t("home.ctaTitle")}</h2>
          <p>{t("home.ctaText")}</p>
          <div className="hero-actions">
            <Link className="button" to="/calculator">{t("home.ctaPrimaryAction")}</Link>
            <Link className="button outline" to="/contact">{t("home.ctaSecondaryAction")}</Link>
          </div>
        </div>
      </section>
    </motion.div>
  );
};

export default HomePage;
