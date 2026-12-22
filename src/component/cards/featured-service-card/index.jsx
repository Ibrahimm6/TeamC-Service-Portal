import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import motifFan from "../../../assets/brand/motif-fan.svg";
import arrowRightIcon from "../../../assets/icons/UI/arrow-right.svg";
import clockIcon from "../../../assets/icons/UI/clock.svg";
import { useIsAuthenticated } from "../../../helpers/authStorage";
import PathConstants from "../../../routes/pathConstants";
import Icon from "../../common/icon";
import { FeaturedCardWrapper } from "./styles";

const FeaturedServiceCard = ({ service }) => {
  const { t, i18n } = useTranslation();
  const lang = i18n.language?.startsWith("en") ? "en" : "ar";

  const isAuthenticated = useIsAuthenticated();
  const servicePath = `${PathConstants.SERVICES}/${service.slug}`;
  const startRequestPath = isAuthenticated
    ? servicePath
    : PathConstants.REGISTER;

  return (
    <FeaturedCardWrapper>
      <Link
        to={servicePath}
        className="card-overlay"
        aria-label={service.title[lang]}
      />

      <img src={motifFan} alt="" aria-hidden="true" className="motif" />

      <div className="card-top">
        <span className="icon-badge" aria-hidden="true">
          <img src={service.icon} alt="" />
        </span>
        <span className="index" aria-hidden="true">
          {service.index}
        </span>
      </div>

      <div className="card-body">
        <h3 className="title">{service.title[lang]}</h3>
        <p className="description">{service.description[lang]}</p>
      </div>

      <div className="card-footer">
        <span className="response-time">
          <Icon src={clockIcon} className="icon" />
          <span>{service.responseTime[lang]}</span>
        </span>

        <Link to={startRequestPath} className="start-link">
          <span>{t("home.featuredServices.startRequest")}</span>
          <span className="arrow" aria-hidden="true">
            <Icon src={arrowRightIcon} />
          </span>
        </Link>
      </div>
    </FeaturedCardWrapper>
  );
};

export default FeaturedServiceCard;
