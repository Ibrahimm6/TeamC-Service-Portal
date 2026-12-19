import styled from "styled-components";

export const CtaBannerSection = styled.section`
  position: relative;
  overflow: hidden;
  background-color: var(--main-color);
  padding-block: 4.5rem;

  .content {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 3rem;
  }

  .text-group {
    position: relative;
    z-index: 1;
    display: flex;
    flex-direction: column;
    gap: 0.625rem;
    text-align: start;
  }

  .heading {
    font-family: var(--font-heading);
    font-size: var(--font-size-h1);
    font-weight: var(--font-weight-extrabold);
    color: var(--dark-color);
    line-height: 1.2;
  }

  .description {
    font-family: var(--font-body);
    font-size: var(--font-size);
    color: var(--text-color);
    line-height: 1.65;
  }

  .actions {
    position: relative;
    display: flex;
    align-items: center;
    gap: 0.875rem;
    flex-shrink: 0;
  }

  .watermark {
    position: absolute;
    top: 52%;
    inset-inline-start: 50%;
    width: 70rem;
    max-width: none;
    height: auto;
    transform: translate(-50%, -50%);
    clip-path: inset(0 31% 0 31%);
    opacity: 0.16;
    pointer-events: none;
    user-select: none;
    z-index: 0;

    [dir="rtl"] & {
      transform: translate(50%, -50%);
    }
  }

  .actions > a,
  .actions > button {
    position: relative;
    z-index: 1;

    &:focus-visible {
      box-shadow: 0 0 0 3px
        color-mix(in srgb, var(--dark-color) 30%, transparent);
    }
  }

  .arrow {
    display: inline-flex;
    align-items: center;
    font-size: 1rem;

    [dir="rtl"] & {
      transform: scaleX(-1);
    }
  }
`;