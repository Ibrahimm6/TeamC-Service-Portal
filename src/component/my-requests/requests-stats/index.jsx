import { useTranslation } from "react-i18next";
import { StatItem, StatsList } from "./styles";

const STAT_ITEMS = [
  {
    key: "total",
    labelKey: "myRequests.stats.total",
    accent: "var(--main-color)",
  },
  {
    key: "pending",
    labelKey: "myRequests.stats.pending",
    accent: "var(--warning)",
  },
  {
    key: "moreInfo",
    labelKey: "myRequests.stats.moreInfo",
    accent: "var(--info)",
  },
  {
    key: "approved",
    labelKey: "myRequests.stats.approved",
    accent: "var(--success)",
  },
  {
    key: "rejected",
    labelKey: "myRequests.stats.rejected",
    accent: "var(--danger)",
  },
];

const RequestsStats = ({ counts = {} }) => {
  const { t } = useTranslation();

  return (
    <StatsList aria-label={t("myRequests.stats.ariaLabel")}>
      {STAT_ITEMS.map((item) => {
        const value = counts[item.key] ?? 0;
        const isHighlighted = item.key === "total";

        return (
          <StatItem
            key={item.key}
            $accent={item.accent}
            $highlighted={isHighlighted}
          >
            <div className="stat-header">
              <span className="stat-indicator" aria-hidden="true" />
              <span className="stat-label">{t(item.labelKey)}</span>
            </div>
            <span className="stat-value">{value}</span>
          </StatItem>
        );
      })}
    </StatsList>
  );
};

export default RequestsStats;
