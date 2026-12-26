import { useTranslation } from "react-i18next";
import arrowRightIcon from "../../../assets/icons/UI/arrow-right.svg";
import inboxIcon from "../../../assets/icons/UI/inbox.svg";
import PathConstants from "../../../routes/pathConstants";
import CustomBtn from "../../common/custom-btn";
import Icon from "../../common/icon";
import { EmptyCard } from "./styles";

const RequestsEmpty = () => {
  const { t } = useTranslation();

  return (
    <EmptyCard aria-labelledby="requests-empty-title">
      <span className="motif" aria-hidden="true" />

      <span className="icon-badge" aria-hidden="true">
        <Icon src={inboxIcon} size="1.5rem" />
      </span>

      <h2 id="requests-empty-title" className="title">
        {t("myRequests.empty.title")}
      </h2>

      <p className="description">{t("myRequests.empty.description")}</p>

      <div className="action">
        <CustomBtn to={PathConstants.SERVICES} variant="primary">
          <span>{t("myRequests.empty.cta")}</span>
          <span className="arrow" aria-hidden="true">
            <Icon src={arrowRightIcon} />
          </span>
        </CustomBtn>
      </div>
    </EmptyCard>
  );
};

export default RequestsEmpty;
