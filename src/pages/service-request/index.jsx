import { useMemo, useRef, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { useTranslation } from "react-i18next";
import arrowRightIcon from "../../assets/icons/UI/arrow-right.svg";
import shieldIcon from "../../assets/icons/UI/shield.svg";
import AppTemplate from "../../component/app-template";
import Breadcrumb from "../../component/common/breadcrumb";
import CustomBtn from "../../component/common/custom-btn";
import Icon from "../../component/common/icon";
import AppModal from "../../component/common/modal";
import {
  RequestActionBar,
  RequestAttachments,
  RequestDetailsCard,
  SelectedServiceCard,
} from "../../component/service-request";
import { SERVICES } from "../../data/services";
import { errorToaster } from "../../helpers/toaster";
import PathConstants from "../../routes/pathConstants";
import { RequestForm, RequestSection, StatusSection } from "./styles";

const MAX_DETAILS_LENGTH = 1000;
const MAX_FILES = 5;
const MAX_FILE_SIZE_MB = 5;
const MAX_FILE_SIZE_BYTES = MAX_FILE_SIZE_MB * 1024 * 1024;
const ALLOWED_EXTENSIONS = ["pdf", "jpg", "jpeg", "png", "docx"];

const getFileExtension = (fileName = "") => {
  const parts = fileName.split(".");
  return parts.length > 1 ? parts.pop().toLowerCase() : "";
};

const ServiceRequestPage = () => {
  const { slug } = useParams();
  const navigate = useNavigate();
  const { t, i18n } = useTranslation();
  const lang = i18n.language?.startsWith("en") ? "en" : "ar";

  const [details, setDetails] = useState("");
  const [files, setFiles] = useState([]);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccessModalOpen, setIsSuccessModalOpen] = useState(false);
  const [isCancelModalOpen, setIsCancelModalOpen] = useState(false);
  const nextFileIdRef = useRef(1);

  const service = useMemo(
    () => SERVICES.find((item) => item.slug === slug),
    [slug],
  );

  const handleAddFiles = (fileList) => {
    let acceptedCount = files.filter((item) => item.status !== "error").length;

    const incoming = Array.from(fileList).map((file) => {
      const id = nextFileIdRef.current++;
      const ext = getFileExtension(file.name);
      const format = ext ? ext.toUpperCase() : "FILE";

      if (!ALLOWED_EXTENSIONS.includes(ext)) {
        return {
          id,
          file,
          name: file.name,
          size: file.size,
          format,
          status: "error",
          errorKey: "serviceRequest.attachments.errors.invalidType",
        };
      }

      if (file.size > MAX_FILE_SIZE_BYTES) {
        return {
          id,
          file,
          name: file.name,
          size: file.size,
          format,
          status: "error",
          errorKey: "serviceRequest.attachments.errors.tooLarge",
          errorParams: { max: MAX_FILE_SIZE_MB },
        };
      }

      if (acceptedCount >= MAX_FILES) {
        return {
          id,
          file,
          name: file.name,
          size: file.size,
          format,
          status: "error",
          errorKey: "serviceRequest.attachments.errors.maxFiles",
          errorParams: { max: MAX_FILES },
        };
      }

      acceptedCount += 1;

      return {
        id,
        file,
        name: file.name,
        size: file.size,
        format,
        status: "ready",
      };
    });

    setFiles((prev) => [...prev, ...incoming]);
  };

  const handleRemoveFile = (fileId) => {
    setFiles((prev) => prev.filter((item) => item.id !== fileId));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    const hasInvalidFiles = files.some((item) => item.status === "error");
    if (hasInvalidFiles) {
      errorToaster(t("serviceRequest.errors.removeInvalidFiles"), {
        id: "service-request-invalid-files",
      });
      return;
    }

    const hasUploading = files.some((item) => item.status === "uploading");
    if (hasUploading || isSubmitting) return;

    setIsSubmitting(true);

    try {
      // TODO: integrate create service request endpoint (FormData: serviceId, details, files)
      await new Promise((resolve) => setTimeout(resolve, 600));
      setIsSuccessModalOpen(true);
    } catch {
      errorToaster(t("serviceRequest.errors.generic"), {
        id: "service-request-generic-error",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  if (!service || service.isActive === false) {
    const isInactive = Boolean(service);
    const statusKey = isInactive ? "unavailable" : "notFound";

    return (
      <AppTemplate
        pageTitle={`serviceRequest.${statusKey}.pageTitle`}
        pageDescription={`serviceRequest.${statusKey}.description`}
      >
        <StatusSection>
          <div className="container">
            <div className="status-box">
              <h1>{t(`serviceRequest.${statusKey}.title`)}</h1>
              <p>{t(`serviceRequest.${statusKey}.description`)}</p>
              <CustomBtn to={PathConstants.SERVICES} variant="primary">
                <span>{t("serviceRequest.backToServices")}</span>
                <span className="arrow" aria-hidden="true">
                  <Icon src={arrowRightIcon} />
                </span>
              </CustomBtn>
            </div>
          </div>
        </StatusSection>
      </AppTemplate>
    );
  }

  const detailsPath = PathConstants.SERVICE_DETAILS.replace(
    ":slug",
    service.slug,
  );

  const breadcrumbItems = [
    { label: t("nav.home"), to: PathConstants.HOME },
    { label: t("nav.services"), to: PathConstants.SERVICES },
    { label: service.title[lang], to: detailsPath },
    { label: t("serviceRequest.breadcrumbCurrent") },
  ];

  const validFilesCount = files.filter(
    (item) => item.status === "ready",
  ).length;
  const hasUploading = files.some((item) => item.status === "uploading");
  const hasUnsavedChanges = details.trim().length > 0 || files.length > 0;

  const handleCancelClick = () => {
    if (hasUnsavedChanges) {
      setIsCancelModalOpen(true);
      return;
    }
    navigate(detailsPath);
  };

  const handleConfirmCancel = () => {
    setIsCancelModalOpen(false);
    navigate(detailsPath);
  };

  const handleGoToServices = () => {
    setIsSuccessModalOpen(false);
    navigate(PathConstants.SERVICES, { replace: true });
  };

  const handleGoToHome = () => {
    setIsSuccessModalOpen(false);
    navigate(PathConstants.HOME, { replace: true });
  };

  return (
    <AppTemplate
      pageTitle="serviceRequest.pageTitle"
      pageDescription="serviceRequest.pageDescription"
    >
      <RequestForm onSubmit={handleSubmit} noValidate>
        <RequestSection>
          <div className="form-container">
            <header className="page-header">
              <Breadcrumb
                items={breadcrumbItems}
                ariaLabel={t("serviceRequest.breadcrumbLabel")}
              />
              <h1 className="page-title">{t("serviceRequest.title")}</h1>
              <p className="page-subtitle">{t("serviceRequest.subtitle")}</p>
            </header>

            <div className="cards-stack">
              <SelectedServiceCard service={service} disabled={isSubmitting} />

              <RequestDetailsCard
                value={details}
                onChange={setDetails}
                maxLength={MAX_DETAILS_LENGTH}
                disabled={isSubmitting}
              />

              <RequestAttachments
                files={files}
                onAddFiles={handleAddFiles}
                onRemoveFile={handleRemoveFile}
                maxFiles={MAX_FILES}
                maxSizeMb={MAX_FILE_SIZE_MB}
                disabled={isSubmitting}
              />
            </div>

            <p className="privacy-note">
              <Icon src={shieldIcon} className="shield-icon" />
              <span>{t("serviceRequest.privacyNote")}</span>
            </p>
          </div>
        </RequestSection>

        <RequestActionBar
          filesCount={validFilesCount}
          cancelTo={detailsPath}
          onCancel={handleCancelClick}
          isSubmitting={isSubmitting}
          disabled={hasUploading}
        />
      </RequestForm>

      <AppModal
        isOpen={isSuccessModalOpen}
        variant="success"
        title={t("serviceRequest.successModal.title")}
        description={t("serviceRequest.successModal.description", {
          service: service.title[lang],
        })}
        // TODO: once PathConstants.MY_REQUESTS is implemented, make it the primary action
        confirmLabel={t("serviceRequest.successModal.backToServices")}
        onConfirm={handleGoToServices}
        cancelLabel={t("serviceRequest.successModal.backToHome")}
        onCancel={handleGoToHome}
        closeOnBackdrop={false}
        closeOnEsc={false}
        showCloseButton={false}
      />

      <AppModal
        isOpen={isCancelModalOpen}
        onClose={() => setIsCancelModalOpen(false)}
        variant="danger"
        title={t("serviceRequest.cancelModal.title")}
        description={t("serviceRequest.cancelModal.description")}
        confirmLabel={t("serviceRequest.cancelModal.confirm")}
        onConfirm={handleConfirmCancel}
        cancelLabel={t("serviceRequest.cancelModal.keepEditing")}
        onCancel={() => setIsCancelModalOpen(false)}
      />
    </AppTemplate>
  );
};

export default ServiceRequestPage;
