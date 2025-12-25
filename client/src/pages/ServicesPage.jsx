import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Helmet } from "react-helmet-async";
import api from "../api/client.js";
import { useLanguage } from "../context/LanguageContext.jsx";

const ServicesPage = () => {
  const [services, setServices] = useState([]);
  const [loading, setLoading] = useState(true);
  const { t } = useLanguage();

  useEffect(() => {
    const load = async () => {
      try {
        const res = await api.get("/services");
        setServices(res.data);
      } catch (err) {
        setServices([]);
      } finally {
        setLoading(false);
      }
    };
    load();
  }, []);

  return (
    <motion.div className="page" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
      <Helmet>
        <title>{t("services.metaTitle")}</title>
      </Helmet>
      <section className="container section">
        <p className="eyebrow">{t("services.eyebrow")}</p>
        <h1>{t("services.title")}</h1>
        <p>{t("services.subtitle")}</p>
        <div className="grid grid-3">
          {loading && <div className="card">{t("common.loadingServices")}</div>}
          {!loading && services.length === 0 && <div className="card">{t("common.noServices")}</div>}
          {services.map((service) => (
            <div key={service._id} className="card service-card">
              <div className="service-icon">SB</div>
              <h3>{service.title}</h3>
              <p>{service.description}</p>
              <p><strong>{t("services.priceFrom")}</strong></p>
              <Link className="button outline" to={`/services/${service.slug}`}>{t("common.viewDetails")}</Link>
            </div>
          ))}
        </div>
      </section>
    </motion.div>
  );
};

export default ServicesPage;
