import { useState } from "react";
import { motion } from "framer-motion";
import { Helmet } from "react-helmet-async";
import api from "../api/client.js";
import { useLanguage } from "../context/LanguageContext.jsx";

const ContactPage = () => {
  const [form, setForm] = useState({ name: "", email: "", phone: "", message: "" });
  const [status, setStatus] = useState("idle");
  const [error, setError] = useState("");
  const { t } = useLanguage();

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setStatus("loading");
    try {
      await api.post("/contact", form);
      setStatus("sent");
      setForm({ name: "", email: "", phone: "", message: "" });
    } catch (err) {
      setStatus("idle");
      setError(t("contact.error"));
    }
  };

  return (
    <motion.div className="page" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
      <Helmet>
        <title>{t("contact.metaTitle")}</title>
      </Helmet>
      <section className="container section">
        <p className="eyebrow">{t("contact.eyebrow")}</p>
        <h1>{t("contact.title")}</h1>
        <div className="grid grid-2">
          <form className="card form" onSubmit={handleSubmit}>
            <input className="input" name="name" placeholder={t("contact.namePlaceholder")} value={form.name} onChange={handleChange} />
            <input className="input" name="email" placeholder={t("contact.emailPlaceholder")} value={form.email} onChange={handleChange} />
            <input className="input" name="phone" placeholder={t("contact.phonePlaceholder")} value={form.phone} onChange={handleChange} />
            <textarea name="message" rows="4" placeholder={t("contact.messagePlaceholder")} value={form.message} onChange={handleChange} />
            <button className="button" type="submit">{t("common.sendRequest")}</button>
            {status === "sent" && <p>{t("contact.success")}</p>}
            {error && <p>{error}</p>}
          </form>
          <div className="card">
            <h3>{t("contact.visitTitle")}</h3>
            <p>1120 Harbor Avenue, Suite 400</p>
            <p>{t("footer.officeHours")}</p>
            <div style={{ height: 240, background: "#d9d9d9", borderRadius: 12, filter: "grayscale(1)" }}>
              <p style={{ padding: 16 }}>{t("contact.mapPlaceholder")}</p>
            </div>
          </div>
        </div>
      </section>
    </motion.div>
  );
};

export default ContactPage;
