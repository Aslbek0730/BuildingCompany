import { useEffect, useState } from "react";
import api from "../../api/client.js";
import { useLanguage } from "../../context/LanguageContext.jsx";

const emptyForm = {
  title: "",
  slug: "",
  category: "",
  location: "",
  year: "",
  summary: "",
  beforeImages: [],
  afterImages: [],
  servicesUsed: []
};

const AdminProjectsPage = () => {
  const [projects, setProjects] = useState([]);
  const [services, setServices] = useState([]);
  const [form, setForm] = useState(emptyForm);
  const [editingId, setEditingId] = useState(null);
  const { t } = useLanguage();

  const loadData = async () => {
    const [projectsRes, servicesRes] = await Promise.all([
      api.get("/projects"),
      api.get("/services")
    ]);
    setProjects(projectsRes.data);
    setServices(servicesRes.data);
  };

  useEffect(() => {
    loadData();
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleMultiSelect = (e) => {
    const values = Array.from(e.target.selectedOptions).map((opt) => opt.value);
    setForm((prev) => ({ ...prev, servicesUsed: values }));
  };

  const handleUpload = async (e, type) => {
    const files = Array.from(e.target.files || []);
    if (files.length === 0) return;
    const formData = new FormData();
    files.forEach((file) => formData.append("images", file));
    const res = await api.post("/uploads", formData, {
      headers: { "Content-Type": "multipart/form-data" }
    });
    setForm((prev) => ({
      ...prev,
      [type]: [...prev[type], ...res.data.files]
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const payload = {
      title: form.title,
      slug: form.slug,
      category: form.category,
      location: form.location,
      year: form.year ? Number(form.year) : undefined,
      summary: form.summary,
      beforeImages: form.beforeImages,
      afterImages: form.afterImages,
      servicesUsed: form.servicesUsed
    };

    if (editingId) {
      await api.put(`/projects/${editingId}`, payload);
    } else {
      await api.post("/projects", payload);
    }

    setForm(emptyForm);
    setEditingId(null);
    loadData();
  };

  const handleEdit = (project) => {
    setEditingId(project._id);
    setForm({
      title: project.title,
      slug: project.slug,
      category: project.category,
      location: project.location || "",
      year: project.year || "",
      summary: project.summary || "",
      beforeImages: project.beforeImages || [],
      afterImages: project.afterImages || [],
      servicesUsed: (project.servicesUsed || []).map((s) => (typeof s === "string" ? s : s._id))
    });
  };

  const handleDelete = async (id) => {
    await api.delete(`/projects/${id}`);
    loadData();
  };

  return (
    <div className="grid grid-2">
      <div className="card">
        <h3>{editingId ? t("admin.projectFormTitleEdit") : t("admin.projectFormTitleNew")}</h3>
        <form className="form" onSubmit={handleSubmit}>
          <input className="input" name="title" placeholder={t("admin.form.title")} value={form.title} onChange={handleChange} />
          <input className="input" name="slug" placeholder={t("admin.form.slug")} value={form.slug} onChange={handleChange} />
          <input className="input" name="category" placeholder={t("admin.form.category")} value={form.category} onChange={handleChange} />
          <input className="input" name="location" placeholder={t("admin.form.location")} value={form.location} onChange={handleChange} />
          <input className="input" name="year" placeholder={t("admin.form.year")} value={form.year} onChange={handleChange} />
          <textarea name="summary" rows="3" placeholder={t("admin.form.summary")} value={form.summary} onChange={handleChange} />
          <label>
            {t("admin.form.servicesUsed")}
            <select multiple value={form.servicesUsed} onChange={handleMultiSelect}>
              {services.map((service) => (
                <option key={service._id} value={service._id}>{service.title}</option>
              ))}
            </select>
          </label>
          <label>
            {t("admin.form.uploadBefore")}
            <input type="file" multiple onChange={(e) => handleUpload(e, "beforeImages")} />
          </label>
          <label>
            {t("admin.form.uploadAfter")}
            <input type="file" multiple onChange={(e) => handleUpload(e, "afterImages")} />
          </label>
          <button className="button" type="submit">{editingId ? t("common.update") : t("common.create")}</button>
        </form>
      </div>
      <div className="card">
        <h3>{t("admin.stats.projects")}</h3>
        {projects.map((project) => (
          <div key={project._id} style={{ marginBottom: 16 }}>
            <strong>{project.title}</strong>
            <div style={{ display: "flex", gap: 8, marginTop: 8 }}>
              <button className="button outline" type="button" onClick={() => handleEdit(project)}>{t("common.edit")}</button>
              <button className="button outline" type="button" onClick={() => handleDelete(project._id)}>{t("common.delete")}</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default AdminProjectsPage;
