import { useEffect, useMemo, useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import { useSearchParams } from "react-router-dom";
import plusIcon from "../../assets/icons/UI/plus.svg";
import AppTemplate from "../../component/app-template";
import CustomBtn from "../../component/common/custom-btn";
import Icon from "../../component/common/icon";
import {
  RequestsEmpty,
  RequestsError,
  RequestsSkeleton,
  RequestsStats,
  RequestsTable,
} from "../../component/my-requests";
import { STATUS } from "../../constants/statuses";
import { REQUESTS, REQUESTS_PAGE_SIZE } from "../../data/request";
import useOnlineStatus from "../../helpers/useOnlineStatus";
import PathConstants from "../../routes/pathConstants";
import { MyRequestsSection } from "./styles";

const VALID_STATUSES = new Set(["all", ...Object.values(STATUS)]);
const VALID_SORTS = new Set(["newest", "oldest"]);
const RETRY_DELAY_MS = 600;

const MyRequestsPage = () => {
  const { t } = useTranslation();
  const [searchParams, setSearchParams] = useSearchParams();
  const isOnline = useOnlineStatus();

  // TODO: replace with GET(environment.requests, { silentError: true, signal }) once API is ready
  const [allRequests, setAllRequests] = useState(() =>
    isOnline ? REQUESTS : [],
  );
  const [isLoading, setIsLoading] = useState(false);
  const [isError, setIsError] = useState(() => !isOnline);
  const retryTimerRef = useRef(null);

  useEffect(
    () => () => {
      if (retryTimerRef.current) {
        clearTimeout(retryTimerRef.current);
      }
    },
    [],
  );

  const rawStatus = searchParams.get("status");
  const activeStatus = VALID_STATUSES.has(rawStatus) ? rawStatus : "all";

  const searchQuery = searchParams.get("search") || "";

  const rawSort = searchParams.get("sort");
  const sortBy = VALID_SORTS.has(rawSort) ? rawSort : "newest";

  const rawPage = Number(searchParams.get("page"));
  const currentPage = Number.isInteger(rawPage) && rawPage > 0 ? rawPage : 1;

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

  const counts = useMemo(
    () =>
      allRequests.reduce(
        (acc, item) => {
          acc.total += 1;
          if (item.status === STATUS.PENDING) acc.pending += 1;
          else if (item.status === STATUS.MORE_INFO) acc.moreInfo += 1;
          else if (item.status === STATUS.APPROVED) acc.approved += 1;
          else if (item.status === STATUS.REJECTED) acc.rejected += 1;
          return acc;
        },
        { total: 0, pending: 0, moreInfo: 0, approved: 0, rejected: 0 },
      ),
    [allRequests],
  );

  const filteredRequests = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();

    const filtered = allRequests.filter((request) => {
      const matchesStatus =
        activeStatus === "all" || request.status === activeStatus;

      if (!matchesStatus) return false;
      if (!query) return true;

      return (
        request.id.toLowerCase().includes(query) ||
        request.code.toLowerCase().includes(query)
      );
    });

    return [...filtered].sort((a, b) =>
      sortBy === "oldest"
        ? a.submittedAt.localeCompare(b.submittedAt)
        : b.submittedAt.localeCompare(a.submittedAt),
    );
  }, [allRequests, activeStatus, searchQuery, sortBy]);

  const totalCount = filteredRequests.length;
  const totalPages = Math.max(1, Math.ceil(totalCount / REQUESTS_PAGE_SIZE));
  const safePage = Math.min(currentPage, totalPages);

  const paginatedRequests = useMemo(() => {
    const start = (safePage - 1) * REQUESTS_PAGE_SIZE;
    return filteredRequests.slice(start, start + REQUESTS_PAGE_SIZE);
  }, [filteredRequests, safePage]);

  const handleStatusChange = (status) => {
    updateParams({
      status: status === "all" ? null : status,
      page: null,
    });
  };

  const handleSearchChange = (value) => {
    updateParams(
      {
        search: value || null,
        page: null,
      },
      { replace: true },
    );
  };

  const handleSortChange = (value) => {
    updateParams({
      sort: value === "newest" ? null : value,
      page: null,
    });
  };

  const handlePageChange = (page) => {
    updateParams({
      page: page > 1 ? page : null,
    });
  };

  const handleResetFilters = () => {
    updateParams({
      status: null,
      search: null,
      sort: null,
      page: null,
    });
  };

  const handleRetry = () => {
    if (isLoading) return;

    setIsLoading(true);
    setIsError(false);

    // Read navigator.onLine inside the timer to avoid stale closure values during the delay
    retryTimerRef.current = setTimeout(() => {
      const onlineNow =
        typeof navigator === "undefined" ? true : navigator.onLine;

      if (!onlineNow) {
        setIsError(true);
      } else {
        setAllRequests(REQUESTS);
      }

      setIsLoading(false);
    }, RETRY_DELAY_MS);
  };

  const hasRequests = allRequests.length > 0;

  return (
    <AppTemplate
      pageTitle="myRequests.pageTitle"
      pageDescription="myRequests.pageDescription"
    >
      <MyRequestsSection
        spacing="md"
        innerClassName="requests-content"
        aria-labelledby="my-requests-heading"
      >
        <header className="page-header">
          <div className="heading-group">
            <p className="eyebrow">{t("myRequests.eyebrow")}</p>
            <h1 id="my-requests-heading" className="page-title">
              {t("myRequests.title")}
            </h1>
          </div>

          <CustomBtn to={PathConstants.SERVICES} variant="primary">
            <span>{t("myRequests.newRequest")}</span>
            <Icon src={plusIcon} size="1rem" />
          </CustomBtn>
        </header>

        {isLoading ? (
          <RequestsSkeleton />
        ) : isError ? (
          <RequestsError onRetry={handleRetry} />
        ) : hasRequests ? (
          <>
            <RequestsStats counts={counts} />

            <RequestsTable
              requests={paginatedRequests}
              counts={counts}
              activeStatus={activeStatus}
              onStatusChange={handleStatusChange}
              searchQuery={searchQuery}
              onSearchChange={handleSearchChange}
              sortBy={sortBy}
              onSortChange={handleSortChange}
              currentPage={safePage}
              totalPages={totalPages}
              totalCount={totalCount}
              pageSize={REQUESTS_PAGE_SIZE}
              onPageChange={handlePageChange}
              onResetFilters={handleResetFilters}
            />
          </>
        ) : (
          <RequestsEmpty />
        )}
      </MyRequestsSection>
    </AppTemplate>
  );
};

export default MyRequestsPage;
