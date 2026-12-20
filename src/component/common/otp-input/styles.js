import styled from "styled-components";

export const OtpWrapper = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0.75rem;

  input {
    width: 3.25rem;
    height: 3.75rem;
    padding: 0;
    border: 1px solid var(--border-color);
    border-radius: var(--radius);
    background-color: var(--page-bg);
    color: var(--dark-color);
    font-family: var(--font-heading);
    font-size: var(--font-size-h2);
    font-weight: var(--font-weight-bold);
    font-variant-numeric: tabular-nums;
    text-align: center;
    outline: none;
    transition:
      border-color 0.2s ease,
      background-color 0.2s ease,
      color 0.2s ease,
      box-shadow 0.2s ease;

    &.filled {
      background-color: var(--surface-sand);
      border-color: var(--gold-200);
      box-shadow: inset 0 -3px 0 0 var(--gold-400);
    }

    &:focus {
      background-color: var(--surface-sand);
      border-color: var(--focus-border);
      box-shadow: var(--focus-ring);
    }

    &:disabled {
      opacity: 0.55;
      cursor: not-allowed;
    }
  }

  ${({ $error }) =>
    $error &&
    `
    input,
    input.filled {
      background-color: var(--danger-bg);
      border-color: var(--danger);
      color: var(--danger);
      box-shadow: none;
    }

    input:focus {
      border-color: var(--danger);
      box-shadow: 0 0 0 3px color-mix(in srgb, var(--danger) 18%, transparent);
    }
  `}
`;