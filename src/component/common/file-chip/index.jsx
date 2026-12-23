import { useTranslation } from "react-i18next";
import downloadIcon from "../../../assets/icons/UI/download.svg";
import xIcon from "../../../assets/icons/UI/x.svg";
import Icon from "../icon";
import { ChipWrapper } from "./styles";

const FileChip = ({
  name,
  meta,
  format = "FILE",
  variant = "default",
  progress = 0,
  downloadUrl,
  onRemove,
  disabled = false,
}) => {
  const { t } = useTranslation();
  const isError = variant === "error";
  const isUploading = variant === "uploading";
  const isDownload = variant === "download";
  const clampedProgress = Math.min(100, Math.max(0, progress));

  return (
    <ChipWrapper $variant={variant} role={isError ? "alert" : undefined}>
      <div className="file-main">
        <span className="format-badge" aria-hidden="true">
          {format}
        </span>

        <div className="file-info">
          <span className="file-name" dir="auto" title={name}>
            {name}
          </span>

          {meta && <span className="file-meta">{meta}</span>}

          {isUploading && (
            <div
              className="progress-track"
              role="progressbar"
              aria-valuenow={clampedProgress}
              aria-valuemin={0}
              aria-valuemax={100}
            >
              <span
                className="progress-fill"
                style={{ width: `${clampedProgress}%` }}
              />
            </div>
          )}
        </div>
      </div>

      {isDownload && downloadUrl && (
        <a
          href={downloadUrl}
          download={name}
          className="action-btn download"
          aria-label={t("fileChip.download", { name })}
        >
          <Icon src={downloadIcon} size="1rem" />
        </a>
      )}

      {!isDownload && onRemove && (
        <button
          type="button"
          className="action-btn remove"
          onClick={onRemove}
          disabled={disabled}
          aria-label={t("fileChip.remove", { name })}
        >
          <Icon src={xIcon} size="0.95rem" />
        </button>
      )}
    </ChipWrapper>
  );
};

export default FileChip;
