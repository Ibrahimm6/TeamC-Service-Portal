import { useEffect, useRef, useState } from "react";
import { useLocation } from "react-router-dom";
import { useTranslation } from "react-i18next";
import logo from "../../assets/brand/logo.svg";
import bellIcon from "../../assets/icons/UI/bell.svg";
import chevronDownIcon from "../../assets/icons/UI/chevron-down.svg";
import logoutIcon from "../../assets/icons/UI/logout.svg";
import userIcon from "../../assets/icons/UI/user.svg";
import { useIsAuthenticated, useStoredUser } from "../../helpers/authStorage";
import { successToaster } from "../../helpers/toaster";
import PathConstants from "../../routes/pathConstants";
import { logout } from "../../services/auth/auth.service";
import Avatar from "../common/avatar";
import CustomBtn from "../common/custom-btn";
import Icon from "../common/icon";
import TopBar from "../top-bar";
import {
  ActionsGroup,
  ChevronIcon,
  DropdownDivider,
  DropdownLink,
  DropdownLogoutButton,
  HeaderContent,
  HeaderWrapper,
  LogoImage,
  LogoLink,
  MainBar,
  NavItem,
  NavList,
  NotificationButton,
  UnreadDot,
  UserDropdown,
  UserMenuWrapper,
  UserName,
  UserPillButton,
} from "./styles";

const NAV_LINKS = [
  { key: "nav.home", path: PathConstants.HOME, end: true },
  { key: "nav.services", path: PathConstants.SERVICES },
  { key: "nav.myRequests", path: PathConstants.MY_REQUESTS },
  { key: "nav.about", path: PathConstants.ABOUT },
];

const getInitials = (fullName = "") => {
  const parts = fullName.trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return "";
  if (parts.length === 1) return parts[0].slice(0, 2);
  return `${parts[0][0]}${parts[1][0]}`;
};

const Header = ({ user = null, hasUnreadNotifications = false, onLogout }) => {
  const { pathname } = useLocation();
  const { t } = useTranslation();
  const authed = useIsAuthenticated();
  const storedUser = useStoredUser();
  const [openPath, setOpenPath] = useState(null);
  const [isLoggingOut, setIsLoggingOut] = useState(false);
  const menuRef = useRef(null);

  const isUserMenuOpen = openPath === pathname;
  const resolvedUser = user || (authed ? storedUser : null);
  const activeUser =
    authed || user
      ? {
          name:
            resolvedUser?.full_name || resolvedUser?.name || t("nav.profile"),
        }
      : null;

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (menuRef.current && !menuRef.current.contains(event.target)) {
        setOpenPath(null);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleLogoutClick = async () => {
    if (isLoggingOut) return;
    setIsLoggingOut(true);
    setOpenPath(null);

    try {
      const response = await logout();
      const message =
        response?.status === 200 && response?.data?.message
          ? response.data.message
          : t("auth.logout.successMessage");
      successToaster(message, { id: "logout-success" });
      onLogout?.();
    } finally {
      setIsLoggingOut(false);
    }
  };

  return (
    <HeaderWrapper>
      <TopBar />

      <MainBar>
        <HeaderContent className="container">
          <LogoLink to={PathConstants.HOME}>
            <LogoImage src={logo} alt={t("nav.brandAlt")} />
          </LogoLink>

          <NavList aria-label={t("nav.mainNavigation")}>
            {NAV_LINKS.map((link) => (
              <NavItem key={link.path} to={link.path} end={link.end}>
                {t(link.key)}
              </NavItem>
            ))}
          </NavList>

          <ActionsGroup>
            {activeUser ? (
              <>
                <NotificationButton
                  //to={PathConstants.NOTIFICATIONS}
                  aria-label={t("nav.notifications")}
                >
                  <Icon src={bellIcon} />
                  {hasUnreadNotifications && <UnreadDot />}
                </NotificationButton>

                <UserMenuWrapper ref={menuRef}>
                  <UserPillButton
                    type="button"
                    onClick={() =>
                      setOpenPath((prev) =>
                        prev === pathname ? null : pathname,
                      )
                    }
                    aria-expanded={isUserMenuOpen}
                    aria-haspopup="menu"
                  >
                    <Avatar initials={getInitials(activeUser.name)} size="S" />
                    <UserName>{activeUser.name}</UserName>
                    <ChevronIcon $isOpen={isUserMenuOpen}>
                      <Icon src={chevronDownIcon} />
                    </ChevronIcon>
                  </UserPillButton>

                  {isUserMenuOpen && (
                    <UserDropdown role="menu">
                      <DropdownLink to={PathConstants.PROFILE} role="menuitem">
                        <Icon src={userIcon} />
                        <span>{t("nav.profile")}</span>
                      </DropdownLink>

                      <DropdownDivider />

                      <DropdownLogoutButton
                        type="button"
                        onClick={handleLogoutClick}
                        disabled={isLoggingOut}
                        role="menuitem"
                      >
                        <Icon src={logoutIcon} />
                        <span>{t("nav.logout")}</span>
                      </DropdownLogoutButton>
                    </UserDropdown>
                  )}
                </UserMenuWrapper>
              </>
            ) : (
              <CustomBtn to={PathConstants.LOGIN} variant="primary">
                {t("nav.login")}
              </CustomBtn>
            )}
          </ActionsGroup>
        </HeaderContent>
      </MainBar>
    </HeaderWrapper>
  );
};

export default Header;
