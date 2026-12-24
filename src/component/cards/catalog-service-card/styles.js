import styled from "styled-components";

export const Card = styled.article`
  position: relative;
  display: flex;
  flex-direction: column;
  height: 100%;
  padding: 1.5rem;
  background-color: var(--surface);
  border: 1px solid color-mix(in srgb, var(--secondary-color) 8%, transparent);
  border-radius: 1rem;
  transition:
    border-color 0.2s ease,
    box-shadow 0.2s ease,
    transform 0.2s ease;

  &:hover {
    border-color: color-mix(in srgb, var(--main-color) 45%, transparent);
    box-shadow: 0 12px 28px
      color-mix(in srgb, var(--secondary-color) 6%, transparent);
    transform: translateY(-2px);
  }

  .card-top {
    display: flex;
    align-items: flex-start;
    justify-content: space-between;
    margin-bottom: 1.25rem;
  }

  .icon-badge {
    display: flex;
    align-items: center;
    justify-content: center;
    width: 3.25rem;
    height: 3.25rem;
    border-radius: 50%;
    background-color: color-mix(in srgb, var(--main-color) 12%, var(--surface));
    color: var(--secondary-color);
  }

  .service-index {
    font-family: var(--font-heading);
    font-size: 0.75rem;
    font-weight: var(--font-weight-semibold);
    color: var(--main-color);
  }

  .title {
    margin: 0 0 0.5rem;
    font-family: var(--font-heading);
    font-size: 1.0625rem;
    font-weight: 700;
    line-height: 1.4;
    color: var(--secondary-color);
  }

  .card-link {
    color: inherit;
    text-decoration: none;

    &::after {
      content: "";
      position: absolute;
      inset: 0;
    }
  }

  .description {
    flex: 1;
    margin: 0 0 1.5rem;
    font-family: var(--font-body);
    font-size: var(--font-size-sm);
    line-height: 1.65;
    color: var(--muted-color);
    display: -webkit-box;
    -webkit-line-clamp: 3;
    line-clamp: 3;
    -webkit-box-orient: vertical;
    overflow: hidden;
  }

  .card-footer {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 0.75rem;
    padding-top: 1rem;
    border-top: 1px solid
      color-mix(in srgb, var(--secondary-color) 7%, transparent);
  }

  .response-time {
    display: inline-flex;
    align-items: center;
    gap: 0.375rem;
    font-family: var(--font-body);
    font-size: 0.75rem;
    color: var(--subtle-color);

    .icon {
      width: 0.875rem;
      height: 0.875rem;
      color: var(--main-color);
      flex-shrink: 0;
    }
  }

  .start-link {
    position: relative;
    z-index: 1;
    display: inline-flex;
    align-items: center;
    gap: 0.35rem;
    padding-block: 0.375rem;
    padding-inline: 0.75rem;
    margin-inline-end: -0.75rem;
    border: 1px solid transparent;
    border-radius: var(--radius-pill);
    font-family: var(--font-heading);
    font-size: 0.8125rem;
    font-weight: var(--font-weight-semibold);
    color: var(--main-color);
    text-decoration: none;
    white-space: nowrap;
    transition:
      gap 0.2s ease,
      color 0.2s ease,
      border-color 0.2s ease;

    &:hover {
      color: var(--secondary-color);
      gap: 0.5rem;
      border-color: color-mix(in srgb, var(--main-color) 45%, transparent);
    }

    &:focus-visible {
      outline: 2px solid var(--focus-border);
      outline-offset: 2px;
    }

    .arrow {
      width: 0.875rem;
      height: 0.875rem;
      flex-shrink: 0;
    }

    [dir="rtl"] & .arrow {
      transform: scaleX(-1);
    }
  }
`;
