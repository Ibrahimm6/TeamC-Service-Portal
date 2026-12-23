import { useTranslation } from "react-i18next";
import motifFan from "../../../assets/brand/motif-fan.svg";
import calendarIcon from "../../../assets/icons/UI/calendar.svg";
import clockIcon from "../../../assets/icons/UI/clock.svg";
import fileIcon from "../../../assets/icons/UI/file.svg";
import usersIcon from "../../../assets/icons/UI/users.svg";
import PathConstants from "../../../routes/pathConstants";
import Breadcrumb from "../../common/breadcrumb";
import Icon from "../../common/icon";
import { HeroSection } from "./styles";

const formatDocumentsCount = (count, t) => {
  if (count === 1) return t("serviceDetails.meta.documentsOne");
  if (count === 2) return t("serviceDetails.meta.documentsTwo");
  return t("serviceDetails.meta.documentsCount", { count });
};

const ServiceHero = ({ service }) => {
  const { t, i18n } = useTranslation();
  const lang = i18n.language?.startsWith("en") ? "en" : "ar";

  const breadcrumbItems = [
    { label: t("nav.home"), to: PathConstants.HOME },
    { label: t("nav.services"), to: PathConstants.SERVICES },
    { label: service.title[lang] },
  ];

  const documentsCount = service.requiredDocuments?.length || 0;

  const metaItems = [
    service.responseDuration?.[lang] && {
      key: "response",
      icon: clockIcon,
      label: t("serviceDetails.meta.responseTime"),
      value: service.responseDuration[lang],
    },
    documentsCount > 0 && {
      key: "documents",
      icon: fileIcon,
      label: t("serviceDetails.meta.documents"),
      value: formatDocumentsCount(documentsCount, t),
    },
    service.audience?.[lang] && {
      key: "audience",
      icon: usersIcon,
      label: t("serviceDetails.meta.audience"),
      value: service.audience[lang],
    },
    service.deadline?.[lang] && {
      key: "deadline",
      icon: calendarIcon,
      label: t("serviceDetails.meta.deadline"),
      value: service.deadline[lang],
    },
  ].filter(Boolean);

  return (
    <HeroSection>
      <img src={motifFan} alt="" aria-hidden="true" className="motif" />

      <div className="container hero-inner">
        <Breadcrumb
          items={breadcrumbItems}
          ariaLabel={t("serviceDetails.breadcrumbLabel")}
          variant="dark"
        />

        {service.category && (
          <p className="category-label">
            {t(`serviceDetails.categoryLabels.${service.category}`)}
          </p>
        )}

        <div className="title-row">
          <h1 className="title">{service.title[lang]}</h1>
          <span className="icon-badge" aria-hidden="true">
            <Icon src={service.icon} size="1.75rem" />
          </span>
        </div>

        <p className="description">{service.description[lang]}</p>

        {metaItems.length > 0 && (
          <ul className="meta-list">
            {metaItems.map((item) => (
              <li key={item.key} className="meta-item">
                <Icon src={item.icon} className="meta-icon" />
                <div className="meta-text">
                  <span className="meta-label">{item.label}</span>
                  <span className="meta-value">{item.value}</span>
                </div>
              </li>
            ))}
          </ul>
        )}
      </div>
    </HeroSection>
  );
};

export default ServiceHero;
