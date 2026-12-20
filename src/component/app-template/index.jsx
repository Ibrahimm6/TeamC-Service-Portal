import { Helmet } from "react-helmet-async";
import { useLocation } from "react-router-dom";
import { useTranslation } from "react-i18next";
import PathConstants from "../../routes/pathConstants";
import Footer from "../footer";
import Header from "../header";
import { MainContent, PageWrapper } from "./styles";

const AppTemplate = ({
  pageTitle,
  pageDescription,
  path,
  navbar = true,
  footer = true,
  children,
}) => {
  const { pathname } = useLocation();
  const { t } = useTranslation();

  const siteName = t("common.siteName");
  const title = pageTitle ? `${t(pageTitle)} | ${siteName}` : siteName;
  const description = pageDescription
    ? t(pageDescription)
    : t("common.defaultDescription");
  const rawCanonical = path || pathname || PathConstants.HOME;
  const canonicalUrl = rawCanonical.startsWith("http")
    ? rawCanonical
    : `${window.location.origin}${
        rawCanonical.startsWith("/") ? rawCanonical : `/${rawCanonical}`
      }`;

  const helmet = (
    <Helmet>
      <title>{title}</title>
      <meta name="title" content={title} />
      <meta name="description" content={description} />
      <link rel="canonical" href={canonicalUrl} />
    </Helmet>
  );

  if (!navbar && !footer) {
    return (
      <>
        {helmet}
        {children}
      </>
    );
  }

  return (
    <PageWrapper>
      {helmet}
      {navbar && <Header />}
      <MainContent>{children}</MainContent>
      {footer && <Footer />}
    </PageWrapper>
  );
};

export default AppTemplate;
