import { StyledButton, StyledLink } from "./styles";

const CustomBtn = ({
  children,
  to,
  type = "button",
  variant = "primary",
  size = "medium",
  fullWidth = false,
  disabled = false,
  loading = false,
  onClick,
  ...props
}) => {
  const isDisabled = disabled || loading;

  const content = (
    <>
      {loading && <span className="btn-spinner" aria-hidden="true" />}
      {children}
    </>
  );

  if (to) {
    return (
      <StyledLink
        to={to}
        $variant={variant}
        $size={size}
        $fullWidth={fullWidth}
        aria-disabled={isDisabled || undefined}
        aria-busy={loading || undefined}
        tabIndex={isDisabled ? -1 : undefined}
        onClick={(event) => {
          if (isDisabled) {
            event.preventDefault();
            return;
          }
          onClick?.(event);
        }}
        {...props}
      >
        {content}
      </StyledLink>
    );
  }

  return (
    <StyledButton
      type={type}
      $variant={variant}
      $size={size}
      $fullWidth={fullWidth}
      disabled={isDisabled}
      aria-busy={loading || undefined}
      onClick={onClick}
      {...props}
    >
      {content}
    </StyledButton>
  );
};

export default CustomBtn;