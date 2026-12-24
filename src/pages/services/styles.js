import styled from "styled-components";

export const PageHeader = styled.section`
  background-color: var(--surface);
  border-bottom: 1px solid
    color-mix(in srgb, var(--secondary-color) 8%, transparent);
  padding-block: 2.5rem;

  .header-inner {
    display: flex;
    align-items: flex-end;
    justify-content: space-between;
    gap: 2rem;
  }

  .header-text {
    max-width: 36rem;
  }

  .page-title {
    margin: 0 0 0.5rem;
    font-family: var(--font-heading);
    font-size: 2.25rem;
    font-weight: 800;
    line-height: 1.2;
    color: var(--secondary-color);
  }

  .page-subtitle {
    margin: 0;
    font-family: var(--font-body);
    font-size: var(--font-size);
    color: var(--muted-color);
  }

  .search-box {
    position: relative;
    width: 24rem;
    flex-shrink: 0;

    input {
      width: 100%;
      height: 3rem;
      padding-block: 0;
      padding-inline-start: 1.25rem;
      padding-inline-end: 2.75rem;
      font-family: var(--font-body);
      font-size: 0.88rem;
      color: var(--secondary-color);
      background-color: var(--page-bg);
      border: 1px solid
        color-mix(in srgb, var(--secondary-color) 10%, transparent);
      border-radius: var(--radius-pill);
      outline: none;
      transition:
        border-color 0.2s ease,
        background-color 0.2s ease;

      &::placeholder {
        color: var(--subtle-color);
      }

      &:focus {
        background-color: var(--surface);
        border-color: var(--main-color);
      }
    }

    .search-icon {
      position: absolute;
      top: 50%;
      inset-inline-end: 1.1rem;
      transform: translateY(-50%);
      width: 1.2rem;
      height: 1.2rem;
      color: var(--muted-color);
      pointer-events: none;
    }
  }
`;

