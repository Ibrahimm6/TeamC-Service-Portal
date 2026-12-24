import { useLocation } from "react-router-dom";
import { useTranslation } from "react-i18next";
import "react-toastify/dist/ReactToastify.css";
import alertIcon from "../../../assets/icons/UI/alert.svg";
import checkCircleIcon from "../../../assets/icons/UI/check-circle.svg";
import infoIcon from "../../../assets/icons/UI/info.svg";
import xCircleIcon from "../../../assets/icons/UI/x-circle.svg";
import xIcon from "../../../assets/icons/UI/x.svg";
import PathConstants from "../../../routes/pathConstants";
import Icon from "../icon";
import { StyledToastContainer } from "./styles";

const AUTH_PATHS = new Set([
  PathConstants.LOGIN,
  PathConstants.REGISTER,
  PathConstants.VERIFY_EMAIL,
  PathConstants.FORGOT_PASSWORD,
  PathConstants.RESET_PASSWORD,
]);

const TOAST_ICONS = {
  success: checkCircleIcon,
  error: xCircleIcon,
  warning: alertIcon,
  info: infoIcon,
};

const ToastIcon = ({ type }) => {
  const src = TOAST_ICONS[type];
  if (!src) return null;
  return <Icon src={src} size="1.25rem" />;
};

const ToastCloseButton = ({ closeToast, label }) => (
  <button
    type="button"
    className="toast-close-btn"
    aria-label={label}
    onClick={closeToast}
  >
    <Icon src={xIcon} size="0.9rem" />
  </button>
);

const AppToast = () => {
  const { t, i18n } = useTranslation();
  const { pathname } = useLocation();
  const isArabic = i18n.language?.startsWith("ar");
  const hasHeader = !AUTH_PATHS.has(pathname);

  return (
    <StyledToastContainer
      $hasHeader={hasHeader}
      position={isArabic ? "top-left" : "top-right"}
      rtl={isArabic}
      autoClose={3500}
      limit={3}
      newestOnTop
      closeOnClick
      pauseOnHover
      pauseOnFocusLoss
      draggable
      icon={ToastIcon}
      closeButton={({ closeToast }) => (
        <ToastCloseButton
          closeToast={closeToast}
          label={t("common.closeNotification")}
        />
      )}
    />
  );
};

export default AppToast;
