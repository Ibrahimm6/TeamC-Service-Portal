import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import PathConstants from "../../../routes/pathConstants";
import { AuthTabsWrapper } from "./styles";

const AuthTabs = ({ active }) => {
  const { t } = useTranslation();

  return (
    <AuthTabsWrapper aria-label={t("auth.tabs.ariaLabel")}>
      <Link
        to={PathConstants.REGISTER}
        aria-current={active === "register" ? "page" : undefined}
        className={`tab ${active === "register" ? "active" : ""}`}
      >
        {t("auth.tabs.register")}
      </Link>

      <Link
        to={PathConstants.LOGIN}
        aria-current={active === "login" ? "page" : undefined}
        className={`tab ${active === "login" ? "active" : ""}`}
      >
        {t("auth.tabs.login")}
      </Link>
    </AuthTabsWrapper>
  );
};

export default AuthTabs;