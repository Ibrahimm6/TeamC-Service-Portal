import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import arrowRightIcon from "../../../assets/icons/UI/arrow-right.svg";
import clockIcon from "../../../assets/icons/UI/clock.svg";
import PathConstants from "../../../routes/pathConstants";
import Icon from "../../common/icon";
import { Card } from "./styles";

const CatalogServiceCard = ({ service, displayIndex }) => {
  const { t, i18n } = useTranslation();
  const lang = i18n.language?.startsWith("en") ? "en" : "ar";

  const detailsPath = PathConstants.SERVICE_DETAILS.replace(
    ":slug",
    service.slug,
  );
  const requestPath = PathConstants.SERVICE_REQUEST.replace(
    ":slug",
    service.slug,
  );

  return (
    <Card>
      <div className="card-top">
        <span className="icon-badge" aria-hidden="true">
          <Icon src={service.icon} size="1.5rem" />
        </span>
        <span className="service-index">{displayIndex}</span>
      </div>

      <h3 className="title">
        <Link to={detailsPath} className="card-link">
          {service.title[lang]}
        </Link>
      </h3>

      <p className="description">{service.description[lang]}</p>

      <div className="card-footer">
        <span className="response-time">
          <Icon src={clockIcon} className="icon" />
          <span>{service.responseTime[lang]}</span>
        </span>

        <Link to={requestPath} className="start-link">
          <span>{t("services.startRequest")}</span>
          <Icon src={arrowRightIcon} className="arrow" />
        </Link>
      </div>
    </Card>
  );
};

export default CatalogServiceCard;
