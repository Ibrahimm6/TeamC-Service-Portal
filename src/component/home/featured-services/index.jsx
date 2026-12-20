import { useTranslation } from "react-i18next";
import arrowRightIcon from "../../../assets/icons/UI/arrow-right.svg";
import {
  FEATURED_SERVICES,
  TOTAL_SERVICES_COUNT,
} from "../../../data/services";
import PathConstants from "../../../routes/pathConstants";
import { FeaturedServiceCard, ServiceCard } from "../../cards";
import CustomBtn from "../../common/custom-btn";
import Icon from "../../common/icon";
import { FeaturedServicesSection } from "./styles";

const FeaturedServices = () => {
  const { t } = useTranslation();

  const featuredService = FEATURED_SERVICES.find((item) => item.isFeatured);
  const regularServices = FEATURED_SERVICES.filter((item) => !item.isFeatured);

  return (
    <FeaturedServicesSection aria-labelledby="featured-services-heading">
      <div className="container">
        <div className="header">
          <div className="heading-group">
            <p className="eyebrow">{t("home.featuredServices.eyebrow")}</p>
            <h2 id="featured-services-heading" className="heading">
              {t("home.featuredServices.title")}
            </h2>
          </div>

          <CustomBtn to={PathConstants.SERVICES} variant="outline">
            <span>
              {t("home.featuredServices.viewAll", {
                count: TOTAL_SERVICES_COUNT,
              })}
            </span>
            <span className="arrow" aria-hidden="true">
              <Icon src={arrowRightIcon} />
            </span>
          </CustomBtn>
        </div>

        <div className="grid">
          {featuredService && <FeaturedServiceCard service={featuredService} />}

          <div className="list">
            {regularServices.map((service) => (
              <ServiceCard key={service.id} service={service} />
            ))}
          </div>
        </div>
      </div>
    </FeaturedServicesSection>
  );
};

export default FeaturedServices;
