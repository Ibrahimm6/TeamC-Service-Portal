import { Link } from "react-router-dom";
import styled from "styled-components";

export const ServiceCardLink = styled(Link)`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1.5rem;
  padding-block: 1.5rem;
  padding-inline: 1.75rem;
  background-color: var(--surface);
  border: 1px solid var(--border-color);
  border-radius: var(--radius-lg);
  text-align: start;
  transition:
    border-color 0.2s ease,
    background-color 0.2s ease;

  &:hover {
    border-color: var(--border-gold);
    background-color: var(--surface-sand);

    .arrow-badge {
      background-color: var(--main-color);
      color: var(--dark-color);
    }
  }

  &:focus-visible {
    outline: 2px solid transparent;
    border-color: var(--focus-border);
    box-shadow: var(--focus-ring);
  }

  .card-main {
    display: flex;
    align-items: center;
    gap: 1.25rem;
    min-width: 0;
  }

  .icon-badge {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    width: 3.5rem;
    height: 3.5rem;
    border-radius: 50%;
    background-color: var(--gold-100);
    flex-shrink: 0;

    img {
      width: 1.5rem;
      height: 1.5rem;
      object-fit: contain;
    }
  }

  .card-body {
    display: flex;
    flex-direction: column;
    gap: 0.375rem;
    min-width: 0;
  }

  .title {
    font-family: var(--font-heading);
    font-size: var(--font-size-lg);
    font-weight: var(--font-weight-bold);
    color: var(--dark-color);
    line-height: 1.3;
  }

  .description {
    font-family: var(--font-body);
    font-size: var(--font-size);
    color: var(--muted-color);
    line-height: 1.55;
  }

  .response-time {
    display: inline-flex;
    align-items: center;
    gap: 0.4rem;
    margin-block-start: 0.125rem;
    font-family: var(--font-body);
    font-size: var(--font-size-sm);
    color: var(--subtle-color);

    .icon {
      width: 0.875rem;
      height: 0.875rem;
      color: var(--main-color);
      flex-shrink: 0;
    }
  }

  .arrow-badge {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    width: 2.25rem;
    height: 2.25rem;
    border-radius: 50%;
    background-color: var(--ink-100);
    color: var(--dark-color);
    font-size: 0.9375rem;
    flex-shrink: 0;
    transition:
      background-color 0.2s ease,
      color 0.2s ease;

    [dir="rtl"] & .icon {
      transform: scaleX(-1);
    }
  }
`;
