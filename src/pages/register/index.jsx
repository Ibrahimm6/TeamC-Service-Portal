import { useTranslation } from "react-i18next";
import AppTemplate from "../../component/app-template";

const RegisterPage = () => {
  const { t } = useTranslation();

  return (
    <AppTemplate pageTitle="nav.register">
      <section className="container page-section">
        <h1 className="section-heading">{t("nav.register")}</h1>
      </section>
    </AppTemplate>
  );
};

export default RegisterPage;