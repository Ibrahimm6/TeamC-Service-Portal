import { useTranslation } from "react-i18next";
import AppTemplate from "../../component/app-template";

const HomePage = () => {
  const { t } = useTranslation();

  return (
    <AppTemplate
      pageTitle="home.pageTitle"
      pageDescription="home.pageDescription"
    >
      <section className="container page-section">
        <h1 className="section-heading">{t("home.title")}</h1>
      </section>
    </AppTemplate>
  );
};

export default HomePage;