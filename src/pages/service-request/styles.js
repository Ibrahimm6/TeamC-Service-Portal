import styled from "styled-components";

export const RequestForm = styled.form`
  flex: 1;
  display: flex;
  flex-direction: column;
  background-color: var(--page-bg);
`;

export const RequestSection = styled.section`
  flex: 1;
  padding-block: 3rem 3.5rem;

  .form-container {
    width: min(56rem, calc(100% - 3rem));
    margin-inline: auto;
  }

  .page-header {
    margin-block-end: 2rem;
    text-align: start;
  }

  .page-title {
    margin-block-end: 0.5rem;
    font-family: var(--font-heading);
    font-size: var(--font-size-h1);
    font-weight: var(--font-weight-extrabold);
    color: var(--dark-color);
    line-height: 1.25;
  }

  .page-subtitle {
    font-family: var(--font-body);
    font-size: var(--font-size);
    color: var(--muted-color);
    line-height: 1.65;
  }

  .cards-stack {
    display: flex;
    flex-direction: column;
    gap: 1.5rem;
  }

  .privacy-note {
    display: inline-flex;
    align-items: center;
    gap: 0.5rem;
    margin-block-start: 1.5rem;
    font-family: var(--font-body);
    font-size: var(--font-size-sm);
    color: var(--subtle-color);
    line-height: 1.5;

    .shield-icon {
      width: 1rem;
      height: 1rem;
      color: var(--main-color);
      flex-shrink: 0;
    }
  }
`;

export const StatusSection = styled.section`
  flex: 1;
  display: flex;
  align-items: center;
  justify-content: center;
  padding-block: 5rem;
  background-color: var(--page-bg);

  .status-box {
    max-width: 30rem;
    width: 100%;
    margin-inline: auto;
    padding: 3rem 2rem;
    text-align: center;
    background-color: var(--surface);
    border: 1px solid var(--border-color);
    border-radius: var(--radius-lg);

    h1 {
      font-family: var(--font-heading);
      font-size: var(--font-size-h2);
      font-weight: var(--font-weight-bold);
      color: var(--dark-color);
      margin-block-end: 0.75rem;
    }

    p {
      font-family: var(--font-body);
      font-size: var(--font-size);
      color: var(--muted-color);
      margin-block-end: 1.75rem;
    }

    .arrow {
      display: inline-flex;
      align-items: center;
      font-size: 1rem;

      [dir="rtl"] & {
        transform: scaleX(-1);
      }
    }
  }
`;
