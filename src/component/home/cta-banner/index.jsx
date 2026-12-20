import { useTranslation } from "react-i18next";
import logo from "../../../assets/brand/logo.svg";
import arrowRightIcon from "../../../assets/icons/UI/arrow-right.svg";
import { useIsAuthenticated } from "../../../helpers/authStorage";
import PathConstants from "../../../routes/pathConstants";
import CustomBtn from "../../common/custom-btn";
import Icon from "../../common/icon";
import { CtaBannerSection } from "./styles";

const CtaBanner = () => {
  const { t } = useTranslation();
  const isAuthenticated = useIsAuthenticated();

  const stateKey = isAuthenticated ? "auth" : "guest";
  const primaryPath = isAuthenticated
    ? PathConstants.MY_REQUESTS
    : PathConstants.REGISTER;

  return (
    <CtaBannerSection aria-labelledby="cta-banner-heading">
      <div className="container content">
        <div className="text-group">
          <h2 id="cta-banner-heading" className="heading">
            {t(`home.cta.${stateKey}.title`)}
          </h2>
          <p className="description">
            {t(`home.cta.${stateKey}.description`)}
          </p>
        </div>

        <div className="actions">
          <img src={logo} alt="" aria-hidden="true" className="watermark" />

          <CustomBtn to={primaryPath} variant="secondary">
            <span>{t(`home.cta.${stateKey}.primaryButton`)}</span>
            <span className="arrow" aria-hidden="true">
              <Icon src={arrowRightIcon} />
            </span>
          </CustomBtn>

          <CustomBtn to={PathConstants.SERVICES} variant="outlineDark">
            {t("home.cta.secondaryButton")}
          </CustomBtn>
        </div>
      </div>
    </CtaBannerSection>
  );
};

export default CtaBanner;