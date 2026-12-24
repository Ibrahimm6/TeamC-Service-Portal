import { useTranslation } from "react-i18next";
import checkCircleIcon from "../../../assets/icons/UI/check-circle.svg";
import Icon from "../../common/icon";
import { ContentWrapper } from "./styles";

const formatNumber = (index) => String(index + 1).padStart(2, "0");

const ServiceContent = ({ service, sections }) => {
  const { t, i18n } = useTranslation();
  const lang = i18n.language?.startsWith("en") ? "en" : "ar";

  const renderSectionBody = (sectionId) => {
    if (sectionId === "overview") {
      return (
        <p className="overview-text">
          {service.longDescription?.[lang] || service.description[lang]}
        </p>
      );
    }

    if (sectionId === "eligibility") {
      return (
        <ul className="eligibility-list">
          {service.eligibility.map((item, idx) => (
            <li key={idx}>
              <Icon src={checkCircleIcon} className="check-icon" />
              <span>{item[lang]}</span>
            </li>
          ))}
        </ul>
      );
    }

    if (sectionId === "documents") {
      return (
        <>
          <div className="documents-grid">
            {service.requiredDocuments.map((doc, idx) => (
              <div key={idx} className="document-card">
                <span className="doc-badge">{doc.format}</span>
                <h3 className="doc-title">{doc.title[lang]}</h3>
                {doc.subtitle?.[lang] && (
                  <p className="doc-subtitle">{doc.subtitle[lang]}</p>
                )}
              </div>
            ))}
          </div>

          {service.documentsNote?.[lang] && (
            <p className="documents-note">{service.documentsNote[lang]}</p>
          )}
        </>
      );
    }

    if (sectionId === "response-time") {
      return (
        <ol className="timeline-card">
          {service.responseSteps.map((step, idx) => (
            <li key={idx} className="timeline-step">
              <span className="step-index">{formatNumber(idx)}</span>
              <h3 className="step-title">{step.title[lang]}</h3>
              <span className="step-duration">{step.duration[lang]}</span>
            </li>
          ))}
        </ol>
      );
    }

    return null;
  };

  return (
    <ContentWrapper>
      {sections.map((section, index) => (
        <section
          key={section.id}
          id={section.id}
          className="content-section"
          aria-labelledby={`${section.id}-heading`}
        >
          <h2 id={`${section.id}-heading`} className="section-title">
            <span>{t(section.titleKey)}</span>
            <span className="section-number" aria-hidden="true">
              {formatNumber(index)}
            </span>
          </h2>

          {renderSectionBody(section.id)}
        </section>
      ))}
    </ContentWrapper>
  );
};

export default ServiceContent;
