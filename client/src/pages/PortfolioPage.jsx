import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Helmet } from "react-helmet-async";
import api from "../api/client.js";
import { useLanguage } from "../context/LanguageContext.jsx";

const PortfolioPage = () => {
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filters, setFilters] = useState({ category: "", year: "" });
  const { t } = useLanguage();

  const loadProjects = async (filterParams = {}) => {
    setLoading(true);
    try {
      const res = await api.get("/projects", { params: filterParams });
      setProjects(res.data);
    } catch (err) {
      setProjects([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadProjects();
  }, []);

  const handleFilterChange = (e) => {
    const { name, value } = e.target;
    const next = { ...filters, [name]: value };
    setFilters(next);
    const params = {};
    if (next.category) params.category = next.category;
    if (next.year) params.year = next.year;
    loadProjects(params);
  };

  return (
    <motion.div className="page" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
      <Helmet>
        <title>{t("portfolio.metaTitle")}</title>
      </Helmet>
      <section className="container section">
        <p className="eyebrow">{t("portfolio.eyebrow")}</p>
        <h1>{t("portfolio.title")}</h1>
        <div className="card" style={{ marginBottom: 24 }}>
          <div className="grid grid-2">
            <label>
              {t("portfolio.filterCategory")}
              <input className="input" name="category" value={filters.category} onChange={handleFilterChange} />
            </label>
            <label>
              {t("portfolio.filterYear")}
              <input className="input" name="year" value={filters.year} onChange={handleFilterChange} />
            </label>
          </div>
        </div>
        <div className="grid grid-3">
          {loading && <div className="card">{t("common.loadingProjects")}</div>}
          {!loading && projects.length === 0 && <div className="card">{t("common.noProjects")}</div>}
          {projects.map((project) => (
            <div key={project._id} className="portfolio-card">
              <img
                alt={project.title}
                src="https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=900&q=80"
              />
              <div className="portfolio-overlay">
                <h4>{project.title}</h4>
                <p>{project.category}{project.year ? ` | ${project.year}` : ""}</p>
                <Link className="button outline" to={`/portfolio/${project.slug}`}>{t("common.viewProject")}</Link>
              </div>
            </div>
          ))}
        </div>
      </section>
    </motion.div>
  );
};

export default PortfolioPage;
