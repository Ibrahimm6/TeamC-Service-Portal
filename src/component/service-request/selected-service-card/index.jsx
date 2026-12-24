import { useTranslation } from "react-i18next";
import clockIcon from "../../../assets/icons/UI/clock.svg";
import PathConstants from "../../../routes/pathConstants";
import CustomBtn from "../../common/custom-btn";
import Icon from "../../common/icon";
import { SelectedCardWrapper } from "./styles";

const SelectedServiceCard = ({ service, disabled = false }) => {
  const { t, i18n } = useTranslation();
  const lang = i18n.language?.startsWith("en") ? "en" : "ar";

  return (
    <SelectedCardWrapper aria-labelledby="selected-service-heading">
      <div className="card-header">
        <span className="step-number" aria-hidden="true">
          1
        </span>
        <h2 id="selected-service-heading" className="card-title">
          {t("serviceRequest.selectedService.title")}
        </h2>
      </div>

      <div className="service-box">
        <div className="service-main">
          <span className="icon-badge" aria-hidden="true">
            <Icon src={service.icon} size="1.4rem" />
          </span>

          <div className="service-info">
            <h3 className="service-title">{service.title[lang]}</h3>
            {service.responseTime?.[lang] && (
              <span className="response-time">
                <Icon src={clockIcon} className="clock-icon" />
                <span>{service.responseTime[lang]}</span>
              </span>
            )}
          </div>
        </div>

        <CustomBtn
          to={PathConstants.SERVICES}
          variant="outline"
          size="small"
          disabled={disabled}
        >
          {t("serviceRequest.selectedService.change")}
        </CustomBtn>
      </div>
    </SelectedCardWrapper>
  );
};

export default SelectedServiceCard;