export const CatalogueSection = styled.section`
  flex: 1;
  background-color: var(--page-bg);
  padding-block: 2.5rem 4rem;

  .catalogue-layout {
    display: grid;
    grid-template-columns: 15.5rem 1fr;
    gap: 2rem;
    align-items: start;
  }

  .sidebar-label {
    margin: 0 0 0.75rem;
    padding-inline: 0.5rem;
    font-family: var(--font-heading);
    font-size: 0.75rem;
    font-weight: var(--font-weight-semibold);
    color: var(--subtle-color);
  }

  .category-list {
    display: flex;
    flex-direction: column;
    gap: 0.375rem;
  }

  .category-btn {
    display: flex;
    align-items: center;
    justify-content: space-between;
    width: 100%;
    padding-block: 0.65rem;
    padding-inline: 1rem;
    font-family: var(--font-body);
    font-size: var(--font-size-sm);
    font-weight: 500;
    color: var(--muted-color);
    background-color: transparent;
    border: none;
    border-radius: 0.625rem;
    cursor: pointer;
    text-align: start;
    transition:
      background-color 0.2s ease,
      color 0.2s ease;

    &:hover {
      background-color: color-mix(
        in srgb,
        var(--secondary-color) 5%,
        transparent
      );
      color: var(--secondary-color);
    }

    &.active {
      background-color: var(--secondary-color);
      color: var(--surface);
      font-weight: var(--font-weight-semibold);

      .count {
        background-color: var(--main-color);
        color: var(--secondary-color);
      }
    }

    .count {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      min-width: 1.5rem;
      height: 1.35rem;
      padding-inline: 0.4rem;
      font-size: 0.75rem;
      font-weight: var(--font-weight-semibold);
      color: var(--subtle-color);
      background-color: color-mix(
        in srgb,
        var(--secondary-color) 6%,
        transparent
      );
      border-radius: var(--radius-pill);
    }
  }

  .help-card {
    margin-top: 1.75rem;
    padding: 1.5rem;
    background-color: #efe9da;
    border: 1px solid #ddd2b8;
    border-radius: 1rem;

    .help-icon {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      width: 2.25rem;
      height: 2.25rem;
      margin-bottom: 0.875rem;
      border-radius: 50%;
      background-color: var(--surface);
      color: #8c7847;
    }

    h3 {
      margin: 0 0 0.4rem;
      font-family: var(--font-heading);
      font-size: 0.9375rem;
      font-weight: 700;
      color: var(--secondary-color);
    }

    p {
      margin: 0 0 1rem;
      font-family: var(--font-body);
      font-size: 0.8125rem;
      line-height: 1.6;
      color: #5c6776;
    }

    a {
      display: inline-flex;
      align-items: center;
      gap: 0.35rem;
      padding-block: 0.35rem;
      padding-inline: 0.75rem;
      margin-inline-start: -0.75rem;
      font-family: var(--font-heading);
      font-size: 0.8125rem;
      font-weight: var(--font-weight-semibold);
      color: #8c7847;
      text-decoration: none;
      border: 1px solid transparent;
      border-radius: var(--radius-pill);
      transition:
        color 0.2s ease,
        gap 0.2s ease,
        border-color 0.2s ease,
        background-color 0.2s ease;

      &:hover {
        color: var(--secondary-color);
        gap: 0.5rem;
        border-color: #c9b994;
        background-color: rgba(255, 255, 255, 0.7);
      }

      .arrow {
        width: 0.875rem;
        height: 0.875rem;
      }

      [dir="rtl"] & .arrow {
        transform: scaleX(-1);
      }
    }
  }

  .toolbar {
    display: flex;
    align-items: center;
    justify-content: space-between;
    margin-bottom: 1.25rem;
  }

  .results-count {
    margin: 0;
    font-family: var(--font-heading);
    font-size: var(--font-size-sm);
    font-weight: var(--font-weight-semibold);
    color: var(--secondary-color);
  }

  .sort-control {
    position: relative;
    display: inline-flex;
    align-items: center;
    gap: 0.35rem;
    font-family: var(--font-body);
    font-size: var(--font-size-sm);
    color: var(--muted-color);

    select {
      appearance: none;
      width: 11.5rem;
      height: 2.375rem;
      padding-block: 0;
      padding-inline-start: 0.85rem;
      padding-inline-end: 2rem;
      font-family: var(--font-heading);
      font-size: var(--font-size-sm);
      font-weight: var(--font-weight-semibold);
      color: var(--secondary-color);
      background-color: var(--surface);
      border: 1px solid
        color-mix(in srgb, var(--secondary-color) 12%, transparent);
      border-radius: 0.625rem;
      outline: none;
      cursor: pointer;
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;

      &:focus {
        border-color: var(--main-color);
      }
    }

    option {
      background-color: var(--surface);
      color: var(--secondary-color);
    }

    .sort-icon {
      position: absolute;
      top: 50%;
      inset-inline-end: 0.65rem;
      transform: translateY(-50%);
      width: 0.9rem;
      height: 0.9rem;
      color: var(--muted-color);
      pointer-events: none;
    }
  }

  .services-grid {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 1.25rem;
  }

  .empty-box {
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    gap: 1rem;
    padding-block: 4rem;
    padding-inline: 2rem;
    text-align: center;
    background-color: var(--surface);
    border: 1px solid color-mix(in srgb, var(--secondary-color) 8%, transparent);
    border-radius: 1rem;

    p {
      margin: 0;
      font-family: var(--font-body);
      font-size: var(--font-size);
      color: var(--muted-color);
    }

    .reset-btn {
      padding-block: 0.6rem;
      padding-inline: 1.25rem;
      font-family: var(--font-heading);
      font-size: var(--font-size-sm);
      font-weight: var(--font-weight-semibold);
      color: var(--secondary-color);
      background-color: var(--main-color);
      border: none;
      border-radius: var(--radius-pill);
      cursor: pointer;
      transition: opacity 0.2s ease;

      &:hover {
        opacity: 0.9;
      }
    }
  }
`;
