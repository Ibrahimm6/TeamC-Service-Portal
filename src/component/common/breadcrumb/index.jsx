import { Link } from "react-router-dom";
import { BreadcrumbNav } from "./styles";

const Breadcrumb = ({ items, ariaLabel, variant = "light" }) => {
  return (
    <BreadcrumbNav aria-label={ariaLabel} $variant={variant}>
      <ol>
        {items.map((item, index) => {
          const isLast = index === items.length - 1;

          return (
            <li key={item.to || item.label}>
              {isLast ? (
                <span className="current" aria-current="page">
                  {item.label}
                </span>
              ) : (
                <>
                  <Link to={item.to}>{item.label}</Link>
                  <span className="separator" aria-hidden="true">
                    ›
                  </span>
                </>
              )}
            </li>
          );
        })}
      </ol>
    </BreadcrumbNav>
  );
};

export default Breadcrumb;