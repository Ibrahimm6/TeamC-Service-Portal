import { useRef } from "react";
import { useTranslation } from "react-i18next";
import { OtpWrapper } from "./styles";

const OtpInput = ({
  id,
  name,
  value = "",
  onChange,
  onBlur,
  length = 6,
  error = false,
  disabled = false,
}) => {
  const { t } = useTranslation();
  const inputsRef = useRef([]);

  const digits = Array.from({ length }, (_, index) => {
    const char = value[index] || "";
    return /\d/.test(char) ? char : "";
  });

  const emitChange = (nextDigits) => {
    const nextValue = nextDigits
      .map((digit) => digit || " ")
      .join("")
      .trimEnd();
    onChange?.(nextValue);
  };

  const focusInput = (index) => {
    const clampedIndex = Math.max(0, Math.min(index, length - 1));
    inputsRef.current[clampedIndex]?.focus();
  };

  const handleChange = (index, event) => {
    const cleaned = event.target.value.replace(/\D/g, "");

    if (!cleaned) {
      const nextDigits = [...digits];
      nextDigits[index] = "";
      emitChange(nextDigits);
      return;
    }

    if (cleaned.length === length) {
      emitChange(cleaned.slice(0, length).split(""));
      focusInput(length - 1);
      return;
    }

    const nextDigits = [...digits];
    nextDigits[index] = cleaned.slice(-1);
    emitChange(nextDigits);

    if (index < length - 1) {
      focusInput(index + 1);
    }
  };

  const handleKeyDown = (index, event) => {
    if (event.key === "Backspace") {
      if (digits[index]) {
        event.preventDefault();
        const nextDigits = [...digits];
        nextDigits[index] = "";
        emitChange(nextDigits);
      } else if (index > 0) {
        event.preventDefault();
        const nextDigits = [...digits];
        nextDigits[index - 1] = "";
        emitChange(nextDigits);
        focusInput(index - 1);
      }
      return;
    }

    if (event.key === "ArrowLeft" && index > 0) {
      event.preventDefault();
      focusInput(index - 1);
    }

    if (event.key === "ArrowRight" && index < length - 1) {
      event.preventDefault();
      focusInput(index + 1);
    }
  };

  const handlePaste = (event) => {
    if (disabled) return;
    event.preventDefault();

    const pastedDigits = event.clipboardData
      .getData("text")
      .replace(/\D/g, "")
      .slice(0, length);

    if (!pastedDigits) return;

    const nextDigits = Array.from(
      { length },
      (_, index) => pastedDigits[index] || ""
    );
    emitChange(nextDigits);
    focusInput(Math.min(pastedDigits.length, length - 1));
  };

  const handleBlur = (event) => {
    if (!event.currentTarget.contains(event.relatedTarget)) {
      onBlur?.(event);
    }
  };

  return (
    <OtpWrapper dir="ltr" $error={error} onBlur={handleBlur}>
      {digits.map((digit, index) => (
        <input
          key={index}
          ref={(el) => {
            inputsRef.current[index] = el;
          }}
          id={index === 0 ? id : undefined}
          name={index === 0 ? name : undefined}
          type="text"
          inputMode="numeric"
          autoComplete={index === 0 ? "one-time-code" : "off"}
          aria-label={t("auth.otpDigitLabel", { index: index + 1 })}
          aria-invalid={error || undefined}
          className={digit ? "filled" : undefined}
          value={digit}
          disabled={disabled}
          onChange={(event) => handleChange(index, event)}
          onKeyDown={(event) => handleKeyDown(index, event)}
          onPaste={handlePaste}
          onFocus={(event) => event.target.select()}
        />
      ))}
    </OtpWrapper>
  );
};

export default OtpInput;