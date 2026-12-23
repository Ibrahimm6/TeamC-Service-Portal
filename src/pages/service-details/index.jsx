import { useEffect, useMemo, useRef, useState } from "react";
import { useParams } from "react-router-dom";
import { useTranslation } from "react-i18next";
import arrowRightIcon from "../../assets/icons/UI/arrow-right.svg";
import AppTemplate from "../../component/app-template";
import CustomBtn from "../../component/common/custom-btn";
import Icon from "../../component/common/icon";
import {
  ServiceApplyCard,
  ServiceContent,
  ServiceHero,
  ServiceTabs,
} from "../../component/service-details";
import { SERVICES } from "../../data/services";
import PathConstants from "../../routes/pathConstants";
import { DetailsSection, NotFoundSection } from "./styles";

const SCROLL_LOCK_MS = 700;

const ServiceDetailsPage = () => {
  const { slug } = useParams();
  const { t } = useTranslation();
  const scrollLockUntilRef = useRef(0);

  const service = useMemo(
    () => SERVICES.find((item) => item.slug === slug),
    [slug],
  );

  const sections = useMemo(() => {
    if (!service) return [];

    return [
      {
        id: "overview",
        tabKey: "serviceDetails.tabs.overview",
        titleKey: "serviceDetails.sections.overview",
        visible: true,
      },
      {
        id: "eligibility",
        tabKey: "serviceDetails.tabs.eligibility",
        titleKey: "serviceDetails.sections.eligibility",
        visible: Boolean(service.eligibility?.length),
      },
      {
        id: "documents",
        tabKey: "serviceDetails.tabs.documents",
        titleKey: "serviceDetails.sections.documents",
        visible: Boolean(service.requiredDocuments?.length),
      },
      {
        id: "response-time",
        tabKey: "serviceDetails.tabs.responseTime",
        titleKey: "serviceDetails.sections.responseTime",
        visible: Boolean(service.responseSteps?.length),
      },
    ].filter((section) => section.visible);
  }, [service]);

  const firstSectionId = sections[0]?.id || "overview";
  const [selectedTab, setSelectedTab] = useState({ slug, id: firstSectionId });

  const activeTab =
    selectedTab.slug === slug &&
    sections.some((section) => section.id === selectedTab.id)
      ? selectedTab.id
      : firstSectionId;

  useEffect(() => {
    if (!sections.length) return undefined;

    const elements = sections
      .map((section) => document.getElementById(section.id))
      .filter(Boolean);

    if (!elements.length) return undefined;

    const observer = new IntersectionObserver(
      (entries) => {
        if (Date.now() < scrollLockUntilRef.current) return;

        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);

        if (visible[0]?.target?.id) {
          setSelectedTab({ slug, id: visible[0].target.id });
        }
      },
      {
        rootMargin: "-180px 0px -55% 0px",
        threshold: 0,
      },
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [sections, slug]);

  const handleSelectTab = (sectionId) => {
    setSelectedTab({ slug, id: sectionId });
    scrollLockUntilRef.current = Date.now() + SCROLL_LOCK_MS;

    const target = document.getElementById(sectionId);
    if (target) {
      target.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  if (!service) {
    return (
      <AppTemplate
        pageTitle="serviceDetails.notFound.pageTitle"
        pageDescription="serviceDetails.notFound.description"
      >
        <NotFoundSection>
          <div className="container">
            <div className="not-found-box">
              <h1>{t("serviceDetails.notFound.title")}</h1>
              <p>{t("serviceDetails.notFound.description")}</p>
              <CustomBtn to={PathConstants.SERVICES} variant="primary">
                <span>{t("serviceDetails.notFound.backButton")}</span>
                <span className="arrow" aria-hidden="true">
                  <Icon src={arrowRightIcon} />
                </span>
              </CustomBtn>
            </div>
          </div>
        </NotFoundSection>
      </AppTemplate>
    );
  }

  const tabs = sections.map((section) => ({
    id: section.id,
    label: t(section.tabKey),
  }));

  return (
    <AppTemplate
      pageTitle="serviceDetails.pageTitle"
      pageDescription="serviceDetails.pageDescription"
    >
      <ServiceHero service={service} />

      <ServiceTabs
        tabs={tabs}
        activeTab={activeTab}
        onSelectTab={handleSelectTab}
        ariaLabel={t("serviceDetails.tabsAriaLabel")}
      />

      <DetailsSection>
        <div className="container details-layout">
          <ServiceContent service={service} sections={sections} />
          <ServiceApplyCard service={service} />
        </div>
      </DetailsSection>
    </AppTemplate>
  );
};

export default ServiceDetailsPage;
