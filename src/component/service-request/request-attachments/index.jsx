import { useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import uploadIcon from "../../../assets/icons/UI/upload.svg";
import CustomBtn from "../../common/custom-btn";
import FileChip from "../../common/file-chip";
import Icon from "../../common/icon";
import { AttachmentsCardWrapper } from "./styles";

const ACCEPTED_FILES = ".pdf,.jpg,.jpeg,.png,.docx";

const formatFileSize = (bytes, t) => {
  if (bytes < 1024 * 1024) {
    const kb = Math.max(1, Math.round(bytes / 1024));
    return t("serviceRequest.attachments.sizeKb", { size: kb });
  }
  const mb = (bytes / (1024 * 1024)).toFixed(1);
  return t("serviceRequest.attachments.sizeMb", { size: mb });
};

const RequestAttachments = ({
  files,
  onAddFiles,
  onRemoveFile,
  maxFiles = 5,
  maxSizeMb = 5,
  disabled = false,
}) => {
  const { t } = useTranslation();
  const inputRef = useRef(null);
  const [isDragging, setIsDragging] = useState(false);

  const openFilePicker = () => {
    if (!disabled) {
      inputRef.current?.click();
    }
  };

  const handleDropzoneKeyDown = (event) => {
    if (event.target !== event.currentTarget) return;
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      openFilePicker();
    }
  };

  const handleDragOver = (event) => {
    event.preventDefault();
    if (!disabled) setIsDragging(true);
  };

  const handleDragLeave = (event) => {
    if (!event.currentTarget.contains(event.relatedTarget)) {
      setIsDragging(false);
    }
  };

  const handleDrop = (event) => {
    event.preventDefault();
    setIsDragging(false);
    if (disabled || !event.dataTransfer.files?.length) return;
    onAddFiles(event.dataTransfer.files);
  };

  const handleFileChange = (event) => {
    if (event.target.files?.length) {
      onAddFiles(event.target.files);
    }
    event.target.value = "";
  };

  const getChipMeta = (item) => {
    if (item.status === "error") {
      return t(item.errorKey, item.errorParams);
    }
    if (item.status === "uploading") {
      return t("serviceRequest.attachments.uploading", {
        progress: item.progress || 0,
      });
    }
    return formatFileSize(item.size, t);
  };

  return (
    <AttachmentsCardWrapper aria-labelledby="request-attachments-heading">
      <div className="card-header">
        <span className="step-number" aria-hidden="true">
          3
        </span>
        <h2 id="request-attachments-heading" className="card-title">
          {t("serviceRequest.attachments.title")}
        </h2>
        <span className="optional-badge">{t("serviceRequest.optional")}</span>
      </div>

      <input
        ref={inputRef}
        type="file"
        className="file-input"
        accept={ACCEPTED_FILES}
        multiple
        onChange={handleFileChange}
        disabled={disabled}
        aria-label={t("serviceRequest.attachments.browse")}
      />

      <div
        role="button"
        tabIndex={disabled ? -1 : 0}
        aria-disabled={disabled || undefined}
        aria-label={t("serviceRequest.attachments.browse")}
        className={`dropzone ${isDragging ? "is-dragging" : ""} ${
          disabled ? "is-disabled" : ""
        }`}
        onClick={openFilePicker}
        onKeyDown={handleDropzoneKeyDown}
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
      >
        <div className="dropzone-main">
          <span className="upload-badge" aria-hidden="true">
            <Icon src={uploadIcon} size="1.4rem" />
          </span>

          <div className="dropzone-text">
            <p className="dropzone-title">
              {t("serviceRequest.attachments.dropTitle")}
            </p>
            <p className="dropzone-hint">
              {t("serviceRequest.attachments.dropHint", {
                maxSize: maxSizeMb,
                maxFiles,
              })}
            </p>
          </div>
        </div>

        <CustomBtn
          type="button"
          variant="secondary"
          disabled={disabled}
          onClick={(event) => {
            event.stopPropagation();
            openFilePicker();
          }}
        >
          {t("serviceRequest.attachments.browse")}
        </CustomBtn>
      </div>

      {files.length > 0 && (
        <div className="files-list">
          {files.map((item) => (
            <FileChip
              key={item.id}
              name={item.name}
              format={item.format}
              variant={item.status === "ready" ? "default" : item.status}
              progress={item.progress}
              meta={getChipMeta(item)}
              disabled={disabled}
              onRemove={() => onRemoveFile(item.id)}
            />
          ))}
        </div>
      )}
    </AttachmentsCardWrapper>
  );
};

export default RequestAttachments;
