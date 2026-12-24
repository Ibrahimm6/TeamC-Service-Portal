import styled from "styled-components";
import { StepCard } from "../styles";

export const AttachmentsCardWrapper = styled(StepCard)`
  .dropzone {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 1.5rem;
    padding-block: 1.5rem;
    padding-inline: 1.5rem;
    background-color: var(--surface-sand);
    border: 1.5px dashed var(--border-gold);
    border-radius: var(--radius-md);
    cursor: pointer;
    transition:
      border-color 0.2s ease,
      background-color 0.2s ease,
      box-shadow 0.2s ease;

    &:hover:not(.is-disabled),
    &.is-dragging {
      border-color: var(--main-color);
      background-color: var(--gold-100);
    }

    &:focus-visible {
      outline: 2px solid transparent;
      border-color: var(--focus-border);
      box-shadow: var(--focus-ring);
    }

    &.is-disabled {
      opacity: 0.65;
      cursor: not-allowed;
      pointer-events: none;
    }
  }

  .dropzone-main {
    display: flex;
    align-items: center;
    gap: 1rem;
    min-width: 0;
  }

  .upload-badge {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    width: 3.25rem;
    height: 3.25rem;
    flex-shrink: 0;
    border-radius: 50%;
    background-color: var(--secondary-color);
    color: var(--ink-0);
  }

  .dropzone-text {
    display: flex;
    flex-direction: column;
    gap: 0.25rem;
    min-width: 0;
  }

  .dropzone-title {
    font-family: var(--font-heading);
    font-size: var(--font-size);
    font-weight: var(--font-weight-bold);
    color: var(--dark-color);
    line-height: 1.35;
  }

  .dropzone-hint {
    font-family: var(--font-body);
    font-size: var(--font-size-sm);
    color: var(--subtle-color);
    line-height: 1.5;
  }

  .file-input {
    display: none;
  }

  .files-list {
    display: flex;
    flex-direction: column;
    gap: 0.75rem;
    margin-block-start: 1rem;
  }
`;
