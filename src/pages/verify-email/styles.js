import styled from "styled-components";
import { AuthForm } from "../../component/auth";

export const VerifyForm = styled(AuthForm)`
  .countdown-row {
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 0.5rem;
    min-height: 1.75rem;
    margin-block-end: 0.75rem;
    font-family: var(--font-body);
    font-size: var(--font-size-body-sm);
    color: var(--muted-color);

    &.is-hidden {
      visibility: hidden;
    }
  }

  .countdown-badge {
    display: inline-flex;
    align-items: center;
    gap: 0.35rem;
    padding-block: 0.25rem;
    padding-inline: 0.625rem;
    border-radius: var(--radius-pill);
    background-color: var(--secondary-color);
    color: var(--ink-0);
    font-family: var(--font-heading);
    font-size: var(--font-size-sm);
    font-weight: var(--font-weight-semibold);
    font-variant-numeric: tabular-nums;
    direction: ltr;
  }
`;

export const AuthFooterActions = styled.div`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 0.75rem;

  .text-btn {
    padding: 0;
    border: 0;
    background-color: transparent;
    font-family: var(--font-heading);
    font-size: var(--font-size-body-sm);
    font-weight: var(--font-weight-semibold);
    color: var(--gold-700);
    cursor: pointer;
    transition: color 0.2s ease;

    &:hover:not(:disabled) {
      color: var(--gold-800);
      text-decoration: underline;
    }

    &:disabled {
      color: var(--ink-400);
      cursor: not-allowed;
    }

    &:focus-visible {
      outline: 2px solid var(--focus-border);
      outline-offset: 2px;
      border-radius: var(--radius-sm);
    }
  }

  .separator {
    color: var(--ink-300);
  }
`;