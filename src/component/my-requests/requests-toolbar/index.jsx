import { useEffect, useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import checkIcon from "../../../assets/icons/UI/check.svg";
import chevronDownIcon from "../../../assets/icons/UI/chevron-down.svg";
import searchIcon from "../../../assets/icons/UI/search.svg";
import { STATUS } from "../../../constants/statuses";
import Icon from "../../common/icon";
import { ToolbarWrapper } from "./styles";

const FILTER_TABS = [
  { key: "all", countKey: "total", labelKey: "myRequests.tabs.all" },
  {
    key: STATUS.PENDING,
    countKey: "pending",
    labelKey: "myRequests.tabs.pending",
  },
  {
    key: STATUS.MORE_INFO,
    countKey: "moreInfo",
    labelKey: "myRequests.tabs.moreInfo",
  },
  {
    key: STATUS.APPROVED,
    countKey: "approved",
    labelKey: "myRequests.tabs.approved",
  },
  {
    key: STATUS.REJECTED,
    countKey: "rejected",
    labelKey: "myRequests.tabs.rejected",
  },
];

const SORT_OPTIONS = [
  { value: "newest", labelKey: "myRequests.sort.newest" },
  { value: "oldest", labelKey: "myRequests.sort.oldest" },
];

const RequestsToolbar = ({
  counts = {},
  activeStatus = "all",
  onStatusChange,
  searchQuery = "",
  onSearchChange,
  sortBy = "newest",
  onSortChange,
}) => {
  const { t } = useTranslation();
  const [isSortOpen, setIsSortOpen] = useState(false);
  const sortRef = useRef(null);

  useEffect(() => {
    if (!isSortOpen) return undefined;

    const handleClickOutside = (event) => {
      if (sortRef.current && !sortRef.current.contains(event.target)) {
        setIsSortOpen(false);
      }
    };

    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        setIsSortOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [isSortOpen]);

  const activeSortOption =
    SORT_OPTIONS.find((option) => option.value === sortBy) || SORT_OPTIONS[0];

  const handleSelectSort = (value) => {
    onSortChange?.(value);
    setIsSortOpen(false);
  };

  return (
    <ToolbarWrapper>
      <div
        className="tabs-group"
        role="group"
        aria-label={t("myRequests.tabs.ariaLabel")}
      >
        {FILTER_TABS.map((tab) => {
          const isActive = activeStatus === tab.key;

          return (
            <button
              key={tab.key}
              type="button"
              className={`tab-btn ${isActive ? "active" : ""}`}
              aria-pressed={isActive}
              onClick={() => onStatusChange?.(tab.key)}
            >
              <span>{t(tab.labelKey)}</span>
              <span className="tab-count">{counts[tab.countKey] ?? 0}</span>
            </button>
          );
        })}
      </div>

      <div className="controls">
        <div className="search-box">
          <input
            type="search"
            value={searchQuery}
            onChange={(event) => onSearchChange?.(event.target.value)}
            placeholder={t("myRequests.searchPlaceholder")}
            aria-label={t("myRequests.searchPlaceholder")}
          />
          <Icon src={searchIcon} size="1rem" className="search-icon" />
        </div>

        <div className="sort-box" ref={sortRef}>
          <button
            type="button"
            className="sort-trigger"
            aria-label={t("myRequests.sortAriaLabel")}
            aria-haspopup="listbox"
            aria-expanded={isSortOpen}
            onClick={() => setIsSortOpen((prev) => !prev)}
          >
            <span>{t(activeSortOption.labelKey)}</span>
            <Icon
              src={chevronDownIcon}
              size="0.9rem"
              className={`sort-chevron ${isSortOpen ? "is-open" : ""}`}
            />
          </button>

          {isSortOpen && (
            <div
              className="sort-menu"
              role="listbox"
              aria-label={t("myRequests.sortAriaLabel")}
            >
              {SORT_OPTIONS.map((option) => {
                const isSelected = option.value === activeSortOption.value;

                return (
                  <button
                    key={option.value}
                    type="button"
                    role="option"
                    aria-selected={isSelected}
                    className={`sort-option ${isSelected ? "active" : ""}`}
                    onClick={() => handleSelectSort(option.value)}
                  >
                    <span>{t(option.labelKey)}</span>
                    {isSelected && (
                      <Icon
                        src={checkIcon}
                        size="0.9rem"
                        className="check-icon"
                      />
                    )}
                  </button>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </ToolbarWrapper>
  );
};

export default RequestsToolbar;
