import { Suspense } from "react";
import { Outlet } from "react-router-dom";
import { useTranslation } from "react-i18next";
import ScrollToTop from "../../helpers/scroll-to-top";

const Layout = () => {
  const { t } = useTranslation();

  return (
    <Suspense
      fallback={
        <div className="container page-section">{t("common.loading")}</div>
      }
    >
      <ScrollToTop />
      <Outlet />
    </Suspense>
  );
};

export default Layout;