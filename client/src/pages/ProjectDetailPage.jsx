import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { motion } from "framer-motion";
import { Helmet } from "react-helmet-async";
import api from "../api/client.js";
import { resolveImageUrl } from "../utils/resolveImage.js";
import { useLanguage } from "../context/LanguageContext.jsx";

const ProjectDetailPage = () => {
  const { slug } = useParams();
  const [project, setProject] = useState(null);
  const [loading, setLoading] = useState(true);
  const { t } = useLanguage();

  useEffect(() => {
    const load = async () => {
      try {
        const res = await api.get(`/projects/${slug}`);
        setProject(res.data);
      } finally {
        setLoading(false);
      }
    };
    load();
  }, [slug]);

  return (
    <motion.div className="page" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
      <Helmet>
        <title>{t("projectDetail.metaTitle")}</title>
      </Helmet>
      <section className="container section">
        {loading && <div className="card">{t("common.loading")}</div>}
        {!loading && !project && <div className="card">{t("projectDetail.notFound")}</div>}
        {project && (
          <div className="grid grid-2">
            <div className="card">
              <p className="eyebrow">{t("projectDetail.eyebrow")}</p>
              <h1>{project.title}</h1>
              <p>{project.summary}</p>
              <p>{project.location}</p>
              <p>{project.category}{project.year ? ` | ${project.year}` : ""}</p>
              <div style={{ display: "flex", gap: 12, marginTop: 16 }}>
                <a className="button dark" href="/contact">{t("common.startSimilarProject")}</a>
                <a className="button outline" href="/calculator">{t("common.estimateCost")}</a>
              </div>
            </div>
            <div className="card soft">
              <h3>{t("projectDetail.beforeAfterTitle")}</h3>
              <div className="grid grid-2">
                <div>
                  <h4>{t("projectDetail.before")}</h4>
                  {project.beforeImages?.map((img) => (
                    <img key={img} src={resolveImageUrl(img)} alt={t("projectDetail.before")} />
                  ))}
                </div>
                <div>
                  <h4>{t("projectDetail.after")}</h4>
                  {project.afterImages?.map((img) => (
                    <img key={img} src={resolveImageUrl(img)} alt={t("projectDetail.after")} />
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}
      </section>
    </motion.div>
  );
};

export default ProjectDetailPage;
