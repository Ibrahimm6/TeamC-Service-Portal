import { Suspense } from "react";
import { Link, Outlet } from "react-router-dom";
import { useTranslation } from "react-i18next";
import logoLight from "../../../assets/brand/logo-light.svg";
import motifFan from "../../../assets/brand/motif-fan.svg";
import PathConstants from "../../../routes/pathConstants";
import MainLoader from "../../main-loader";
import { AuthLayoutWrapper } from "./styles";

const AuthLayout = () => {
  const { t } = useTranslation();
  const currentYear = new Date().getFullYear();

  return (
    <AuthLayoutWrapper>
      <div className="backdrop" aria-hidden="true">
        <img src={motifFan} alt="" className="motif" />
      </div>

      <Link to={PathConstants.HOME} className="brand-link">
        <img src={logoLight} alt={t("nav.brandAlt")} className="logo" />
      </Link>

      <main className="content">
        <Suspense fallback={<MainLoader variant="dark" />}>
          <Outlet />
        </Suspense>
      </main>

      <p className="copyright">{t("auth.copyright", { year: currentYear })}</p>
    </AuthLayoutWrapper>
  );
};

export default AuthLayout;
