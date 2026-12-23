import { useTranslation } from "react-i18next";
import motifFan from "../../../assets/brand/motif-fan.svg";
import arrowRightIcon from "../../../assets/icons/UI/arrow-right.svg";
import lockIcon from "../../../assets/icons/UI/lock.svg";
import { useIsAuthenticated } from "../../../helpers/authStorage";
import PathConstants from "../../../routes/pathConstants";
import CustomBtn from "../../common/custom-btn";
import Icon from "../../common/icon";
import { ApplyCardWrapper } from "./styles";

const ServiceApplyCard = ({ service }) => {
  const { t, i18n } = useTranslation();
  const lang = i18n.language?.startsWith("en") ? "en" : "ar";
  const isAuthenticated = useIsAuthenticated();

  const isActive = service.isActive !== false;
  const requestPath = PathConstants.SERVICE_REQUEST.replace(
    ":slug",
    service.slug,
  );

  const summaryRows = [
    service.responseDuration?.[lang] && {
      key: "response",
      label: t("serviceDetails.applyCard.responseTime"),
      value: service.responseDuration[lang],
    },
    service.fees?.[lang] && {
      key: "fees",
      label: t("serviceDetails.applyCard.fees"),
      value: service.fees[lang],
    },
  ].filter(Boolean);

  return (
    <ApplyCardWrapper $active={isActive}>
      <img src={motifFan} alt="" aria-hidden="true" className="motif" />

      <div className="card-inner">
        <span className="status-pill">
          <span className="dot" aria-hidden="true" />
          <span>
            {isActive
              ? t("serviceDetails.applyCard.available")
              : t("serviceDetails.applyCard.unavailable")}
          </span>
        </span>

        {isActive ? (
          <>
            <h2 className="card-title">
              {t("serviceDetails.applyCard.title")}
            </h2>
            <p className="card-subtitle">
              {t("serviceDetails.applyCard.subtitle")}
            </p>

            {summaryRows.length > 0 && (
              <div className="summary-list">
                {summaryRows.map((row) => (
                  <div key={row.key} className="summary-row">
                    <span className="label">{row.label}</span>
                    <span className="value">{row.value}</span>
                  </div>
                ))}
              </div>
            )}

            <CustomBtn
              to={isAuthenticated ? requestPath : PathConstants.LOGIN}
              state={
                isAuthenticated
                  ? undefined
                  : { from: { pathname: requestPath } }
              }
              variant="primary"
              size="large"
              fullWidth
            >
              <span>{t("serviceDetails.applyCard.applyButton")}</span>
              <span className="arrow" aria-hidden="true">
                <Icon src={arrowRightIcon} />
              </span>
            </CustomBtn>

            {!isAuthenticated && (
              <p className="login-note">
                <Icon src={lockIcon} className="lock-icon" />
                <span>{t("serviceDetails.applyCard.loginRequired")}</span>
              </p>
            )}
          </>
        ) : (
          <>
            <h2 className="card-title">
              {t("serviceDetails.applyCard.unavailableTitle")}
            </h2>
            <p className="card-subtitle">
              {t("serviceDetails.applyCard.unavailableSubtitle")}
            </p>
          </>
        )}
      </div>
    </ApplyCardWrapper>
  );
};

export default ServiceApplyCard;
