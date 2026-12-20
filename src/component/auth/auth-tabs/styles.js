import styled from "styled-components";

export const AuthTabsWrapper = styled.nav`
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 0.25rem;
  padding: 0.25rem;
  background-color: var(--page-bg);
  border-radius: var(--radius-pill);

  .tab {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    min-height: 2.625rem;
    padding-inline: 1rem;
    border-radius: var(--radius-pill);
    font-family: var(--font-heading);
    font-size: var(--font-size-body-sm);
    font-weight: var(--font-weight-semibold);
    color: var(--muted-color);
    text-decoration: none;
    white-space: nowrap;
    transition:
      background-color 0.2s ease,
      color 0.2s ease;

    &:hover:not(.active) {
      color: var(--dark-color);
    }

    &.active {
      background-color: var(--secondary-color);
      color: var(--ink-0);
    }

    &:focus-visible {
      outline: 2px solid transparent;
      box-shadow: var(--focus-ring);
    }
  }
`;