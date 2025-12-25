import { motion } from "framer-motion";
import { Helmet } from "react-helmet-async";
import { useLanguage } from "../context/LanguageContext.jsx";

const AboutPage = () => {
  const { t } = useLanguage();

  return (
    <motion.div className="page" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
      <Helmet>
        <title>{t("about.metaTitle")}</title>
      </Helmet>
      <section className="container section">
        <p className="eyebrow">{t("about.eyebrow")}</p>
        <h1>{t("about.title")}</h1>
        <div className="grid grid-2">
          <div className="card">
            <h3>{t("about.storyTitle")}</h3>
            <p>{t("about.storyText1")}</p>
            <p>{t("about.storyText2")}</p>
          </div>
          <div className="card">
            <h3>{t("about.leadershipTitle")}</h3>
            <p>{t("about.leadershipText1")}</p>
            <p>{t("about.leadershipText2")}</p>
          </div>
        </div>
      </section>
    </motion.div>
  );
};

export default AboutPage;
