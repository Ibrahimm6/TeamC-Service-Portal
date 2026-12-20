import { useTranslation } from "react-i18next";
import { StepIndicatorWrapper } from "./styles";

const StepIndicator = ({ current = 1, total = 2 }) => {
  const { t } = useTranslation();

  return (
    <StepIndicatorWrapper>
      <div className="bars" aria-hidden="true">
        {Array.from({ length: total }, (_, index) => {
          const stepNumber = index + 1;
          const statusClass =
            stepNumber === current
              ? "active"
              : stepNumber < current
                ? "completed"
                : "";
          return <span key={stepNumber} className={`bar ${statusClass}`} />;
        })}
      </div>

      <span className="label" aria-current="step">
        {t("auth.stepIndicator", { current, total })}
      </span>
    </StepIndicatorWrapper>
  );
};

export default StepIndicator;