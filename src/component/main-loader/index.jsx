import { useTranslation } from "react-i18next";
import logo from "../../assets/brand/logo-mark.svg";
import { LoaderWrapper, LogoMark } from "./styles";

const MainLoader = ({ variant = "light", fullScreen = false, text }) => {
  const { t } = useTranslation();
  const label = text || t("common.loading");

  return (
    <LoaderWrapper
      role="status"
      aria-live="polite"
      $variant={variant}
      $fullScreen={fullScreen}
    >
      <div className="emblem-stage" aria-hidden="true">
        <span className="ambient-halo" />
        <LogoMark $variant={variant}>
          {variant === "light" && (
            <img src={logo} alt="" className="logo-img" />
          )}
        </LogoMark>
      </div>

      <div className="progress-track" aria-hidden="true">
        <span className="progress-bar" />
      </div>

      <p className="loader-text">{label}</p>
    </LoaderWrapper>
  );
};

export default MainLoader;
