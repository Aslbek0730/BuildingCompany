import { useEffect, useState } from "react";
import api from "../../api/client.js";
import { useLanguage } from "../../context/LanguageContext.jsx";

const AdminRequestsPage = () => {
  const [contacts, setContacts] = useState([]);
  const [calculatorRequests, setCalculatorRequests] = useState([]);
  const [pricing, setPricing] = useState(null);
  const { t } = useLanguage();
  const projectTypeLabels = {
    residential: t("calculator.options.residential"),
    commercial: t("calculator.options.commercial"),
    renovation: t("calculator.options.renovation")
  };

  const loadAll = async () => {
    const [contactsRes, calcRes, pricingRes] = await Promise.all([
      api.get("/contact"),
      api.get("/calculator/requests"),
      api.get("/calculator/pricing")
    ]);
    setContacts(contactsRes.data);
    setCalculatorRequests(calcRes.data);
    setPricing(pricingRes.data);
  };

  useEffect(() => {
    loadAll();
  }, []);

  const updateContactStatus = async (id, status) => {
    await api.put(`/contact/${id}`, { status });
    loadAll();
  };

  const updateCalculatorStatus = async (id, status) => {
    await api.put(`/calculator/requests/${id}`, { status });
    loadAll();
  };

  const handlePricingChange = (path, value) => {
    setPricing((prev) => {
      const next = { ...prev };
      if (!path.includes(".")) {
        next[path] = Number(value);
        return next;
      }
      const [group, key] = path.split(".");
      next[group] = { ...next[group], [key]: Number(value) };
      return next;
    });
  };

  const savePricing = async () => {
    await api.put("/calculator/pricing", pricing);
    loadAll();
  };

  return (
    <div className="grid grid-2">
      <div className="card">
        <h3>{t("admin.requests.contactTitle")}</h3>
        {contacts.map((item) => (
          <div key={item._id} style={{ marginBottom: 16 }}>
            <strong>{item.name}</strong>
            <p>{item.message}</p>
            <select value={item.status} onChange={(e) => updateContactStatus(item._id, e.target.value)}>
              <option value="new">{t("common.status.new")}</option>
              <option value="in-progress">{t("common.status.inProgress")}</option>
              <option value="done">{t("common.status.done")}</option>
            </select>
          </div>
        ))}
      </div>
      <div className="card">
        <h3>{t("admin.requests.calculatorTitle")}</h3>
        {calculatorRequests.map((item) => (
          <div key={item._id} style={{ marginBottom: 16 }}>
            <strong>{item.customer?.name}</strong>
            <p>{projectTypeLabels[item.projectType] || item.projectType} | {item.size} {t("common.sqm")}</p>
            <select value={item.status} onChange={(e) => updateCalculatorStatus(item._id, e.target.value)}>
              <option value="new">{t("common.status.new")}</option>
              <option value="in-progress">{t("common.status.inProgress")}</option>
              <option value="done">{t("common.status.done")}</option>
            </select>
          </div>
        ))}
      </div>
      {pricing && (
        <div className="card" style={{ gridColumn: "1 / -1" }}>
          <h3>{t("admin.requests.pricingTitle")}</h3>
          <div className="grid grid-3">
            <label>
              {t("admin.form.baseResidential")}
              <input className="input" value={pricing.baseRates.residential} onChange={(e) => handlePricingChange("baseRates.residential", e.target.value)} />
            </label>
            <label>
              {t("admin.form.baseCommercial")}
              <input className="input" value={pricing.baseRates.commercial} onChange={(e) => handlePricingChange("baseRates.commercial", e.target.value)} />
            </label>
            <label>
              {t("admin.form.baseRenovation")}
              <input className="input" value={pricing.baseRates.renovation} onChange={(e) => handlePricingChange("baseRates.renovation", e.target.value)} />
            </label>
            <label>
              {t("admin.form.materialsStandard")}
              <input className="input" value={pricing.materialMultipliers.standard} onChange={(e) => handlePricingChange("materialMultipliers.standard", e.target.value)} />
            </label>
            <label>
              {t("admin.form.materialsPremium")}
              <input className="input" value={pricing.materialMultipliers.premium} onChange={(e) => handlePricingChange("materialMultipliers.premium", e.target.value)} />
            </label>
            <label>
              {t("admin.form.materialsLuxury")}
              <input className="input" value={pricing.materialMultipliers.luxury} onChange={(e) => handlePricingChange("materialMultipliers.luxury", e.target.value)} />
            </label>
            <label>
              {t("admin.form.timelineFlexible")}
              <input className="input" value={pricing.timelineMultipliers.flexible} onChange={(e) => handlePricingChange("timelineMultipliers.flexible", e.target.value)} />
            </label>
            <label>
              {t("admin.form.timelineNormal")}
              <input className="input" value={pricing.timelineMultipliers.normal} onChange={(e) => handlePricingChange("timelineMultipliers.normal", e.target.value)} />
            </label>
            <label>
              {t("admin.form.timelineUrgent")}
              <input className="input" value={pricing.timelineMultipliers.urgent} onChange={(e) => handlePricingChange("timelineMultipliers.urgent", e.target.value)} />
            </label>
            <label>
              {t("admin.form.contingency")}
              <input className="input" value={pricing.contingencyPercent} onChange={(e) => handlePricingChange("contingencyPercent", e.target.value)} />
            </label>
          </div>
          <button className="button" type="button" onClick={savePricing}>{t("common.save")}</button>
        </div>
      )}
    </div>
  );
};

export default AdminRequestsPage;
