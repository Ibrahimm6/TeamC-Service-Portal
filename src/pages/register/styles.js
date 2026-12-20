import styled from "styled-components";
import { AuthForm } from "../../component/auth";

export const RegisterForm = styled(AuthForm)`
  .form-row {
    display: grid;
    grid-template-columns: minmax(0, 1.2fr) minmax(0, 1fr);
    gap: 0.875rem;
    align-items: start;
  }

  .terms-label {
    display: inline-flex;
    align-items: flex-start;
    gap: 0.625rem;
    font-family: var(--font-body);
    font-size: var(--font-size-body-sm);
    color: var(--muted-color);
    line-height: 1.5;
    cursor: pointer;
    user-select: none;
  }

  .checkbox-wrapper {
    position: relative;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    width: 1.125rem;
    height: 1.125rem;
    margin-block-start: 0.125rem;
    flex-shrink: 0;
  }

  .checkbox-native {
    position: absolute;
    inset: 0;
    margin: 0;
    opacity: 0;
    cursor: pointer;

    &:disabled {
      cursor: not-allowed;
    }

    &:focus-visible + .checkbox-box {
      box-shadow: var(--focus-ring);
      border-color: var(--focus-border);
    }
  }

  .checkbox-box {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    width: 100%;
    height: 100%;
    border: 1.5px solid var(--border-strong);
    border-radius: 0.3125rem;
    background-color: var(--surface);
    color: var(--ink-0);
    font-size: 0.75rem;
    pointer-events: none;
    transition:
      background-color 0.15s ease,
      border-color 0.15s ease;

    &.checked {
      background-color: var(--secondary-color);
      border-color: var(--secondary-color);
    }

    &.has-error {
      border-color: var(--danger);
    }
  }
`;