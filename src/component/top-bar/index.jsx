import { useTranslation } from "react-i18next";
import { FiGlobe, FiMail, FiPhone } from "react-icons/fi";
import {
  ContactGroup,
  ContactLink,
  LanguageButton,
  LtrText,
  TopBarContent,
  TopBarWrapper,
} from "./styles";

const PHONE_NUMBER = "+963 31 000 0000";
const PHONE_HREF = "tel:+963310000000";
const CONTACT_EMAIL = "info@aldandashi.org";

const TopBar = () => {
  const { t, i18n } = useTranslation();
  const isArabic = i18n.language?.startsWith("ar");

  const handleToggleLanguage = () => {
    i18n.changeLanguage(isArabic ? "en" : "ar");
  };

  return (
    <TopBarWrapper>
      <TopBarContent className="container">
        <ContactGroup>
          <ContactLink href={PHONE_HREF}>
            <LtrText>{PHONE_NUMBER}</LtrText>
            <FiPhone aria-hidden="true" />
          </ContactLink>

          <ContactLink href={`mailto:${CONTACT_EMAIL}`}>
            <LtrText>{CONTACT_EMAIL}</LtrText>
            <FiMail aria-hidden="true" />
          </ContactLink>
        </ContactGroup>

        <LanguageButton
          type="button"
          onClick={handleToggleLanguage}
          aria-label={t("topBar.switchLanguage")}
        >
          <span>{t("topBar.switchLanguage")}</span>
          <FiGlobe aria-hidden="true" />
        </LanguageButton>
      </TopBarContent>
    </TopBarWrapper>
  );
};

export default TopBar;