import chevronLeftIcon from "../../../assets/icons/UI/chevron-left.svg";
import chevronRightIcon from "../../../assets/icons/UI/chevron-right.svg";
import Icon from "../icon";
import { PaginationWrapper } from "./styles";

const MAX_VISIBLE_PAGES = 7;

const getPaginationItems = (currentPage, totalPages) => {
  if (totalPages <= MAX_VISIBLE_PAGES) {
    return Array.from({ length: totalPages }, (_, index) => index + 1);
  }

  if (currentPage <= 4) {
    return [1, 2, 3, 4, 5, "ellipsis-end", totalPages];
  }

  if (currentPage >= totalPages - 3) {
    return [
      1,
      "ellipsis-start",
      totalPages - 4,
      totalPages - 3,
      totalPages - 2,
      totalPages - 1,
      totalPages,
    ];
  }

  return [
    1,
    "ellipsis-start",
    currentPage - 1,
    currentPage,
    currentPage + 1,
    "ellipsis-end",
    totalPages,
  ];
};

const Pagination = ({
  currentPage = 1,
  totalPages = 1,
  onPageChange,
  summary = null,
  ariaLabel = "Pagination",
  prevLabel = "Previous page",
  nextLabel = "Next page",
  getPageLabel = (page) => `Page ${page}`,
  className,
  ...props
}) => {
  if (totalPages <= 1 && !summary) return null;

  const safePage = Math.max(1, Math.min(currentPage, Math.max(1, totalPages)));
  const items = totalPages > 1 ? getPaginationItems(safePage, totalPages) : [];

  return (
    <PaginationWrapper className={className} {...props}>
      {summary && <p className="summary">{summary}</p>}

      {totalPages > 1 && (
        <nav className="pagination-nav" aria-label={ariaLabel}>
          <button
            type="button"
            className="page-btn"
            disabled={safePage <= 1}
            onClick={() => onPageChange?.(safePage - 1)}
            aria-label={prevLabel}
          >
            <Icon src={chevronLeftIcon} size="0.95rem" className="nav-icon" />
          </button>

          {items.map((item) => {
            if (typeof item === "string") {
              return (
                <span key={item} className="ellipsis" aria-hidden="true">
                  …
                </span>
              );
            }

            const isActive = item === safePage;

            return (
              <button
                key={item}
                type="button"
                className={`page-btn ${isActive ? "active" : ""}`}
                aria-current={isActive ? "page" : undefined}
                aria-label={getPageLabel(item)}
                onClick={() => onPageChange?.(item)}
              >
                {item}
              </button>
            );
          })}

          <button
            type="button"
            className="page-btn"
            disabled={safePage >= totalPages}
            onClick={() => onPageChange?.(safePage + 1)}
            aria-label={nextLabel}
          >
            <Icon src={chevronRightIcon} size="0.95rem" className="nav-icon" />
          </button>
        </nav>
      )}
    </PaginationWrapper>
  );
};

export default Pagination;
