import styled from "styled-components";

export const TabsBar = styled.nav`
  position: sticky;
  top: 7.125rem;
  z-index: 90;
  background-color: var(--surface);
  border-bottom: 1px solid var(--border-color);

  .tabs-list {
    display: flex;
    align-items: center;
    gap: 2rem;
  }

  .tab-btn {
    position: relative;
    padding-block: 1rem;
    padding-inline: 0.125rem;
    border: 0;
    background-color: transparent;
    font-family: var(--font-heading);
    font-size: var(--font-size-body-sm);
    font-weight: var(--font-weight-semibold);
    color: var(--subtle-color);
    white-space: nowrap;
    transition: color 0.2s ease;

    &:hover {
      color: var(--secondary-color);
    }

    &.active {
      color: var(--secondary-color);
      font-weight: var(--font-weight-bold);

      &::after {
        content: "";
        position: absolute;
        bottom: 0;
        inset-inline: 0;
        height: 0.1875rem;
        border-radius: var(--radius-pill);
        background-color: var(--main-color);
      }
    }

    &:focus-visible {
      outline: 2px solid var(--focus-border);
      outline-offset: -2px;
      border-radius: var(--radius-sm);
    }
  }
`;
