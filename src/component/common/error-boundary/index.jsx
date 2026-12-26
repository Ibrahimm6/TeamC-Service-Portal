import { Component } from "react";
import { useTranslation } from "react-i18next";
import alertIcon from "../../../assets/icons/UI/alert.svg";
import refreshIcon from "../../../assets/icons/UI/refresh.svg";
import wifiOffIcon from "../../../assets/icons/UI/wifi-off.svg";
import CustomBtn from "../custom-btn";
import Icon from "../icon";
import StateCard from "../state-card";
import { FallbackWrapper } from "./styles";

const isChunkLoadError = (error) => {
  if (!error) return false;
  if (error.name === "ChunkLoadError") return true;
  const message = error.message || "";
  return /dynamically imported module|loading chunk|failed to fetch/i.test(
    message,
  );
};

const ErrorFallback = ({ isConnectionError, onRetry }) => {
  const { t } = useTranslation();

  return (
    <FallbackWrapper>
      <StateCard
        role="alert"
        variant="danger"
        headingAs="h1"
        icon={isConnectionError ? wifiOffIcon : alertIcon}
        title={t("common.errorBoundary.title")}
        description={t("common.errorBoundary.description")}
        className="fallback-card"
        action={
          <CustomBtn type="button" variant="secondary" onClick={onRetry}>
            <span>{t("common.errorBoundary.reload")}</span>
            <Icon src={refreshIcon} size="1rem" />
          </CustomBtn>
        }
      />
    </FallbackWrapper>
  );
};

class ErrorBoundaryInner extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, error };
  }

  componentDidUpdate(prevProps) {
    if (this.state.hasError && prevProps.resetKey !== this.props.resetKey) {
      this.setState({ hasError: false, error: null });
    }
  }

  handleRetry = () => {
    const isOffline =
      typeof navigator !== "undefined" && navigator.onLine === false;

    if (isOffline) return;
    // React.lazy caches rejected imports, so chunk failures need a full reload
    if (isChunkLoadError(this.state.error)) {
      window.location.reload();
      return;
    }

    this.setState({ hasError: false, error: null });
  };

  render() {
    if (this.state.hasError) {
      const isOffline =
        typeof navigator !== "undefined" && navigator.onLine === false;
      const isConnectionError = isChunkLoadError(this.state.error) || isOffline;

      return (
        <ErrorFallback
          isConnectionError={isConnectionError}
          onRetry={this.handleRetry}
        />
      );
    }

    return this.props.children;
  }
}

const ErrorBoundary = ({ children, resetKey }) => (
  <ErrorBoundaryInner resetKey={resetKey}>{children}</ErrorBoundaryInner>
);

export default ErrorBoundary;
