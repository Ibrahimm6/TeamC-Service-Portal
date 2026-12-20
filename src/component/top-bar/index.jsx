import { useTranslation } from "react-i18next";
import globeIcon from "../../assets/icons/UI/globe.svg";
import mailIcon from "../../assets/icons/UI/mail.svg";
import phoneIcon from "../../assets/icons/UI/phone.svg";
import Icon from "../common/icon";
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
            <Icon src={phoneIcon} className="icon" />
          </ContactLink>

          <ContactLink href={`mailto:${CONTACT_EMAIL}`}>
            <LtrText>{CONTACT_EMAIL}</LtrText>
            <Icon src={mailIcon} className="icon" />
          </ContactLink>
        </ContactGroup>

        <LanguageButton
          type="button"
          onClick={handleToggleLanguage}
          aria-label={t("topBar.switchLanguage")}
        >
          <span>{t("topBar.switchLanguage")}</span>
          <Icon src={globeIcon} className="icon" />
        </LanguageButton>
      </TopBarContent>
    </TopBarWrapper>
  );
};

export default TopBar;
