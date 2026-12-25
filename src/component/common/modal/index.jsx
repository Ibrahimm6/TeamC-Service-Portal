import { useEffect, useId, useRef } from "react";
import { createPortal } from "react-dom";
import { useTranslation } from "react-i18next";
import alertIcon from "../../../assets/icons/UI/alert.svg";
import checkCircleIcon from "../../../assets/icons/UI/check-circle.svg";
import xIcon from "../../../assets/icons/UI/x.svg";
import CustomBtn from "../custom-btn";
import Icon from "../icon";
import { ModalBackdrop, ModalDialog } from "./styles";

const VARIANT_CONFIG = {
  confirm: {
    icon: alertIcon,
    confirmVariant: "primary",
  },
  danger: {
    icon: alertIcon,
    confirmVariant: "danger",
  },
  success: {
    icon: checkCircleIcon,
    confirmVariant: "primary",
  },
};

const AppModal = ({
  isOpen,
  onClose,
  variant = "confirm",
  icon,
  title,
  description,
  children,
  confirmLabel,
  confirmTo,
  confirmVariant,
  onConfirm,
  cancelLabel,
  cancelTo,
  cancelVariant = "outline",
  onCancel,
  actions,
  loading = false,
  closeOnBackdrop = true,
  closeOnEsc = true,
  showCloseButton = true,
  closeLabel,
  maxWidth = "29rem",
}) => {
  const { t, i18n } = useTranslation();
  const titleId = useId();
  const descriptionId = useId();
  const dialogRef = useRef(null);

  useEffect(() => {
    if (!isOpen) return undefined;

    const previousOverflow = document.body.style.overflow;
    const previouslyFocused =
      document.activeElement instanceof HTMLElement
        ? document.activeElement
        : null;

    document.body.style.overflow = "hidden";
    dialogRef.current?.focus();

    return () => {
      document.body.style.overflow = previousOverflow;
      previouslyFocused?.focus();
    };
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen || !closeOnEsc || loading) return undefined;

    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        onClose?.();
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, closeOnEsc, loading, onClose]);

  if (!isOpen) return null;

  const config = VARIANT_CONFIG[variant] || VARIANT_CONFIG.confirm;
  const resolvedConfirmVariant = confirmVariant || config.confirmVariant;
  const resolvedIcon = icon === undefined ? config.icon : icon;
  const resolvedCloseLabel =
    closeLabel ||
    t("common.closeModal", {
      defaultValue: i18n.language?.startsWith("en") ? "Close" : "إغلاق",
    });

  const handleBackdropClick = (event) => {
    if (event.target === event.currentTarget && closeOnBackdrop && !loading) {
      onClose?.();
    }
  };

  const handleCancel = (event) => {
    if (loading) return;
    if (onCancel) {
      onCancel(event);
      return;
    }
    onClose?.();
  };

  const hasDefaultActions = Boolean(confirmLabel || cancelLabel);

  return createPortal(
    <ModalBackdrop onClick={handleBackdropClick}>
      <ModalDialog
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby={title ? titleId : undefined}
        aria-describedby={description ? descriptionId : undefined}
        tabIndex={-1}
        $maxWidth={maxWidth}
        $variant={variant}
      >
        {showCloseButton && (
          <button
            type="button"
            className="close-btn"
            onClick={() => !loading && onClose?.()}
            disabled={loading}
            aria-label={resolvedCloseLabel}
          >
            <Icon src={xIcon} size="1.05rem" />
          </button>
        )}

        {resolvedIcon && (
          <span className="modal-icon" aria-hidden="true">
            {typeof resolvedIcon === "string" ? (
              <Icon src={resolvedIcon} size="1.75rem" />
            ) : (
              resolvedIcon
            )}
          </span>
        )}

        {title && (
          <h2 id={titleId} className="modal-title">
            {title}
          </h2>
        )}

        {description && (
          <p id={descriptionId} className="modal-description">
            {description}
          </p>
        )}

        {children && <div className="modal-body">{children}</div>}

        {(actions || hasDefaultActions) && (
          <div className="modal-actions">
            {actions || (
              <>
                {confirmLabel && (
                  <CustomBtn
                    to={confirmTo}
                    variant={resolvedConfirmVariant}
                    loading={loading}
                    onClick={onConfirm}
                  >
                    {confirmLabel}
                  </CustomBtn>
                )}

                {cancelLabel && (
                  <CustomBtn
                    to={cancelTo}
                    variant={cancelVariant}
                    disabled={loading}
                    onClick={handleCancel}
                  >
                    {cancelLabel}
                  </CustomBtn>
                )}
              </>
            )}
          </div>
        )}
      </ModalDialog>
    </ModalBackdrop>,
    document.body,
  );
};

export default AppModal;
