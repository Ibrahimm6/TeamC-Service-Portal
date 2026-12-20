import { useTranslation } from "react-i18next";
import checkCircleIcon from "../../../assets/icons/UI/check-circle.svg";
import helpIcon from "../../../assets/icons/UI/help.svg";
import hourglassIcon from "../../../assets/icons/UI/hourglass.svg";
import xCircleIcon from "../../../assets/icons/UI/x-circle.svg";
import { STATUS } from "../../../constants/statuses";
import { BadgeWrapper } from "./styles";

const STATUS_CONFIG = {
  [STATUS.PENDING]: {
    labelKey: "status.pending",
    icon: hourglassIcon,
  },
  [STATUS.APPROVED]: {
    labelKey: "status.approved",
    icon: checkCircleIcon,
  },
  [STATUS.REJECTED]: {
    labelKey: "status.rejected",
    icon: xCircleIcon,
  },
  [STATUS.MORE_INFO]: {
    labelKey: "status.moreInfo",
    icon: helpIcon,
  },
};

const StatusBadge = ({ status = STATUS.PENDING, ...props }) => {
  const { t } = useTranslation();
  const resolvedStatus = STATUS_CONFIG[status] ? status : STATUS.PENDING;
  const { labelKey, icon } = STATUS_CONFIG[resolvedStatus];

  return (
    <BadgeWrapper $status={resolvedStatus} {...props}>
      <span
        className="badge-icon"
        aria-hidden="true"
        style={{ "--icon-url": `url("${icon}")` }}
      />
      <span>{t(labelKey)}</span>
    </BadgeWrapper>
  );
};

export default StatusBadge;
