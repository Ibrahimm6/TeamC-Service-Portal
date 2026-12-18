import { useTranslation } from "react-i18next";

const LoginPage = () => {
  const { t } = useTranslation();

  return (
    <section className="container page-section">
      <h1>{t("nav.login")}</h1>
    </section>
  );
};

export default LoginPage;