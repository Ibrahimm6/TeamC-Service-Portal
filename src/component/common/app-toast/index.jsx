import { useLocation } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { Toaster } from "sonner";
import alertIcon from "../../../assets/icons/UI/alert.svg";
import checkCircleIcon from "../../../assets/icons/UI/check-circle.svg";
import infoIcon from "../../../assets/icons/UI/info.svg";
import xCircleIcon from "../../../assets/icons/UI/x-circle.svg";
import xIcon from "../../../assets/icons/UI/x.svg";
import PathConstants from "../../../routes/pathConstants";
import Icon from "../icon";
import { AppToastStyles } from "./styles";

const AUTH_PATHS = new Set([
  PathConstants.LOGIN,
  PathConstants.REGISTER,
  PathConstants.VERIFY_EMAIL,
  PathConstants.FORGOT_PASSWORD,
  PathConstants.RESET_PASSWORD,
]);

const TOAST_ICONS = {
  success: <Icon src={checkCircleIcon} size="1.25rem" />,
  error: <Icon src={xCircleIcon} size="1.25rem" />,
  warning: <Icon src={alertIcon} size="1.25rem" />,
  info: <Icon src={infoIcon} size="1.25rem" />,
  close: <Icon src={xIcon} size="0.9rem" />,
};

const AppToast = () => {
  const { i18n } = useTranslation();
  const { pathname } = useLocation();
  const isArabic = i18n.language?.startsWith("ar");
  const hasHeader = !AUTH_PATHS.has(pathname);

  return (
    <>
      <AppToastStyles $hasHeader={hasHeader} />
      <Toaster
        className="app-toaster"
        position={isArabic ? "top-left" : "top-right"}
        dir={isArabic ? "rtl" : "ltr"}
        duration={3500}
        visibleToasts={3}
        offset="1.5rem"
        mobileOffset="1rem"
        gap={10}
        closeButton
        icons={TOAST_ICONS}
      />
    </>
  );
};

export default AppToast;
