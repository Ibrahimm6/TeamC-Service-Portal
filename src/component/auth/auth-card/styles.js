import styled from "styled-components";

export const AuthCardWrapper = styled.div`
  width: 100%;
  max-width: ${({ $maxWidth }) => $maxWidth || "34rem"};
  padding-block: 2.5rem;
  padding-inline: 2.25rem;
  background-color: var(--surface);
  border: 1px solid var(--border-color);
  border-radius: var(--radius-lg);
  box-shadow: 0 20px 50px color-mix(in srgb, var(--ink-950) 10%, transparent);

  .card-top {
    margin-block-end: 1.75rem;
  }

  .card-header {
    display: flex;
    flex-direction: column;
    align-items: ${({ $centered }) => ($centered ? "center" : "flex-start")};
    text-align: ${({ $centered }) => ($centered ? "center" : "start")};
    margin-block-end: 1.75rem;
  }

  .card-icon {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    width: 4rem;
    height: 4rem;
    margin-block-end: 1.5rem;
    border-radius: 50%;
    background-color: var(--gold-100);
    border: 1px solid var(--border-color);

    img {
      width: 1.75rem;
      height: 1.75rem;
      object-fit: contain;
    }
  }

  .title {
    font-family: var(--font-heading);
    font-size: var(--font-size-h1);
    font-weight: var(--font-weight-extrabold);
    color: var(--dark-color);
    line-height: 1.25;
  }

  .description {
    margin-block-start: 0.625rem;
    font-family: var(--font-body);
    font-size: var(--font-size);
    color: var(--muted-color);
    line-height: 1.65;
  }

  .alert {
    display: flex;
    align-items: flex-start;
    gap: 0.625rem;
    margin-block-end: 1.5rem;
    padding-block: 0.75rem;
    padding-inline: 1rem;
    border-radius: var(--radius);
    border: 1px solid transparent;
    font-family: var(--font-body);
    font-size: var(--font-size-body-sm);
    line-height: 1.5;
    text-align: start;
  }

  .alert-icon {
    margin-block-start: 0.125rem;
    flex-shrink: 0;
  }

  .alert-text {
    flex: 1;
    min-width: 0;
  }

  .alert-danger {
    background-color: var(--danger-bg);
    color: var(--danger);
    border-color: color-mix(in srgb, var(--danger) 25%, transparent);
  }

  .card-body {
    width: 100%;
  }

  .card-footer {
    margin-block-start: 1.5rem;
    font-family: var(--font-body);
    font-size: var(--font-size-body-sm);
    color: var(--muted-color);
    text-align: center;
  }

  .footer-link {
    font-family: var(--font-heading);
    font-weight: var(--font-weight-semibold);
    color: var(--gold-700);
    transition: color 0.2s ease;

    &:hover {
      color: var(--gold-800);
      text-decoration: underline;
    }

    &:focus-visible {
      outline: 2px solid var(--focus-border);
      outline-offset: 2px;
      border-radius: var(--radius-sm);
    }
  }
`;
