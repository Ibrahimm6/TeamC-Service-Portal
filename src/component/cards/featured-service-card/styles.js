import styled from "styled-components";

export const FeaturedCardWrapper = styled.article`
  position: relative;
  overflow: hidden;
  display: flex;
  flex-direction: column;
  height: 100%;
  padding: 2rem;
  background-color: var(--secondary-color);
  border-radius: var(--radius-lg);
  text-align: start;
  transition: background-color 0.2s ease;

  .card-overlay {
    position: absolute;
    inset: 0;
    z-index: 1;
    border-radius: inherit;

    &:focus-visible {
      outline: 2px solid var(--focus-border);
      outline-offset: -2px;
    }
  }

  .motif {
    position: absolute;
    bottom: 4rem;
    inset-inline-end: -8rem;
    width: 35rem;
    max-width: none;
    height: auto;
    opacity: 0.2;
    pointer-events: none;
    user-select: none;
  }

  .card-top {
    position: relative;
    z-index: 2;
    display: flex;
    align-items: flex-start;
    justify-content: space-between;
    gap: 1rem;
    pointer-events: none;
  }

  .icon-badge {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    width: 3.75rem;
    height: 3.75rem;
    border-radius: 50%;
    background-color: var(--main-color);
    flex-shrink: 0;

    img {
      width: 1.75rem;
      height: 1.75rem;
      object-fit: contain;
    }
  }

  .index {
    font-family: var(--font-heading);
    font-size: var(--font-size-sm);
    font-weight: var(--font-weight-bold);
    color: var(--gold-400);
    font-variant-numeric: tabular-nums;
    direction: ltr;
    unicode-bidi: isolate;
  }

  .card-body {
    position: relative;
    z-index: 2;
    margin-block-start: 2rem;
    pointer-events: none;
  }

  .title {
    font-family: var(--font-heading);
    font-size: var(--font-size-h2);
    font-weight: var(--font-weight-bold);
    color: var(--ink-0);
    line-height: 1.3;
  }

  .description {
    margin-block-start: 0.875rem;
    font-family: var(--font-body);
    font-size: var(--font-size);
    color: var(--ink-300);
    line-height: 1.75;
  }

  .card-footer {
    position: relative;
    z-index: 2;
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 1rem;
    margin-block-start: auto;
    padding-block-start: 1.5rem;
    border-top: 1px solid color-mix(in srgb, var(--ink-0) 14%, transparent);
    pointer-events: none;
  }

  .response-time {
    display: inline-flex;
    align-items: center;
    gap: 0.45rem;
    font-family: var(--font-body);
    font-size: var(--font-size-sm);
    color: var(--ink-300);

    .icon {
      width: 0.9375rem;
      height: 0.9375rem;
      color: var(--gold-400);
      flex-shrink: 0;
    }
  }

  .start-link {
    position: relative;
    display: inline-flex;
    align-items: center;
    gap: 0.45rem;
    padding-block: 0.375rem;
    padding-inline: 0.75rem;
    margin-inline-end: -0.75rem;
    border: 1px solid transparent;
    border-radius: var(--radius-pill);
    font-family: var(--font-heading);
    font-size: var(--font-size-sm);
    font-weight: var(--font-weight-semibold);
    color: var(--gold-300);
    white-space: nowrap;
    pointer-events: auto;
    transition: border-color 0.2s ease;

    &:hover {
      border-color: color-mix(in srgb, var(--ink-300) 45%, transparent);
    }

    &:focus-visible {
      outline: 2px solid var(--focus-border);
      outline-offset: 2px;
    }
  }

  .arrow {
    display: inline-flex;
    align-items: center;
    font-size: 0.9375rem;

    [dir="rtl"] & {
      transform: scaleX(-1);
    }
  }
`;
