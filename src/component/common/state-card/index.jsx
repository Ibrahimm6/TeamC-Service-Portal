import { useId } from "react";
import Icon from "../icon";
import { CardWrapper } from "./styles";

const StateCard = ({
  icon,
  iconSize = "1.5rem",
  variant = "default",
  title,
  description,
  action = null,
  headingAs: Heading = "h2",
  showMotif = true,
  className,
  ...props
}) => {
  const titleId = useId();

  return (
    <CardWrapper
      $variant={variant}
      aria-labelledby={title ? titleId : undefined}
      className={className}
      {...props}
    >
      {showMotif && <span className="motif" aria-hidden="true" />}

      {icon && (
        <span className="icon-badge" aria-hidden="true">
          {typeof icon === "string" ? (
            <Icon src={icon} size={iconSize} />
          ) : (
            icon
          )}
        </span>
      )}

      {title && (
        <Heading id={titleId} className="title">
          {title}
        </Heading>
      )}

      {description && <p className="description">{description}</p>}

      {action && <div className="action">{action}</div>}
    </CardWrapper>
  );
};

export default StateCard;
