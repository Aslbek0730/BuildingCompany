import { useEffect, useState } from "react";
import api from "../../api/client.js";
import { useLanguage } from "../../context/LanguageContext.jsx";

const emptyForm = {
  title: "",
  slug: "",
  description: "",
  features: "",
  heroImage: ""
};

const AdminServicesPage = () => {
  const [services, setServices] = useState([]);
  const [form, setForm] = useState(emptyForm);
  const [editingId, setEditingId] = useState(null);
  const { t } = useLanguage();

  const loadServices = async () => {
    const res = await api.get("/services");
    setServices(res.data);
  };

  useEffect(() => {
    loadServices();
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const payload = {
      title: form.title,
      slug: form.slug,
      description: form.description,
      features: form.features ? form.features.split(",").map((f) => f.trim()).filter(Boolean) : [],
      heroImage: form.heroImage || undefined
    };

    if (editingId) {
      await api.put(`/services/${editingId}`, payload);
    } else {
      await api.post("/services", payload);
    }
    setForm(emptyForm);
    setEditingId(null);
    loadServices();
  };

  const handleEdit = (service) => {
    setEditingId(service._id);
    setForm({
      title: service.title,
      slug: service.slug,
      description: service.description,
      features: (service.features || []).join(", "),
      heroImage: service.heroImage || ""
    });
  };

  const handleDelete = async (id) => {
    await api.delete(`/services/${id}`);
    loadServices();
  };

  return (
    <div className="grid grid-2">
      <div className="card">
        <h3>{editingId ? t("admin.serviceFormTitleEdit") : t("admin.serviceFormTitleNew")}</h3>
        <form className="form" onSubmit={handleSubmit}>
          <input className="input" name="title" placeholder={t("admin.form.title")} value={form.title} onChange={handleChange} />
          <input className="input" name="slug" placeholder={t("admin.form.slug")} value={form.slug} onChange={handleChange} />
          <textarea name="description" rows="4" placeholder={t("admin.form.description")} value={form.description} onChange={handleChange} />
          <input className="input" name="features" placeholder={t("admin.form.features")} value={form.features} onChange={handleChange} />
          <input className="input" name="heroImage" placeholder={t("admin.form.heroImage")} value={form.heroImage} onChange={handleChange} />
          <button className="button" type="submit">{editingId ? t("common.update") : t("common.create")}</button>
        </form>
      </div>
      <div className="card">
        <h3>{t("admin.servicesTitle")}</h3>
        {services.map((service) => (
          <div key={service._id} style={{ marginBottom: 16 }}>
            <strong>{service.title}</strong>
            <div style={{ display: "flex", gap: 8, marginTop: 8 }}>
              <button className="button outline" type="button" onClick={() => handleEdit(service)}>{t("common.edit")}</button>
              <button className="button outline" type="button" onClick={() => handleDelete(service._id)}>{t("common.delete")}</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default AdminServicesPage;
