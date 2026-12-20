import styled from "styled-components";

export const StepIndicatorWrapper = styled.div`
  display: flex;
  align-items: center;
  gap: 0.75rem;

  .bars {
    display: inline-flex;
    align-items: center;
    gap: 0.375rem;
  }

  .bar {
    height: 0.3125rem;
    width: 0.625rem;
    border-radius: var(--radius-pill);
    background-color: var(--gold-200);
    transition:
      width 0.2s ease,
      background-color 0.2s ease;

    &.completed {
      background-color: var(--main-color);
    }

    &.active {
      width: 1.75rem;
      background-color: var(--main-color);
    }
  }

  .label {
    font-family: var(--font-body);
    font-size: var(--font-size-sm);
    color: var(--subtle-color);
    font-variant-numeric: tabular-nums;
  }
`;