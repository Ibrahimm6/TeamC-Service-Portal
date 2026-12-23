import { useTranslation } from "react-i18next";
import { DetailsCardWrapper } from "./styles";

const RequestDetailsCard = ({
  value,
  onChange,
  maxLength = 1000,
  disabled = false,
}) => {
  const { t } = useTranslation();
  const isAtLimit = value.length >= maxLength;

  return (
    <DetailsCardWrapper aria-labelledby="request-details-heading">
      <div className="card-header">
        <span className="step-number" aria-hidden="true">
          2
        </span>
        <label
          id="request-details-heading"
          htmlFor="request-details-input"
          className="card-title"
        >
          {t("serviceRequest.details.title")}
        </label>
        <span className="optional-badge">{t("serviceRequest.optional")}</span>
      </div>

      <div className={`textarea-box ${disabled ? "is-disabled" : ""}`}>
        <textarea
          id="request-details-input"
          name="details"
          className="details-textarea"
          value={value}
          onChange={(event) => onChange(event.target.value)}
          maxLength={maxLength}
          placeholder={t("serviceRequest.details.placeholder")}
          aria-describedby="request-details-hint"
          disabled={disabled}
        />

        <div className="counter-row">
          <span
            className={`char-counter ${isAtLimit ? "is-limit" : ""}`}
            aria-live="polite"
          >
            {value.length} / {maxLength}
          </span>
        </div>
      </div>

      <p id="request-details-hint" className="limit-hint">
        {t("serviceRequest.details.maxLengthHint", { max: maxLength })}
      </p>
    </DetailsCardWrapper>
  );
};

export default RequestDetailsCard;