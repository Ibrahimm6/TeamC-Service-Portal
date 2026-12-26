import { useState } from "react";
import { useTranslation } from "react-i18next";
import eyeIcon from "../../../assets/icons/UI/eye.svg";
import eyeOffIcon from "../../../assets/icons/UI/eye-off.svg";
import Icon from "../icon";
import { FormInputWrapper } from "./styles";

const FormInput = ({
  id,
  name,
  label,
  type = "text",
  value,
  onChange,
  onBlur,
  placeholder,
  icon,
  helperText,
  error,
  disabled = false,
  autoComplete,
  dir,
  ...props
}) => {
  const { t } = useTranslation();
  const [showPassword, setShowPassword] = useState(false);

  const isPassword = type === "password";
  const resolvedType = isPassword && showPassword ? "text" : type;
  const inputId = id || name;
  const errorId = `${inputId}-error`;
  const helperId = `${inputId}-helper`;
  const describedBy = error ? errorId : helperText ? helperId : undefined;

  const fieldClasses = [
    "input-field",
    error ? "has-error" : "",
    disabled ? "is-disabled" : "",
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <FormInputWrapper>
      {label && (
        <label htmlFor={inputId} className="field-label">
          {label}
        </label>
      )}

      <div className={fieldClasses}>
        {icon && (
          <span className="field-icon" aria-hidden="true">
            {typeof icon === "string" ? (
              <Icon src={icon} size="1.125rem" />
            ) : (
              icon
            )}
          </span>
        )}

        <input
          id={inputId}
          name={name}
          type={resolvedType}
          value={value}
          onChange={onChange}
          onBlur={onBlur}
          placeholder={placeholder}
          disabled={disabled}
          autoComplete={autoComplete}
          dir={dir}
          aria-invalid={Boolean(error) || undefined}
          aria-describedby={describedBy}
          className="field-control"
          {...props}
        />

        {isPassword && (
          <button
            type="button"
            className="toggle-password"
            disabled={disabled}
            aria-label={
              showPassword ? t("auth.hidePassword") : t("auth.showPassword")
            }
            onClick={() => setShowPassword((prev) => !prev)}
          >
            {showPassword ? <Icon src={eyeOffIcon} /> : <Icon src={eyeIcon} />}
          </button>
        )}
      </div>

      <div className="field-message">
        {error ? (
          <p id={errorId} className="error-message" role="alert">
            <bdi dir="auto">{error}</bdi>
          </p>
        ) : (
          helperText && (
            <p id={helperId} className="helper-text">
              {helperText}
            </p>
          )
        )}
      </div>
    </FormInputWrapper>
  );
};

export default FormInput;
