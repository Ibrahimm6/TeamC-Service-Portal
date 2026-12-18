import { Link, NavLink } from "react-router-dom";
import styled from "styled-components";

export const HeaderWrapper = styled.header`
  position: sticky;
  top: 0;
  z-index: 100;
`;

export const MainBar = styled.div`
  background-color: var(--surface);
  border-bottom: 1px solid var(--border-color);
`;

export const HeaderContent = styled.div`
  display: grid;
  grid-template-columns: 1fr auto 1fr;
  align-items: center;
  gap: 1.5rem;
  min-height: 4.75rem;
  padding-block: 0.75rem;
`;

export const LogoLink = styled(Link)`
  justify-self: start;
  display: inline-flex;
  align-items: center;
`;

export const LogoImage = styled.img`
  height: 3rem;
  width: auto;
  object-fit: contain;
`;

export const NavList = styled.nav`
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 2.25rem;
`;

export const NavItem = styled(NavLink)`
  position: relative;
  padding-block: 0.5rem;
  font-family: var(--font-heading);
  font-size: var(--font-size);
  font-weight: var(--font-weight-semibold);
  color: var(--muted-color);
  white-space: nowrap;
  transition: color 0.2s ease;

  &:hover {
    color: var(--dark-color);
  }

  &.active {
    color: var(--dark-color);
    font-weight: var(--font-weight-bold);

    &::after {
     content: "";
     position: absolute;
     bottom: 0;
     inset-inline: 0;
     margin-inline: auto;
     width: 1.75rem;
     height: 0.1875rem;
     border-radius: var(--radius-pill);
     background-color: var(--main-color);
    }
  }
`;

export const ActionsGroup = styled.div`
  justify-self: end;
  display: flex;
  align-items: center;
  gap: 0.75rem;
`;

export const NotificationButton = styled(Link)`
  position: relative;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 2.75rem;
  height: 2.75rem;
  border-radius: var(--radius-pill);
  background-color: var(--ink-50);
  color: var(--dark-color);
  font-size: 1.125rem;
  transition: background-color 0.2s ease, color 0.2s ease;

  &:hover {
    background-color: var(--gold-100);
    color: var(--main-color-hover);
  }
`;

export const UnreadDot = styled.span`
  position: absolute;
  top: 0.625rem;
  inset-inline-end: 0.6875rem;
  width: 0.45rem;
  height: 0.45rem;
  border-radius: 50%;
  background-color: var(--accent-color);
`;

export const UserMenuWrapper = styled.div`
  position: relative;
`;

export const UserPillButton = styled.button`
  display: inline-flex;
  align-items: center;
  gap: 0.625rem;
  padding-block: 0.3125rem;
  padding-inline-start: 0.375rem;
  padding-inline-end: 0.875rem;
  border: 1px solid var(--border-color);
  border-radius: var(--radius-pill);
  background-color: var(--ink-50);
  color: var(--dark-color);
  cursor: pointer;
  transition: background-color 0.2s ease, border-color 0.2s ease;

  &:hover {
    background-color: var(--gold-50);
    border-color: var(--border-gold);
  }
`;

export const UserAvatar = styled.span`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 2.125rem;
  height: 2.125rem;
  border-radius: 50%;
  background-color: var(--secondary-color);
  color: var(--gold-300);
  font-family: var(--font-heading);
  font-size: var(--font-size-sm);
  font-weight: var(--font-weight-bold);
  flex-shrink: 0;
`;

export const UserName = styled.span`
  font-family: var(--font-heading);
  font-size: var(--font-size);
  font-weight: var(--font-weight-semibold);
  white-space: nowrap;
`;

export const ChevronIcon = styled.span`
  display: inline-flex;
  align-items: center;
  color: var(--muted-color);
  font-size: 1rem;
  transition: transform 0.2s ease;
  transform: ${({ $isOpen }) => ($isOpen ? "rotate(180deg)" : "rotate(0deg)")};
`;

export const UserDropdown = styled.div`
  position: absolute;
  top: calc(100% + 0.5rem);
  inset-inline-end: 0;
  min-width: 12.5rem;
  padding: 0.375rem;
  background-color: var(--surface);
  border: 1px solid var(--border-color);
  border-radius: var(--radius-md);
  display: flex;
  flex-direction: column;
  gap: 0.125rem;
  z-index: 110;
`;

export const DropdownLink = styled(Link)`
  display: flex;
  align-items: center;
  gap: 0.625rem;
  padding: 0.625rem 0.75rem;
  border-radius: var(--radius-sm);
  font-family: var(--font-body);
  font-size: var(--font-size);
  color: var(--text-color);
  transition: background-color 0.2s ease, color 0.2s ease;

  &:hover {
    background-color: var(--gold-50);
    color: var(--dark-color);
  }
`;

export const DropdownDivider = styled.div`
  height: 1px;
  background-color: var(--border-color);
  margin-block: 0.25rem;
`;

export const DropdownLogoutButton = styled.button`
  display: flex;
  align-items: center;
  gap: 0.625rem;
  width: 100%;
  padding: 0.625rem 0.75rem;
  border: 0;
  border-radius: var(--radius-sm);
  background-color: transparent;
  font-family: var(--font-body);
  font-size: var(--font-size);
  color: var(--danger);
  text-align: start;
  cursor: pointer;
  transition: background-color 0.2s ease;

  &:hover {
    background-color: var(--danger-bg);
  }
`;