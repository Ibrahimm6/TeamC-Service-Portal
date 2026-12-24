import styled from "styled-components";

export const StepCard = styled.section`
  padding: 1.75rem;
  background-color: var(--surface);
  border: 1px solid var(--border-color);
  border-radius: var(--radius-lg);
  text-align: start;

  .card-header {
    display: flex;
    align-items: center;
    gap: 0.75rem;
    margin-block-end: 1.25rem;
  }

  .step-number {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    width: 1.75rem;
    height: 1.75rem;
    flex-shrink: 0;
    border-radius: 50%;
    background-color: var(--secondary-color);
    color: var(--ink-0);
    font-family: var(--font-heading);
    font-size: var(--font-size-body-sm);
    font-weight: var(--font-weight-bold);
    font-variant-numeric: tabular-nums;
  }

  .card-title {
    font-family: var(--font-heading);
    font-size: var(--font-size-h3);
    font-weight: var(--font-weight-bold);
    color: var(--dark-color);
    line-height: 1.3;
  }

  .optional-badge {
    display: inline-flex;
    align-items: center;
    padding-block: 0.2rem;
    padding-inline: 0.625rem;
    border-radius: var(--radius-pill);
    background-color: var(--ink-100);
    color: var(--subtle-color);
    font-family: var(--font-heading);
    font-size: var(--font-size-sm);
    font-weight: var(--font-weight-semibold);
    line-height: 1.3;
  }
`;
