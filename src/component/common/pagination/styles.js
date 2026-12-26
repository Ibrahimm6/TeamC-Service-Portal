import styled from "styled-components";

export const PaginationWrapper = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;
  width: 100%;

  .summary {
    font-family: var(--font-body);
    font-size: var(--font-size-sm);
    color: var(--subtle-color);
    font-variant-numeric: tabular-nums;
  }

  .pagination-nav {
    display: inline-flex;
    align-items: center;
    gap: 0.375rem;
    margin-inline-start: auto;
  }

  .page-btn {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    min-width: 2rem;
    height: 2rem;
    padding-inline: 0.375rem;
    border: 0;
    border-radius: 50%;
    background-color: transparent;
    font-family: var(--font-heading);
    font-size: var(--font-size-sm);
    font-weight: var(--font-weight-semibold);
    color: var(--muted-color);
    font-variant-numeric: tabular-nums;
    cursor: pointer;
    transition:
      background-color 0.15s ease,
      color 0.15s ease;

    &:hover:not(:disabled):not(.active) {
      background-color: var(--ink-100);
      color: var(--dark-color);
    }

    &.active {
      background-color: var(--secondary-color);
      color: var(--ink-0);
    }

    &:disabled {
      opacity: 0.35;
      cursor: not-allowed;
    }

    &:focus-visible {
      outline: 2px solid transparent;
      box-shadow: var(--focus-ring);
    }

    [dir="rtl"] & .nav-icon {
      transform: scaleX(-1);
    }
  }

  .ellipsis {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    min-width: 1.75rem;
    height: 2rem;
    font-family: var(--font-heading);
    font-size: var(--font-size-sm);
    color: var(--ink-400);
    user-select: none;
  }
`;
