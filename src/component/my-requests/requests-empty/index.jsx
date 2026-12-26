import { useTranslation } from "react-i18next";
import arrowLeftIcon from "../../../assets/icons/UI/arrow-left.svg";
import arrowRightIcon from "../../../assets/icons/UI/arrow-right.svg";
import inboxIcon from "../../../assets/icons/UI/inbox.svg";
import PathConstants from "../../../routes/pathConstants";
import CustomBtn from "../../common/custom-btn";
import Icon from "../../common/icon";
import StateCard from "../../common/state-card";

const RequestsEmpty = () => {
  const { t, i18n } = useTranslation();
  const isEnglish = i18n.language?.startsWith("en");

  return (
    <StateCard
      icon={inboxIcon}
      title={t("myRequests.empty.title")}
      description={t("myRequests.empty.description")}
      action={
        <CustomBtn to={PathConstants.SERVICES} variant="primary">
          <span>{t("myRequests.empty.cta")}</span>
          <Icon src={isEnglish ? arrowRightIcon : arrowLeftIcon} size="1rem" />
        </CustomBtn>
      }
    />
  );
};

export default RequestsEmpty;
