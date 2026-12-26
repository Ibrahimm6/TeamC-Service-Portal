import { Link, useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";
import alertIcon from "../../../assets/icons/UI/alert.svg";
import chevronRightIcon from "../../../assets/icons/UI/chevron-right.svg";
import searchIcon from "../../../assets/icons/UI/search.svg";
import { STATUS } from "../../../constants/statuses";
import PathConstants from "../../../routes/pathConstants";
import CustomBtn from "../../common/custom-btn";
import Icon from "../../common/icon";
import Pagination from "../../common/pagination";
import StatusBadge from "../../common/status-badge";
import RequestsToolbar from "../requests-toolbar";
import { TableCard } from "./styles";

const RequestsTable = ({
  requests = [],
  counts = {},
  activeStatus = "all",
  onStatusChange,
  searchQuery = "",
  onSearchChange,
  sortBy = "newest",
  onSortChange,
  currentPage = 1,
  totalPages = 1,
  totalCount = 0,
  pageSize = 6,
  onPageChange,
  onResetFilters,
}) => {
  const { t, i18n } = useTranslation();
  const navigate = useNavigate();
  const lang = i18n.language?.startsWith("en") ? "en" : "ar";

  const from = totalCount === 0 ? 0 : (currentPage - 1) * pageSize + 1;
  const to = Math.min(currentPage * pageSize, totalCount);

  const handleRowClick = (event, detailsPath) => {
    if (event.target.closest("a, button")) return;
    if (window.getSelection()?.toString()) return;
    navigate(detailsPath);
  };

  return (
    <TableCard aria-label={t("myRequests.title")}>
      <RequestsToolbar
        counts={counts}
        activeStatus={activeStatus}
        onStatusChange={onStatusChange}
        searchQuery={searchQuery}
        onSearchChange={onSearchChange}
        sortBy={sortBy}
        onSortChange={onSortChange}
      />

      {requests.length > 0 ? (
        <>
          <table className="requests-table">
            <colgroup>
              <col className="col-request" />
              <col className="col-submitted" />
              <col className="col-update" />
              <col className="col-status" />
              <col className="col-action" />
            </colgroup>

            <thead>
              <tr>
                <th scope="col">{t("myRequests.columns.request")}</th>
                <th scope="col">{t("myRequests.columns.submitted")}</th>
                <th scope="col">{t("myRequests.columns.lastUpdate")}</th>
                <th scope="col">{t("myRequests.columns.status")}</th>
                <th scope="col" aria-hidden="true" />
              </tr>
            </thead>

            <tbody>
              {requests.map((request) => {
                const isMoreInfo = request.status === STATUS.MORE_INFO;
                const detailsPath = PathConstants.REQUEST_DETAILS.replace(
                  ":id",
                  request.id,
                );
                const title = request.serviceTitle[lang];

                return (
                  <tr
                    key={request.id}
                    className={isMoreInfo ? "is-highlighted" : undefined}
                    onClick={(event) => handleRowClick(event, detailsPath)}
                  >
                    <td>
                      <div className="request-cell">
                        <span className="service-icon" aria-hidden="true">
                          <Icon src={request.icon} size="1.2rem" />
                        </span>

                        <div className="request-info">
                          <Link
                            to={detailsPath}
                            className="title-link"
                            aria-label={`${title} — ${t("myRequests.viewDetails", { code: request.code })}`}
                          >
                            {title}
                          </Link>

                          <div className="request-meta">
                            <span className="request-code">{request.code}</span>
                            {isMoreInfo && (
                              <span className="reply-flag">
                                <Icon src={alertIcon} size="0.8rem" />
                                <span>{t("myRequests.replyNeeded")}</span>
                              </span>
                            )}
                          </div>
                        </div>
                      </div>
                    </td>

                    <td>
                      <span className="cell-text nowrap">
                        {request.submittedLabel[lang]}
                      </span>
                    </td>

                    <td>
                      <span className="cell-text">
                        {request.lastUpdate[lang]}
                      </span>
                    </td>

                    <td>
                      <StatusBadge status={request.status} />
                    </td>

                    <td>
                      <span className="action-circle" aria-hidden="true">
                        <Icon
                          src={chevronRightIcon}
                          size="0.95rem"
                          className="chevron-icon"
                        />
                      </span>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>

          <div className="table-footer">
            <Pagination
              currentPage={currentPage}
              totalPages={totalPages}
              onPageChange={onPageChange}
              summary={t("myRequests.pagination.showing", {
                from,
                to,
                total: totalCount,
              })}
              ariaLabel={t("myRequests.pagination.ariaLabel")}
              prevLabel={t("myRequests.pagination.prev")}
              nextLabel={t("myRequests.pagination.next")}
              getPageLabel={(page) => t("myRequests.pagination.page", { page })}
            />
          </div>
        </>
      ) : (
        <div className="no-results">
          <span className="no-results-icon" aria-hidden="true">
            <Icon src={searchIcon} size="1.35rem" />
          </span>
          <h2 className="no-results-title">
            {t("myRequests.noResults.title")}
          </h2>
          <p className="no-results-description">
            {t("myRequests.noResults.description")}
          </p>
          <CustomBtn
            type="button"
            variant="primary"
            size="small"
            onClick={onResetFilters}
          >
            {t("myRequests.noResults.reset")}
          </CustomBtn>
        </div>
      )}
    </TableCard>
  );
};

export default RequestsTable;
