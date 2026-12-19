import { useTranslation } from "react-i18next";
import AppTemplate from "../../component/app-template";

const LoginPage = () => {
  const { t } = useTranslation();

  return (
    <AppTemplate pageTitle="nav.login">
      <section className="container page-section">
        <h1 className="section-heading">{t("nav.login")}</h1>
      </section>
    </AppTemplate>
  );
};

export default LoginPage;