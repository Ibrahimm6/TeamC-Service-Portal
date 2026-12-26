import { Link } from "react-router-dom";
import alertIcon from "../../../assets/icons/UI/alert.svg";
import Icon from "../../common/icon";
import { AuthCardWrapper } from "./styles";

const AuthCard = ({
  topContent,
  icon,
  title,
  description,
  alertMessage,
  alertType = "danger",
  footer,
  footerText,
  footerLinkText,
  footerLinkTo,
  centered = false,
  maxWidth = "34rem",
  children,
}) => {
  const hasDefaultFooter = Boolean(
    footerText || (footerLinkText && footerLinkTo),
  );

  return (
    <AuthCardWrapper $centered={centered} $maxWidth={maxWidth}>
      {topContent && <div className="card-top">{topContent}</div>}

      {(icon || title || description) && (
        <div className="card-header">
          {icon && (
            <span className="card-icon" aria-hidden="true">
              {icon}
            </span>
          )}
          {title && <h1 className="title">{title}</h1>}
          {description && <p className="description">{description}</p>}
        </div>
      )}

      {alertMessage && (
        <div role="alert" className={`alert alert-${alertType}`}>
          <Icon src={alertIcon} size="1.125rem" className="alert-icon" />
          <bdi dir="auto" className="alert-text">
            {alertMessage}
          </bdi>
        </div>
      )}

      <div className="card-body">{children}</div>

      {footer ? (
        <div className="card-footer">{footer}</div>
      ) : (
        hasDefaultFooter && (
          <div className="card-footer">
            {footerText && <span>{footerText} </span>}
            {footerLinkText && footerLinkTo && (
              <Link to={footerLinkTo} className="footer-link">
                {footerLinkText}
              </Link>
            )}
          </div>
        )
      )}
    </AuthCardWrapper>
  );
};

export default AuthCard;
