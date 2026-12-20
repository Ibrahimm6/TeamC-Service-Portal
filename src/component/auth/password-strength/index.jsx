import { useTranslation } from "react-i18next";
import { getPasswordStrength } from "../../../validations/auth";
import { PasswordStrengthWrapper } from "./styles";

const PasswordStrength = ({ password = "" }) => {
  const { t } = useTranslation();
  const { score, levelKey, color } = getPasswordStrength(password);

  const isVisible = Boolean(password && levelKey);
  return (
    <PasswordStrengthWrapper
      $color={color}
      $visible={isVisible}
      aria-hidden={!isVisible || undefined}
      aria-live={isVisible ? "polite" : undefined}
    >
      <span className="label">{isVisible ? t(levelKey) : ""}</span>

      <div className="bars" aria-hidden="true">
        {Array.from({ length: 4 }, (_, index) => (
          <span
            key={index}
            className={`bar ${index < score ? "filled" : ""}`}
          />
        ))}
      </div>
    </PasswordStrengthWrapper>
  );
};

export default PasswordStrength;
