import styled from "styled-components";

export const ApplyCardWrapper = styled.aside`
  position: sticky;
  top: 12rem;
  overflow: hidden;
  padding: 2rem 1.75rem;
  background-color: var(--secondary-color);
  border-radius: var(--radius-lg);
  color: var(--ink-0);
  text-align: start;

  .motif {
    position: absolute;
    bottom: -6rem;
    inset-inline-start: 50%;
    width: 30rem;
    max-width: none;
    height: auto;
    transform: translateX(-50%);
    opacity: 0.16;
    pointer-events: none;
    user-select: none;

    [dir="rtl"] & {
      transform: translateX(50%);
    }
  }

  .card-inner {
    position: relative;
    z-index: 1;
    display: flex;
    flex-direction: column;
  }

  .status-pill {
    display: inline-flex;
    align-items: center;
    gap: 0.45rem;
    align-self: flex-start;
    padding-block: 0.3rem;
    padding-inline: 0.75rem;
    border-radius: var(--radius-pill);
    font-family: var(--font-heading);
    font-size: var(--font-size-sm);
    font-weight: var(--font-weight-semibold);
    background-color: ${({ $active }) =>
      $active
        ? "color-mix(in srgb, var(--success) 24%, transparent)"
        : "color-mix(in srgb, var(--danger) 24%, transparent)"};
    color: ${({ $active }) => ($active ? "#7ee2b8" : "#ffb4ae")};

    .dot {
      width: 0.45rem;
      height: 0.45rem;
      border-radius: 50%;
      background-color: currentColor;
      flex-shrink: 0;
    }
  }

  .card-title {
    margin-block-start: 1.25rem;
    font-family: var(--font-heading);
    font-size: var(--font-size-h2);
    font-weight: var(--font-weight-extrabold);
    color: var(--ink-0);
    line-height: 1.25;
  }

  .card-subtitle {
    margin-block-start: 0.625rem;
    font-family: var(--font-body);
    font-size: var(--font-size-body-sm);
    line-height: 1.65;
    color: var(--ink-300);
  }

  .summary-list {
    margin-block: 1.5rem;
    border-top: 1px solid color-mix(in srgb, var(--ink-0) 12%, transparent);
  }

  .summary-row {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 1rem;
    padding-block: 0.9rem;
    border-bottom: 1px solid color-mix(in srgb, var(--ink-0) 12%, transparent);
    font-size: var(--font-size-body-sm);

    .label {
      font-family: var(--font-body);
      color: var(--ink-400);
    }

    .value {
      font-family: var(--font-heading);
      font-weight: var(--font-weight-bold);
      color: var(--ink-0);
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

  .login-note {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    gap: 0.4rem;
    margin-block-start: 1rem;
    font-family: var(--font-body);
    font-size: var(--font-size-sm);
    color: var(--ink-400);

    .lock-icon {
      width: 0.875rem;
      height: 0.875rem;
      flex-shrink: 0;
    }
  }
`;
