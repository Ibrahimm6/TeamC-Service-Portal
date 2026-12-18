import { Helmet } from "react-helmet-async";
import { useLocation } from "react-router-dom";
import { useTranslation } from "react-i18next";
import Header from "../header";
import { MainContent, PageWrapper } from "./styles";

const AppTemplate = ({
  pageTitle,
  pageDescription,
  path,
  navbar = true,
  children,
}) => {
  const { pathname } = useLocation();
  const { t } = useTranslation();

  const siteName = t("common.siteName");
  const title = pageTitle ? `${t(pageTitle)} | ${siteName}` : siteName;
  const description = pageDescription
    ? t(pageDescription)
    : t("common.defaultDescription");
  const rawCanonical = path || pathname || "/";
  const canonicalUrl = rawCanonical.startsWith("http")
    ? rawCanonical
    : `${window.location.origin}${rawCanonical}`;

  return (
    <PageWrapper>
      <Helmet>
        <title>{title}</title>
        <meta name="title" content={title} />
        <meta name="description" content={description} />
        <link rel="canonical" href={canonicalUrl} />
      </Helmet>

      {navbar && <Header />}
      <MainContent>{children}</MainContent>
    </PageWrapper>
  );
};

export default AppTemplate;