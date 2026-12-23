import { useTranslation } from "react-i18next";
import arrowRightIcon from "../../../assets/icons/UI/arrow-right.svg";
import infoIcon from "../../../assets/icons/UI/info.svg";
import CustomBtn from "../../common/custom-btn";
import Icon from "../../common/icon";
import { ActionBarWrapper } from "./styles";

const formatFilesSummary = (count, t) => {
  if (count === 1) return t("serviceRequest.actionBar.filesOne");
  if (count === 2) return t("serviceRequest.actionBar.filesTwo");
  return t("serviceRequest.actionBar.filesCount", { count });
};

const formatCharsSummary = (count, t) => {
  if (count === 1) return t("serviceRequest.actionBar.charsOne");
  if (count === 2) return t("serviceRequest.actionBar.charsTwo");
  if (count >= 3 && count <= 10) {
    return t("serviceRequest.actionBar.charsFew", { count });
  }
  return t("serviceRequest.actionBar.charsCount", { count });
};

const RequestActionBar = ({
  filesCount,
  charsCount,
  cancelTo,
  isSubmitting = false,
  disabled = false,
}) => {
  const { t } = useTranslation();

  return (
    <ActionBarWrapper>
      <div className="bar-inner">
        <p className="summary">
          <Icon src={infoIcon} className="info-icon" />
          <span>
            {formatFilesSummary(filesCount, t)} ·{" "}
            {formatCharsSummary(charsCount, t)}
          </span>
        </p>

        <div className="actions">
          <CustomBtn
            type="submit"
            variant="primary"
            size="large"
            loading={isSubmitting}
            disabled={disabled}
          >
            <span>{t("serviceRequest.actionBar.submit")}</span>
            <span className="arrow" aria-hidden="true">
              <Icon src={arrowRightIcon} />
            </span>
          </CustomBtn>

          <CustomBtn to={cancelTo} variant="ghost" disabled={isSubmitting}>
            {t("serviceRequest.actionBar.cancel")}
          </CustomBtn>
        </div>
      </div>
    </ActionBarWrapper>
  );
};

export default RequestActionBar;
