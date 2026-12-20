import { IconMask } from "./styles";

const Icon = ({ src, size = "1em", className, style, ...props }) => (
  <IconMask
    aria-hidden="true"
    className={className}
    $size={size}
    style={{ ...style, "--icon-url": `url("${src}")` }}
    {...props}
  />
);

export default Icon;
