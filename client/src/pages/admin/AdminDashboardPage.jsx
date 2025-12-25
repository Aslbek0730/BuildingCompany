import { useEffect, useState } from "react";
import api from "../../api/client.js";
import { useLanguage } from "../../context/LanguageContext.jsx";

const AdminDashboardPage = () => {
  const [stats, setStats] = useState({ services: 0, projects: 0, posts: 0, contacts: 0, calculator: 0 });
  const { t } = useLanguage();

  useEffect(() => {
    const load = async () => {
      const [services, projects, blog, contacts, calculator] = await Promise.all([
        api.get("/services"),
        api.get("/projects"),
        api.get("/blog"),
        api.get("/contact"),
        api.get("/calculator/requests")
      ]);
      setStats({
        services: services.data.length,
        projects: projects.data.length,
        posts: blog.data.length,
        contacts: contacts.data.length,
        calculator: calculator.data.length
      });
    };
    load();
  }, []);

  return (
    <div className="card">
      <h3>{t("admin.overview")}</h3>
      <p>{t("admin.stats.services")}: {stats.services}</p>
      <p>{t("admin.stats.projects")}: {stats.projects}</p>
      <p>{t("admin.stats.posts")}: {stats.posts}</p>
      <p>{t("admin.stats.contacts")}: {stats.contacts}</p>
      <p>{t("admin.stats.calculator")}: {stats.calculator}</p>
    </div>
  );
};

export default AdminDashboardPage;
