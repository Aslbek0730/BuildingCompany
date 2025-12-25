import { useEffect, useState } from "react";
import api from "../../api/client.js";
import { useLanguage } from "../../context/LanguageContext.jsx";

const AdminAdminsPage = () => {
  const { t } = useLanguage();
  const [form, setForm] = useState({ email: "", password: "", role: "admin" });
  const [status, setStatus] = useState("idle");
  const [error, setError] = useState("");
  const [admins, setAdmins] = useState([]);
  const [loading, setLoading] = useState(true);

  const loadAdmins = async () => {
    setLoading(true);
    try {
      const res = await api.get("/auth/admins");
      setAdmins(res.data);
    } catch (err) {
      setAdmins([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadAdmins();
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus("loading");
    setError("");
    try {
      await api.post("/auth/admins", form);
      setStatus("success");
      setForm({ email: "", password: "", role: "admin" });
      loadAdmins();
    } catch (err) {
      setStatus("error");
      const message = err?.response?.data?.message || t("admin.admins.error");
      setError(message);
    }
  };

  return (
    <div className="grid grid-2">
      <div className="card">
        <h3>{t("admin.admins.addTitle")}</h3>
        <form className="form" onSubmit={handleSubmit}>
          <input className="input" name="email" placeholder={t("admin.admins.email")} value={form.email} onChange={handleChange} />
          <input className="input" type="password" name="password" placeholder={t("admin.admins.password")} value={form.password} onChange={handleChange} />
          <label>
            {t("admin.admins.role")}
            <select name="role" value={form.role} onChange={handleChange}>
              <option value="admin">{t("admin.admins.roleAdmin")}</option>
              <option value="editor">{t("admin.admins.roleEditor")}</option>
            </select>
          </label>
          <button className="button" type="submit">{t("admin.admins.create")}</button>
        </form>
        {status === "success" && <p>{t("admin.admins.success")}</p>}
        {error && <p>{error}</p>}
      </div>
      <div className="card">
        <h3>{t("admin.admins.listTitle")}</h3>
        {loading && <p>{t("admin.admins.loading")}</p>}
        {!loading && admins.length === 0 && <p>{t("admin.admins.empty")}</p>}
        {!loading && admins.map((admin) => (
          <div key={admin._id} style={{ marginBottom: 12 }}>
            <strong>{admin.email}</strong>
            <p>{t("admin.admins.role")}: {admin.role}</p>
            {admin.createdAt && <p>{t("admin.admins.created")}: {new Date(admin.createdAt).toLocaleDateString()}</p>}
          </div>
        ))}
      </div>
    </div>
  );
};

export default AdminAdminsPage;
