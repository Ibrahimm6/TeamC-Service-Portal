import { useEffect, useRef, useState } from "react";
import { useLocation } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { FiBell, FiChevronDown, FiLogOut, FiUser } from "react-icons/fi";
import logo from "../../assets/brand/logo.svg";
import PathConstants from "../../routes/pathConstants";
import CustomBtn from "../common/custom-btn";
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
  UserAvatar,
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

const Header = ({
  user = null,
  hasUnreadNotifications = false,
  onLogout,
}) => {
  const [isUserMenuOpen, setIsUserMenuOpen] = useState(false);
  const menuRef = useRef(null);
  const { pathname } = useLocation();
  const { t } = useTranslation();

  useEffect(() => {
    setIsUserMenuOpen(false);
  }, [pathname]);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (menuRef.current && !menuRef.current.contains(event.target)) {
        setIsUserMenuOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleLogoutClick = () => {
    setIsUserMenuOpen(false);
    if (onLogout) {
      onLogout();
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
            {user ? (
              <>
                <NotificationButton
                  to={PathConstants.NOTIFICATIONS}
                  aria-label={t("nav.notifications")}
                >
                  <FiBell aria-hidden="true" />
                  {hasUnreadNotifications && <UnreadDot />}
                </NotificationButton>

                <UserMenuWrapper ref={menuRef}>
                  <UserPillButton
                    type="button"
                    onClick={() => setIsUserMenuOpen((prev) => !prev)}
                    aria-expanded={isUserMenuOpen}
                    aria-haspopup="menu"
                  >
                    <UserAvatar>{getInitials(user.name)}</UserAvatar>
                    <UserName>{user.name}</UserName>
                    <ChevronIcon $isOpen={isUserMenuOpen}>
                      <FiChevronDown aria-hidden="true" />
                    </ChevronIcon>
                  </UserPillButton>

                  {isUserMenuOpen && (
                    <UserDropdown role="menu">
                      <DropdownLink to={PathConstants.PROFILE} role="menuitem">
                        <FiUser aria-hidden="true" />
                        <span>{t("nav.profile")}</span>
                      </DropdownLink>

                      <DropdownDivider />

                      <DropdownLogoutButton
                        type="button"
                        onClick={handleLogoutClick}
                        role="menuitem"
                      >
                        <FiLogOut aria-hidden="true" />
                        <span>{t("nav.logout")}</span>
                      </DropdownLogoutButton>
                    </UserDropdown>
                  )}
                </UserMenuWrapper>
              </>
            ) : (
              <>
                <CustomBtn
                  to={PathConstants.LOGIN}
                  variant="ghost"
                  text="nav.login"
                />
                <CustomBtn
                  to={PathConstants.REGISTER}
                  variant="primary"
                  text="nav.register"
                />
              </>
            )}
          </ActionsGroup>
        </HeaderContent>
      </MainBar>
    </HeaderWrapper>
  );
};

export default Header;