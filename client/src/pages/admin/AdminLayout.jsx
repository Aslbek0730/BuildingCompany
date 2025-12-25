import { Outlet, NavLink } from "react-router-dom";
import { useAuth } from "../../context/AuthContext.jsx";
import { useLanguage } from "../../context/LanguageContext.jsx";
import LanguageSwitcher from "../../components/LanguageSwitcher.jsx";

const AdminLayout = () => {
  const { user, logout } = useAuth();
  const { t } = useLanguage();

  return (
    <div className="page">
      <div className="container">
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <h1>{t("admin.panelTitle")}</h1>
          <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
            <LanguageSwitcher />
            {user && (
              <button className="button outline" onClick={logout} type="button">
                {t("common.logout")}
              </button>
            )}
          </div>
        </div>
        <nav className="nav-links" style={{ marginBottom: 24 }}>
          <NavLink to="/admin">{t("admin.nav.login")}</NavLink>
          <NavLink to="/admin/dashboard">{t("admin.nav.dashboard")}</NavLink>
          <NavLink to="/admin/services">{t("admin.nav.services")}</NavLink>
          <NavLink to="/admin/projects">{t("admin.nav.projects")}</NavLink>
          <NavLink to="/admin/blog">{t("admin.nav.blog")}</NavLink>
          <NavLink to="/admin/requests">{t("admin.nav.requests")}</NavLink>
          <NavLink to="/admin/admins">{t("admin.nav.admins")}</NavLink>
        </nav>
        <Outlet />
      </div>
    </div>
  );
};

export default AdminLayout;
