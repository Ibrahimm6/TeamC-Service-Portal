import { useTranslation } from "react-i18next";
import refreshIcon from "../../../assets/icons/UI/refresh.svg";
import wifiOffIcon from "../../../assets/icons/UI/wifi-off.svg";
import CustomBtn from "../../common/custom-btn";
import Icon from "../../common/icon";
import StateCard from "../../common/state-card";

const RequestsError = ({ onRetry }) => {
  const { t } = useTranslation();

  return (
    <StateCard
      role="alert"
      variant="danger"
      icon={wifiOffIcon}
      title={t("myRequests.error.title")}
      description={t("myRequests.error.description")}
      action={
        <CustomBtn type="button" variant="secondary" onClick={onRetry}>
          <span>{t("myRequests.error.retry")}</span>
          <Icon src={refreshIcon} size="1rem" />
        </CustomBtn>
      }
    />
  );
};

export default RequestsError;
