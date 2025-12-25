import { Outlet, NavLink } from "react-router-dom";
import LanguageSwitcher from "../LanguageSwitcher.jsx";
import { useLanguage } from "../../context/LanguageContext.jsx";

const Layout = () => {
  const { t } = useLanguage();

  return (
    <>
      <header className="nav">
        <div className="container nav-inner">
          <div className="logo">
            <span className="logo-badge">SB</span>
            Stonebridge Build
          </div>
          <div className="nav-actions">
            <nav className="nav-links">
              <NavLink to="/">{t("common.home")}</NavLink>
              <NavLink to="/services">{t("common.services")}</NavLink>
              <NavLink to="/portfolio">{t("common.portfolio")}</NavLink>
              <NavLink to="/calculator">{t("common.calculator")}</NavLink>
              <NavLink to="/about">{t("common.about")}</NavLink>
              <NavLink to="/blog">{t("common.blog")}</NavLink>
              <NavLink to="/contact">{t("common.contact")}</NavLink>
            </nav>
            <LanguageSwitcher />
          </div>
        </div>
      </header>
      <main>
        <Outlet />
      </main>
      <footer className="footer">
        <div className="container">
          <div className="grid grid-3">
            <div>
              <strong>Stonebridge Build</strong>
              <p>{t("footer.tagline")}</p>
            </div>
            <div>
              <strong>{t("footer.contactTitle")}</strong>
              <p>+1 (555) 012-9200</p>
              <p>hello@stonebridge.com</p>
            </div>
            <div>
              <strong>{t("footer.officeTitle")}</strong>
              <p>1120 Harbor Avenue, Suite 400</p>
              <p>{t("footer.officeHours")}</p>
            </div>
          </div>
        </div>
      </footer>
    </>
  );
};

export default Layout;
