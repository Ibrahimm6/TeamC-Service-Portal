import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { FiArrowRight, FiClock } from "react-icons/fi";
import motifFan from "../../../assets/brand/motif-fan.svg";
import environment from "../../../environment";
import { getLocalStorage } from "../../../helpers/local-storage";
import PathConstants from "../../../routes/pathConstants";
import { FeaturedCardWrapper } from "./styles";

const FeaturedServiceCard = ({ service }) => {
  const { t, i18n } = useTranslation();
  const lang = i18n.language?.startsWith("en") ? "en" : "ar";

  const isAuthenticated = Boolean(getLocalStorage(environment.token));
  const servicePath = `${PathConstants.SERVICES}/${service.slug}`;
  const startRequestPath = isAuthenticated ? servicePath : PathConstants.REGISTER;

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
          <span>{service.responseTime[lang]}</span>
          <FiClock aria-hidden="true" />
        </span>

        <Link to={startRequestPath} className="start-link">
          <span>{t("home.featuredServices.startRequest")}</span>
          <span className="arrow" aria-hidden="true">
            <FiArrowRight />
          </span>
        </Link>
      </div>
    </FeaturedCardWrapper>
  );
};

export default FeaturedServiceCard;