import { useMemo } from "react";
import { useSearchParams } from "react-router-dom";
import { useTranslation } from "react-i18next";
import arrowRightIcon from "../../assets/icons/UI/arrow-right.svg";
import chevronDownIcon from "../../assets/icons/UI/chevron-down.svg";
import helpCircleIcon from "../../assets/icons/UI/help-circle.svg";
import searchIcon from "../../assets/icons/UI/search.svg";
import AppTemplate from "../../component/app-template";
import CatalogServiceCard from "../../component/cards/catalog-service-card";
import Breadcrumb from "../../component/common/breadcrumb";
import Icon from "../../component/common/icon";
import { SERVICE_CATEGORIES, SERVICES } from "../../data/services";
import PathConstants from "../../routes/pathConstants";
import { CatalogueSection, PageHeader } from "./styles";

const CONTACT_EMAIL = "info@aldandashi.org";
const VALID_CATEGORIES = new Set(SERVICE_CATEGORIES.map((item) => item.key));
const VALID_SORTS = new Set(["popular", "fastest", "alphabetical"]);

const ServicesPage = () => {
  const { t, i18n } = useTranslation();
  const lang = i18n.language?.startsWith("en") ? "en" : "ar";
  const [searchParams, setSearchParams] = useSearchParams();

  const rawCategory = searchParams.get("category");
  const selectedCategory = VALID_CATEGORIES.has(rawCategory)
    ? rawCategory
    : "all";

  const searchQuery = searchParams.get("search") || "";

  const rawSort = searchParams.get("sort");
  const sortBy = VALID_SORTS.has(rawSort) ? rawSort : "popular";

  const updateParams = (updates, { replace = false } = {}) => {
    setSearchParams(
      (prev) => {
        const next = new URLSearchParams(prev);

        Object.entries(updates).forEach(([key, value]) => {
          if (value === null || value === undefined || value === "") {
            next.delete(key);
          } else {
            next.set(key, String(value));
          }
        });

        return next;
      },
      { replace },
    );
  };

  const handleCategoryChange = (category) => {
    updateParams({
      category: category === "all" ? null : category,
    });
  };

  const handleSearchChange = (event) => {
    updateParams(
      {
        search: event.target.value || null,
      },
      { replace: true },
    );
  };

  const handleSortChange = (value) => {
    updateParams({
      sort: value === "popular" ? null : value,
    });
  };

  const handleResetFilters = () => {
    updateParams({
      category: null,
      search: null,
      sort: null,
    });
  };

  const categoryCounts = useMemo(() => {
    const counts = { all: SERVICES.length };
    SERVICES.forEach((service) => {
      counts[service.category] = (counts[service.category] || 0) + 1;
    });
    return counts;
  }, []);

  const filteredServices = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();

    const filtered = SERVICES.filter((service) => {
      const matchesCategory =
        selectedCategory === "all" || service.category === selectedCategory;

      if (!matchesCategory) return false;
      if (!query) return true;

      return (
        service.title.ar.toLowerCase().includes(query) ||
        service.title.en.toLowerCase().includes(query) ||
        service.description.ar.toLowerCase().includes(query) ||
        service.description.en.toLowerCase().includes(query)
      );
    });

    if (sortBy === "fastest") {
      return [...filtered].sort((a, b) => a.responseDays - b.responseDays);
    }

    if (sortBy === "alphabetical") {
      return [...filtered].sort((a, b) =>
        a.title[lang].localeCompare(b.title[lang], lang),
      );
    }

    return [...filtered].sort((a, b) => b.popularity - a.popularity);
  }, [selectedCategory, searchQuery, sortBy, lang]);

  const breadcrumbItems = [
    { label: t("nav.home"), to: PathConstants.HOME },
    { label: t("nav.services") },
  ];

  const resultsLabel =
    filteredServices.length === 1
      ? t("services.showingCountOne")
      : t("services.showingCount", { count: filteredServices.length });

  return (
    <AppTemplate
      pageTitle="services.pageTitle"
      pageDescription="services.pageDescription"
    >
      <PageHeader>
        <div className="container header-inner">
          <div className="header-text">
            <Breadcrumb
              items={breadcrumbItems}
              ariaLabel={t("services.breadcrumbLabel")}
            />
            <h1 className="page-title">{t("services.title")}</h1>
            <p className="page-subtitle">
              {t("services.subtitle", { count: SERVICES.length })}
            </p>
          </div>

          <div className="search-box">
            <input
              type="search"
              value={searchQuery}
              onChange={handleSearchChange}
              placeholder={t("services.searchPlaceholder")}
              aria-label={t("services.searchPlaceholder")}
            />
            <Icon src={searchIcon} className="search-icon" />
          </div>
        </div>
      </PageHeader>

      <CatalogueSection>
        <div className="container catalogue-layout">
          <aside>
            <p className="sidebar-label">{t("services.categoriesLabel")}</p>
            <div className="category-list">
              {SERVICE_CATEGORIES.map((category) => (
                <button
                  key={category.key}
                  type="button"
                  className={`category-btn ${
                    selectedCategory === category.key ? "active" : ""
                  }`}
                  onClick={() => handleCategoryChange(category.key)}
                >
                  <span>{t(category.labelKey)}</span>
                  <span className="count">
                    {categoryCounts[category.key] || 0}
                  </span>
                </button>
              ))}
            </div>

            <div className="help-card">
              <span className="help-icon" aria-hidden="true">
                <Icon src={helpCircleIcon} size="1.15rem" />
              </span>
              <h3>{t("services.helpTitle")}</h3>
              <p>{t("services.helpDescription")}</p>
              <a href={`mailto:${CONTACT_EMAIL}`}>
                <span>{t("services.contactUs")}</span>
                <Icon src={arrowRightIcon} className="arrow" />
              </a>
            </div>
          </aside>

          <div>
            <div className="toolbar">
              <p className="results-count">{resultsLabel}</p>

              <div className="sort-control">
                <label htmlFor="services-sort">{t("services.sortLabel")}</label>
                <select
                  id="services-sort"
                  value={sortBy}
                  onChange={(event) => handleSortChange(event.target.value)}
                >
                  <option value="popular">{t("services.sort.popular")}</option>
                  <option value="fastest">{t("services.sort.fastest")}</option>
                  <option value="alphabetical">
                    {t("services.sort.alphabetical")}
                  </option>
                </select>
                <Icon src={chevronDownIcon} className="sort-icon" />
              </div>
            </div>

            {filteredServices.length > 0 ? (
              <div className="services-grid">
                {filteredServices.map((service, index) => (
                  <CatalogServiceCard
                    key={service.id}
                    service={service}
                    displayIndex={String(index + 1).padStart(2, "0")}
                  />
                ))}
              </div>
            ) : (
              <div className="empty-box">
                <p>{t("services.empty")}</p>
                <button
                  type="button"
                  className="reset-btn"
                  onClick={handleResetFilters}
                >
                  {t("services.resetFilters")}
                </button>
              </div>
            )}
          </div>
        </div>
      </CatalogueSection>
    </AppTemplate>
  );
};

export default ServicesPage;
