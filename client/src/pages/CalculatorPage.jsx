import { useState } from "react";
import { motion } from "framer-motion";
import { Helmet } from "react-helmet-async";
import api from "../api/client.js";
import { useLanguage } from "../context/LanguageContext.jsx";

const CalculatorPage = () => {
  const [form, setForm] = useState({
    projectType: "residential",
    size: 120,
    materials: "standard",
    timeline: "normal",
    customerName: "",
    customerEmail: "",
    customerPhone: ""
  });
  const [result, setResult] = useState(null);
  const [error, setError] = useState("");
  const { t } = useLanguage();

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    const payload = {
      projectType: form.projectType,
      size: Number(form.size),
      materials: form.materials,
      timeline: form.timeline,
      customer: {
        name: form.customerName,
        email: form.customerEmail,
        phone: form.customerPhone
      }
    };
    try {
      const response = await api.post("/calculator/estimate", payload);
      setResult(response.data);
    } catch (err) {
      setError(t("calculator.error"));
    }
  };

  return (
    <motion.div className="page" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
      <Helmet>
        <title>{t("calculator.metaTitle")}</title>
      </Helmet>
      <section className="container section">
        <p className="eyebrow">{t("calculator.eyebrow")}</p>
        <h1>{t("calculator.title")}</h1>
        <div className="grid grid-2">
          <form className="card form" onSubmit={handleSubmit}>
            <label>
              {t("calculator.projectType")}
              <select name="projectType" value={form.projectType} onChange={handleChange}>
                <option value="residential">{t("calculator.options.residential")}</option>
                <option value="commercial">{t("calculator.options.commercial")}</option>
                <option value="renovation">{t("calculator.options.renovation")}</option>
              </select>
            </label>
            <label>
              {t("calculator.size")}
              <input className="input" name="size" type="number" value={form.size} onChange={handleChange} />
            </label>
            <label>
              {t("calculator.materials")}
              <select name="materials" value={form.materials} onChange={handleChange}>
                <option value="standard">{t("calculator.options.standard")}</option>
                <option value="premium">{t("calculator.options.premium")}</option>
                <option value="luxury">{t("calculator.options.luxury")}</option>
              </select>
            </label>
            <label>
              {t("calculator.timeline")}
              <select name="timeline" value={form.timeline} onChange={handleChange}>
                <option value="flexible">{t("calculator.options.flexible")}</option>
                <option value="normal">{t("calculator.options.normal")}</option>
                <option value="urgent">{t("calculator.options.urgent")}</option>
              </select>
            </label>
            <label>
              {t("calculator.name")}
              <input className="input" name="customerName" value={form.customerName} onChange={handleChange} />
            </label>
            <label>
              {t("calculator.email")}
              <input className="input" name="customerEmail" value={form.customerEmail} onChange={handleChange} />
            </label>
            <label>
              {t("calculator.phone")}
              <input className="input" name="customerPhone" value={form.customerPhone} onChange={handleChange} />
            </label>
            <button className="button" type="submit">{t("calculator.submit")}</button>
            {error && <p>{error}</p>}
          </form>
          <div className="card">
            <h3>{t("calculator.liveEstimate")}</h3>
            {result ? (
              <div>
                <p><strong>{t("calculator.total")}:</strong> ${result.estimateTotal}</p>
                <p><strong>{t("calculator.base")}:</strong> ${result.breakdown.base}</p>
                <p><strong>{t("calculator.contingency")}:</strong> ${result.breakdown.contingency}</p>
              </div>
            ) : (
              <p>{t("calculator.empty")}</p>
            )}
          </div>
        </div>
      </section>
    </motion.div>
  );
};

export default CalculatorPage;
