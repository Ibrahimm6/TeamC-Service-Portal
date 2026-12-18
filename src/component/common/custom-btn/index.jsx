import { useTranslation } from "react-i18next";
import { StyledButton, StyledLink } from "./styles";

const CustomBtn = ({
  text,
  children,
  to,
  type = "button",
  variant = "primary",
  fullWidth = false,
  disabled = false,
  onClick,
  ...rest
}) => {
  const { t } = useTranslation();
  const content = text ? t(text) : children;

  if (to) {
    return (
      <StyledLink to={to} $variant={variant} $fullWidth={fullWidth} {...rest}>
        {content}
      </StyledLink>
    );
  }

  return (
    <StyledButton
      type={type}
      disabled={disabled}
      onClick={onClick}
      $variant={variant}
      $fullWidth={fullWidth}
      {...rest}
    >
      {content}
    </StyledButton>
  );
};

export default CustomBtn;