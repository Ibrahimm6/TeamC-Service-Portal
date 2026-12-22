import { useTranslation } from "react-i18next";
import arrowRightIcon from "../../../assets/icons/UI/arrow-right.svg";
import clockIcon from "../../../assets/icons/UI/clock.svg";
import PathConstants from "../../../routes/pathConstants";
import Icon from "../../common/icon";
import { ServiceCardLink } from "./styles";

const ServiceCard = ({ service }) => {
  const { i18n } = useTranslation();
  const lang = i18n.language?.startsWith("en") ? "en" : "ar";

  return (
    <ServiceCardLink to={`${PathConstants.SERVICES}/${service.slug}`}>
      <div className="card-main">
        <span className="icon-badge" aria-hidden="true">
          <img src={service.icon} alt="" />
        </span>

        <div className="card-body">
          <h3 className="title">{service.title[lang]}</h3>
          <p className="description">{service.description[lang]}</p>
          <span className="response-time">
            <Icon src={clockIcon} className="icon" />
            <span>{service.responseTime[lang]}</span>
          </span>
        </div>
      </div>

      <span className="arrow-badge" aria-hidden="true">
        <Icon src={arrowRightIcon} className="icon" />
      </span>
    </ServiceCardLink>
  );
};

export default ServiceCard;
