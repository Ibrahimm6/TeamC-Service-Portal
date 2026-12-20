import styled from "styled-components";

export const AuthForm = styled.form`
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
  width: 100%;

  .field-group {
    display: flex;
    flex-direction: column;
    width: 100%;
    text-align: start;
  }

  .field-label {
    margin-block-end: 0.45rem;
    font-family: var(--font-heading);
    font-size: var(--font-size-body-sm);
    font-weight: var(--font-weight-semibold);
    color: var(--dark-color);
    line-height: 1.3;
  }

  .field-message {
    min-height: 1.35rem;
    padding-block-start: 0.25rem;
  }

  .field-error {
    margin: 0;
    font-family: var(--font-body);
    font-size: var(--font-size-sm);
    color: var(--danger);
    line-height: 1.35;
    text-align: start;

    &.centered {
      text-align: center;
    }
  }

  .inline-link {
    font-family: var(--font-heading);
    font-size: var(--font-size-body-sm);
    font-weight: var(--font-weight-semibold);
    color: var(--gold-700);
    text-decoration: none;
    transition: color 0.2s ease;

    &:hover {
      color: var(--gold-800);
      text-decoration: underline;
    }

    &:focus-visible {
      outline: 2px solid var(--focus-border);
      outline-offset: 2px;
      border-radius: var(--radius-sm);
    }
  }

  .arrow {
    display: inline-flex;
    align-items: center;
    font-size: 1rem;

    [dir="rtl"] & {
      transform: scaleX(-1);
    }
  }
`;