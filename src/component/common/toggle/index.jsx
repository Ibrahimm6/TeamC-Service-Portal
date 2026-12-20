import { ToggleWrapper } from "./styles";

const Toggle = ({ checked = false, onChange, disabled = false, ...props }) => (
  <ToggleWrapper
    type="button"
    role="switch"
    aria-checked={checked}
    $checked={checked}
    disabled={disabled}
    onClick={() => onChange?.(!checked)}
    {...props}
  />
);

export default Toggle;