import { useEffect, useMemo, useState } from "react";
import { useFormik } from "formik";
import { useTranslation } from "react-i18next";
import { Link, useLocation, useNavigate } from "react-router-dom";
import clockIcon from "../../assets/icons/UI/clock.svg";
import mailIcon from "../../assets/icons/UI/mail.svg";
import AppTemplate from "../../component/app-template";
import { AuthCard } from "../../component/auth";
import CustomBtn from "../../component/common/custom-btn";
import FormInput from "../../component/common/form-input";
import Icon from "../../component/common/icon";
import OtpInput from "../../component/common/otp-input";
import { errorToaster, successToaster } from "../../helpers/toaster";
import PathConstants from "../../routes/pathConstants";
import { getVerifyEmailSchema } from "../../validations/auth";
import { AuthFooterActions, VerifyForm } from "./styles";

const RESEND_COOLDOWN = 60;

const formatTimer = (seconds) => {
  const mins = String(Math.floor(seconds / 60)).padStart(2, "0");
  const secs = String(seconds % 60).padStart(2, "0");
  return `${mins}:${secs}`;
};

const VerifyEmailPage = () => {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const location = useLocation();
  const stateEmail = location.state?.email || "";
  const requireEmail = !stateEmail;

  const [secondsLeft, setSecondsLeft] = useState(
    stateEmail ? RESEND_COOLDOWN : 0,
  );
  const [resendLoading, setResendLoading] = useState(false);

  const validationSchema = useMemo(
    () => getVerifyEmailSchema(t, requireEmail),
    [t, requireEmail],
  );

  useEffect(() => {
    if (secondsLeft <= 0) return undefined;
    const timer = setTimeout(() => setSecondsLeft((prev) => prev - 1), 1000);
    return () => clearTimeout(timer);
  }, [secondsLeft]);

  const formik = useFormik({
    initialValues: {
      email: stateEmail,
      code: "",
    },
    validationSchema,
    onSubmit: async (_values, { setSubmitting }) => {
      try {
        // TODO: integrate verify email endpoint later (show otp_invalid/expired/locked inline via setFieldError("code", ...))
        await new Promise((resolve) => setTimeout(resolve, 600));

        successToaster(t("auth.verifyEmail.successMessage"), {
          id: "verify-email-success",
        });
        navigate(PathConstants.LOGIN, { replace: true });
      } catch {
        errorToaster(t("auth.errors.generic"), {
          id: "auth-generic-error",
        });
      } finally {
        setSubmitting(false);
      }
    },
  });

  const handleResend = async () => {
    if (secondsLeft > 0 || resendLoading) return;

    if (requireEmail) {
      formik.setFieldTouched("email", true, false);
      const errors = await formik.validateForm();
      if (errors.email) return;
    }

    setResendLoading(true);

    try {
      // TODO: integrate resend OTP endpoint later (use warningToaster + sync secondsLeft on 429 resend_cooldown)
      await new Promise((resolve) => setTimeout(resolve, 600));
      setSecondsLeft(RESEND_COOLDOWN);
      successToaster(t("auth.verifyEmail.resendSuccess"), {
        id: "verify-email-resend-success",
      });
    } catch {
      errorToaster(t("auth.errors.generic"), {
        id: "auth-generic-error",
      });
    } finally {
      setResendLoading(false);
    }
  };

  const description = stateEmail ? (
    <>
      {t("auth.verifyEmail.description")}
      <br />
      <span dir="ltr">{stateEmail}</span>
    </>
  ) : (
    t("auth.verifyEmail.descriptionFallback")
  );

  const codeError = formik.touched.code && formik.errors.code;

  return (
    <AppTemplate
      pageTitle="auth.verifyEmail.pageTitle"
      pageDescription="auth.verifyEmail.pageDescription"
      navbar={false}
      footer={false}
    >
      <AuthCard
        centered
        icon={<img src={mailIcon} alt="" />}
        title={t("auth.verifyEmail.title")}
        description={description}
        footer={
          <AuthFooterActions>
            <button
              type="button"
              className="text-btn"
              disabled={secondsLeft > 0 || resendLoading || formik.isSubmitting}
              onClick={handleResend}
            >
              {resendLoading
                ? t("auth.verifyEmail.resending")
                : t("auth.verifyEmail.resend")}
            </button>
            <span className="separator" aria-hidden="true">
              ·
            </span>
            <Link to={PathConstants.REGISTER} className="footer-link">
              {t("auth.verifyEmail.changeEmail")}
            </Link>
          </AuthFooterActions>
        }
      >
        <VerifyForm onSubmit={formik.handleSubmit} noValidate>
          {requireEmail && (
            <FormInput
              name="email"
              type="email"
              dir="ltr"
              autoComplete="email"
              icon={mailIcon}
              label={t("auth.fields.email")}
              placeholder={t("auth.placeholders.email")}
              value={formik.values.email}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              error={formik.touched.email && formik.errors.email}
              disabled={formik.isSubmitting}
            />
          )}

          <div className="field-group">
            <OtpInput
              id="code"
              name="code"
              value={formik.values.code}
              onChange={(val) => formik.setFieldValue("code", val)}
              onBlur={() => formik.setFieldTouched("code", true)}
              error={Boolean(codeError)}
              disabled={formik.isSubmitting}
            />
            <div className="field-message">
              {codeError && (
                <p className="field-error centered" role="alert">
                  {codeError}
                </p>
              )}
            </div>
          </div>

          <div
            className={`countdown-row ${secondsLeft > 0 ? "" : "is-hidden"}`}
            aria-live="polite"
            aria-hidden={secondsLeft <= 0 || undefined}
          >
            <span>{t("auth.verifyEmail.resendAfter")}</span>
            <span className="countdown-badge">
              <Icon src={clockIcon} />
              <span>{formatTimer(secondsLeft)}</span>
            </span>
          </div>

          <CustomBtn
            type="submit"
            variant="primary"
            size="large"
            fullWidth
            loading={formik.isSubmitting}
          >
            {t("auth.verifyEmail.submit")}
          </CustomBtn>
        </VerifyForm>
      </AuthCard>
    </AppTemplate>
  );
};

export default VerifyEmailPage;
