import styled from "styled-components";

export const ChipWrapper = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;
  padding-block: 0.875rem;
  padding-inline: 1rem;
  border-radius: var(--radius-md);
  border: 1px solid
    ${({ $variant }) =>
      $variant === "error" ? "var(--danger)" : "var(--border-color)"};
  background-color: ${({ $variant }) =>
    $variant === "error" ? "var(--danger-bg)" : "var(--surface-sand)"};
  transition:
    border-color 0.2s ease,
    background-color 0.2s ease;

  .file-main {
    display: flex;
    align-items: center;
    gap: 0.875rem;
    flex: 1;
    min-width: 0;
  }

  .format-badge {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    min-width: 2.75rem;
    height: 2.75rem;
    padding-inline: 0.45rem;
    flex-shrink: 0;
    border-radius: var(--radius-sm);
    background-color: var(--secondary-color);
    color: var(--ink-0);
    font-family: var(--font-heading);
    font-size: var(--font-size-sm);
    font-weight: var(--font-weight-bold);
    letter-spacing: 0.04em;
    text-transform: uppercase;
    direction: ltr;
    unicode-bidi: isolate;
  }

  .file-info {
    display: flex;
    flex-direction: column;
    gap: 0.25rem;
    flex: 1;
    min-width: 0;
    text-align: start;
  }

  .file-name {
    font-family: var(--font-heading);
    font-size: var(--font-size-body-sm);
    font-weight: var(--font-weight-bold);
    color: var(--dark-color);
    line-height: 1.35;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
    unicode-bidi: isolate;
  }

  .file-meta {
    font-family: var(--font-body);
    font-size: var(--font-size-sm);
    line-height: 1.35;
    color: ${({ $variant }) =>
      $variant === "error" ? "var(--danger)" : "var(--subtle-color)"};
  }

  .progress-track {
    position: relative;
    width: 100%;
    height: 0.25rem;
    margin-block-start: 0.25rem;
    border-radius: var(--radius-pill);
    background-color: var(--ink-200);
    overflow: hidden;
  }

  .progress-fill {
    position: absolute;
    inset-block: 0;
    inset-inline-start: 0;
    border-radius: var(--radius-pill);
    background-color: var(--main-color);
    transition: width 0.2s ease;
  }

  .action-btn {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    width: 2.25rem;
    height: 2.25rem;
    flex-shrink: 0;
    border-radius: 50%;
    border: 1px solid transparent;
    font-size: 1rem;
    text-decoration: none;
    transition:
      background-color 0.2s ease,
      border-color 0.2s ease,
      color 0.2s ease;

    &.remove {
      background-color: var(--surface);
      border-color: var(--border-color);
      color: var(--muted-color);

      &:hover:not(:disabled) {
        border-color: var(--danger);
        color: var(--danger);
        background-color: var(--surface);
      }
    }

    &.download {
      background-color: var(--main-color);
      color: var(--dark-color);

      &:hover {
        background-color: var(--main-color-hover);
      }
    }

    &:disabled {
      opacity: 0.55;
      cursor: not-allowed;
    }

    &:focus-visible {
      outline: 2px solid transparent;
      box-shadow: var(--focus-ring);
    }
  }
`;
