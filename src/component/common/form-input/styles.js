import styled from "styled-components";

export const FormInputWrapper = styled.div`
  display: flex;
  flex-direction: column;
  width: 100%;
  text-align: start;

  .field-label {
    margin-block-end: 0.45rem;
    font-family: var(--font-heading);
    font-size: var(--font-size-body-sm);
    font-weight: var(--font-weight-semibold);
    color: var(--dark-color);
    line-height: 1.3;
  }

  .input-field {
    display: flex;
    align-items: center;
    gap: 0.5rem;
    height: 3rem;
    padding-inline: 0.875rem;
    background-color: var(--page-bg);
    border: 1px solid var(--border-color);
    border-radius: var(--radius);
    overflow: hidden;
    transition:
      border-color 0.2s ease,
      background-color 0.2s ease,
      box-shadow 0.2s ease;

    &:focus-within {
      background-color: var(--surface);
      border-color: var(--focus-border);
      box-shadow: var(--focus-ring);

      .field-icon img {
        opacity: 0.85;
      }
    }

    &.has-error {
      background-color: var(--danger-bg);
      border-color: var(--danger);

      &:focus-within {
        box-shadow: 0 0 0 3px
          color-mix(in srgb, var(--danger) 18%, transparent);
      }
    }

    &.is-disabled {
      opacity: 0.6;
      cursor: not-allowed;
    }
  }

  .field-icon {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    flex-shrink: 0;
    color: var(--ink-400);

    img {
      width: 1.125rem;
      height: 1.125rem;
      object-fit: contain;
      opacity: 0.5;
      transition: opacity 0.2s ease;
    }
  }

  .field-control {
    flex: 1;
    min-width: 0;
    align-self: stretch;
    padding: 0;
    border: 0;
    background-color: transparent;
    font-family: var(--font-body);
    font-size: 0.9375rem;
    color: var(--dark-color);
    text-align: match-parent;
    outline: none;

    &::placeholder {
      color: var(--ink-400);
    }

    &:disabled {
      cursor: not-allowed;
    }

    &:-webkit-autofill,
    &:-webkit-autofill:hover,
    &:-webkit-autofill:focus,
    &:-webkit-autofill:active {
      -webkit-text-fill-color: var(--dark-color);
      -webkit-box-shadow: 0 0 0 1000px var(--page-bg) inset;
      box-shadow: 0 0 0 1000px var(--page-bg) inset;
      caret-color: var(--dark-color);
      transition: background-color 9999s ease-in-out 0s;
    }
  }

  .input-field:focus-within .field-control:-webkit-autofill,
  .input-field:focus-within .field-control:-webkit-autofill:hover,
  .input-field:focus-within .field-control:-webkit-autofill:focus,
  .input-field:focus-within .field-control:-webkit-autofill:active {
    -webkit-box-shadow: 0 0 0 1000px var(--surface) inset;
    box-shadow: 0 0 0 1000px var(--surface) inset;
  }

  .input-field.has-error .field-control:-webkit-autofill,
  .input-field.has-error .field-control:-webkit-autofill:hover,
  .input-field.has-error .field-control:-webkit-autofill:focus,
  .input-field.has-error .field-control:-webkit-autofill:active {
    -webkit-box-shadow: 0 0 0 1000px var(--danger-bg) inset;
    box-shadow: 0 0 0 1000px var(--danger-bg) inset;
  }

  .toggle-password {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    flex-shrink: 0;
    padding: 0.25rem;
    border: 0;
    border-radius: var(--radius-sm);
    background-color: transparent;
    color: var(--ink-400);
    font-size: 1.125rem;
    cursor: pointer;
    transition: color 0.2s ease;

    &:hover:not(:disabled) {
      color: var(--dark-color);
    }

    &:focus-visible {
      outline: 2px solid transparent;
      box-shadow: var(--focus-ring);
    }

    &:disabled {
      cursor: not-allowed;
    }
  }

  .field-message {
    min-height: 1.35rem;
    padding-block-start: 0.25rem;
  }

  .helper-text,
  .error-message {
    margin: 0;
    font-family: var(--font-body);
    font-size: var(--font-size-sm);
    line-height: 1.35;
    text-align: start;
  }

  .helper-text {
    color: var(--subtle-color);
  }

  .error-message {
    color: var(--danger);
  }
`;