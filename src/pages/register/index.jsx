import { useTranslation } from "react-i18next";

const RegisterPage = () => {
  const { t } = useTranslation();

  return (
    <section className="container page-section">
      <h1>{t("nav.register")}</h1>
    </section>
  );
};

export default RegisterPage;