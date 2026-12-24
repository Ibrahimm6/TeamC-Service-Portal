import styled from "styled-components";
import { StepCard } from "../styles";

export const DetailsCardWrapper = styled(StepCard)`
  .textarea-box {
    position: relative;
    display: flex;
    flex-direction: column;
    background-color: var(--surface);
    border: 1px solid var(--border-color);
    border-radius: var(--radius-md);
    overflow: hidden;
    transition:
      border-color 0.2s ease,
      box-shadow 0.2s ease;

    &:focus-within {
      border-color: var(--focus-border);
      box-shadow: var(--focus-ring);
    }

    &.is-disabled {
      background-color: var(--ink-100);
    }
  }

  .details-textarea {
    width: 100%;
    min-height: 9.5rem;
    padding-block-start: 1.125rem;
    padding-block-end: 0.5rem;
    padding-inline: 1.25rem;
    border: 0;
    background-color: transparent;
    font-family: var(--font-body);
    font-size: var(--font-size);
    line-height: 1.75;
    color: var(--dark-color);
    resize: vertical;
    outline: none;

    &::placeholder {
      color: var(--ink-400);
    }

    &:disabled {
      color: var(--ink-400);
      cursor: not-allowed;
    }
  }

  .counter-row {
    display: flex;
    justify-content: flex-end;
    padding-block: 0.25rem 0.625rem;
    padding-inline: 1.25rem;
  }

  .char-counter {
    font-family: var(--font-body);
    font-size: var(--font-size-sm);
    color: var(--ink-400);
    font-variant-numeric: tabular-nums;
    direction: ltr;
    unicode-bidi: isolate;

    &.is-limit {
      color: var(--warning);
      font-weight: var(--font-weight-semibold);
    }
  }

  .limit-hint {
    margin-block-start: 0.5rem;
    font-family: var(--font-body);
    font-size: var(--font-size-sm);
    color: var(--subtle-color);
    line-height: 1.4;
  }
`;
