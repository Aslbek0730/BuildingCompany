import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext.jsx";
import { useLanguage } from "../../context/LanguageContext.jsx";

const AdminLoginPage = () => {
  const [form, setForm] = useState({ email: "", password: "" });
  const [status, setStatus] = useState("idle");
  const navigate = useNavigate();
  const { login } = useAuth();
  const { t } = useLanguage();

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus("loading");
    try {
      await login(form);
      setStatus("logged");
      navigate("/admin/dashboard");
    } catch (err) {
      setStatus("error");
    }
  };

  return (
    <div className="card" style={{ maxWidth: 420 }}>
      <h3>{t("admin.loginTitle")}</h3>
      <form className="form" onSubmit={handleSubmit}>
        <input className="input" name="email" placeholder={t("admin.admins.email")} value={form.email} onChange={handleChange} />
        <input className="input" type="password" name="password" placeholder={t("admin.admins.password")} value={form.password} onChange={handleChange} />
        <button className="button" type="submit">{t("common.signIn")}</button>
      </form>
      {status === "error" && <p>{t("admin.loginError")}</p>}
    </div>
  );
};

export default AdminLoginPage;
