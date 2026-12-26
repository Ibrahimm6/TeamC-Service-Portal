import { useTranslation } from "react-i18next";
import Skeleton from "../../common/skeleton";
import { SkeletonGroup } from "./styles";

const STATS_COUNT = 5;

const RequestsSkeleton = ({ rows = 5 }) => {
  const { t } = useTranslation();

  return (
    <SkeletonGroup
      role="status"
      aria-live="polite"
      aria-label={t("common.loading")}
    >
      <div className="stats-grid">
        {Array.from({ length: STATS_COUNT }, (_, index) => (
          <Skeleton key={index} height="6.75rem" radius="var(--radius-lg)" />
        ))}
      </div>

      <div className="table-card">
        {Array.from({ length: rows }, (_, index) => (
          <div key={index} className="skeleton-row">
            <div className="request-cell">
              <Skeleton width="2.75rem" height="2.75rem" circle />
              <div className="request-lines">
                <Skeleton width="68%" height="0.85rem" />
                <Skeleton width="38%" height="0.65rem" />
              </div>
            </div>

            <Skeleton width="65%" height="0.75rem" />
            <Skeleton width="78%" height="0.75rem" />
            <Skeleton width="6.5rem" height="1.85rem" radius="0.375rem" />

            <div className="action-cell">
              <Skeleton width="2.125rem" height="2.125rem" circle />
            </div>
          </div>
        ))}
      </div>
    </SkeletonGroup>
  );
};

export default RequestsSkeleton;
