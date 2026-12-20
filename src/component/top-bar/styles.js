import styled from "styled-components";

export const TopBarWrapper = styled.div`
  background-color: var(--secondary-color);
  color: var(--ink-200);
  font-family: var(--font-body);
  font-size: var(--font-size-sm);
`;

export const TopBarContent = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;
  min-height: 2.375rem;
  padding-block: 0.375rem;
`;

export const ContactGroup = styled.div`
  display: flex;
  align-items: center;
  gap: 1.5rem;
`;

export const ContactLink = styled.a`
  display: inline-flex;
  align-items: center;
  gap: 0.45rem;
  color: var(--ink-200);
  text-decoration: none;
  transition: color 0.2s ease;

  &:hover {
    color: var(--gold-300);
  }

  .icon {
    width: 0.9375rem;
    height: 0.9375rem;
    color: var(--gold-400);
    flex-shrink: 0;
  }
`;

export const LtrText = styled.span`
  direction: ltr;
  unicode-bidi: isolate;
  white-space: nowrap;
`;

export const LanguageButton = styled.button`
  display: inline-flex;
  align-items: center;
  gap: 0.45rem;
  background-color: transparent;
  border: 0;
  padding-block: 0.125rem;
  padding-inline: 0.25rem;
  border-radius: var(--radius-sm);
  color: var(--ink-200);
  font-family: var(--font-body);
  font-size: var(--font-size-sm);
  white-space: nowrap;
  cursor: pointer;
  transition: color 0.2s ease;

  &:hover {
    color: var(--gold-300);
  }

  .icon {
    width: 0.9375rem;
    height: 0.9375rem;
    color: var(--gold-400);
    flex-shrink: 0;
  }
`;
