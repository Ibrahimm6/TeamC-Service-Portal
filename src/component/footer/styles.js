import { Link } from "react-router-dom";
import styled, { css } from "styled-components";

const footerItemStyles = css`
  display: inline-block;
  font-family: var(--font-body);
  font-size: var(--font-size-sm);
  color: var(--ink-200);
  line-height: 1.5;
  white-space: nowrap;
  transition: color 0.2s ease;
`;

export const FooterWrapper = styled.footer`
  background-color: var(--ink-950);
  color: var(--ink-200);
`;

export const FooterTop = styled.div`
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 3rem;
  padding-block-start: 4rem;
  padding-block-end: 3rem;
`;

export const LogoLink = styled(Link)`
  display: inline-flex;
  align-items: center;
  flex-shrink: 0;
`;

export const LogoImage = styled.img`
  height: 3.5rem;
  width: auto;
  object-fit: contain;
`;

export const ColumnsGroup = styled.div`
  display: flex;
  align-items: flex-start;
  gap: 5rem;
`;

export const FooterColumn = styled.div`
  display: flex;
  flex-direction: column;
  gap: 1.125rem;
  text-align: start;
`;

export const ColumnTitle = styled.h2`
  font-family: var(--font-heading);
  font-size: var(--font-size-sm);
  font-weight: var(--font-weight-bold);
  color: var(--gold-400);
  line-height: 1.2;
  white-space: nowrap;

  [dir="ltr"] & {
    letter-spacing: 0.08em;
    text-transform: uppercase;
  }
`;

export const ColumnList = styled.ul`
  list-style: none;
  display: flex;
  flex-direction: column;
  gap: 0.875rem;
`;

export const FooterLink = styled(Link)`
  ${footerItemStyles}

  &:hover {
    color: var(--gold-300);
  }
`;

export const ContactLink = styled.a`
  ${footerItemStyles}

  &:hover {
    color: var(--gold-300);
  }
`;

export const ContactText = styled.span`
  ${footerItemStyles}
`;

export const LtrText = styled.span`
  direction: ltr;
  unicode-bidi: isolate;
`;

export const FooterBottom = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1.5rem;
  padding-block: 1.5rem;
  border-top: 1px solid var(--ink-800);
  font-family: var(--font-body);
  font-size: var(--font-size-sm);
  color: var(--subtle-color);
`;

export const Copyright = styled.p`
  color: var(--subtle-color);
`;

export const LegalNav = styled.nav`
  display: flex;
  align-items: center;
  gap: 0.5rem;
  white-space: nowrap;
`;

export const LegalLink = styled(Link)`
  color: var(--subtle-color);
  transition: color 0.2s ease;

  &:hover {
    color: var(--gold-300);
  }
`;

export const LegalSeparator = styled.span`
  color: var(--subtle-color);
`;