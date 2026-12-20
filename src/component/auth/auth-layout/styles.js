import styled from "styled-components";

export const AuthLayoutWrapper = styled.div`
  position: relative;
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  align-items: center;
  background-color: var(--page-bg);
  padding-block: 3rem;
  padding-inline: 1.5rem;

  .backdrop {
    position: absolute;
    top: 0;
    inset-inline: 0;
    height: 24rem;
    background-color: var(--secondary-color);
    overflow: hidden;
    pointer-events: none;
  }

  .motif {
    position: absolute;
    bottom: 0;
    inset-inline-start: 50%;
    width: 64rem;
    max-width: none;
    height: auto;
    transform: translateX(-50%);
    opacity: 0.2;
    user-select: none;

    [dir="rtl"] & {
      transform: translateX(50%);
    }
  }

  .brand-link {
    position: relative;
    z-index: 1;
    display: inline-flex;
    margin-block-end: 3.5rem;
    border-radius: var(--radius-sm);

    &:focus-visible {
      outline: 2px solid var(--focus-border);
      outline-offset: 4px;
    }
  }

  .logo {
    height: 3.25rem;
    width: auto;
    object-fit: contain;
  }

  .content {
    position: relative;
    z-index: 1;
    width: 100%;
    display: flex;
    justify-content: center;
  }

  .copyright {
    position: relative;
    z-index: 1;
    margin-block-start: 1.75rem;
    font-family: var(--font-body);
    font-size: var(--font-size-sm);
    color: var(--ink-400);
    text-align: center;
  }
`;