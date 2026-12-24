import styled from "styled-components";
import { StepCard } from "../styles";

export const SelectedCardWrapper = styled(StepCard)`
  .service-box {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 1.25rem;
    padding-block: 1rem;
    padding-inline: 1.25rem;
    background-color: var(--surface-sand);
    border: 1px solid var(--border-color);
    border-radius: var(--radius-md);
  }

  .service-main {
    display: flex;
    align-items: center;
    gap: 1rem;
    min-width: 0;
  }

  .icon-badge {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    width: 3rem;
    height: 3rem;
    flex-shrink: 0;
    border-radius: 50%;
    background-color: var(--main-color);
    color: var(--secondary-color);
  }

  .service-info {
    display: flex;
    flex-direction: column;
    gap: 0.25rem;
    min-width: 0;
  }

  .service-title {
    font-family: var(--font-heading);
    font-size: var(--font-size);
    font-weight: var(--font-weight-bold);
    color: var(--dark-color);
    line-height: 1.35;
  }

  .response-time {
    display: inline-flex;
    align-items: center;
    gap: 0.375rem;
    font-family: var(--font-body);
    font-size: var(--font-size-sm);
    color: var(--subtle-color);

    .clock-icon {
      width: 0.875rem;
      height: 0.875rem;
      color: var(--main-color);
      flex-shrink: 0;
    }
  }
`;
