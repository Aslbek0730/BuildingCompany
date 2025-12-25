import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Helmet } from "react-helmet-async";
import api from "../api/client.js";
import { useLanguage } from "../context/LanguageContext.jsx";

const ServiceDetailPage = () => {
  const { slug } = useParams();
  const [service, setService] = useState(null);
  const [loading, setLoading] = useState(true);
  const { t } = useLanguage();

  useEffect(() => {
    const load = async () => {
      try {
        const res = await api.get(`/services/${slug}`);
        setService(res.data);
      } finally {
        setLoading(false);
      }
    };
    load();
  }, [slug]);

  return (
    <motion.div className="page" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
      <Helmet>
        <title>{t("serviceDetail.metaTitle")}</title>
      </Helmet>
      <section className="container section">
        {loading && <div className="card">{t("common.loading")}</div>}
        {!loading && !service && <div className="card">{t("serviceDetail.notFound")}</div>}
        {service && (
          <div className="grid grid-2">
            <div className="card">
              <p className="eyebrow">{t("serviceDetail.eyebrow")}</p>
              <h1>{service.title}</h1>
              <p>{service.description}</p>
              <Link className="button dark" to="/contact">{t("common.getQuote")}</Link>
            </div>
            <div className="card soft">
              <h3>{t("serviceDetail.processTitle")}</h3>
              <ol>
                {t("serviceDetail.processSteps").map((step) => (
                  <li key={step}>{step}</li>
                ))}
              </ol>
              {service.features?.length > 0 && (
                <>
                  <h4>{t("serviceDetail.highlightsTitle")}</h4>
                  <ul>
                    {service.features.map((feature) => (
                      <li key={feature}>{feature}</li>
                    ))}
                  </ul>
                </>
              )}
            </div>
          </div>
        )}
      </section>
    </motion.div>
  );
};

export default ServiceDetailPage;
