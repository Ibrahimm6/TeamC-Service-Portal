import styled from "styled-components";

export const BreadcrumbNav = styled.nav`
  margin-bottom: 0.75rem;

  ol {
    display: flex;
    align-items: center;
    flex-wrap: wrap;
    gap: 0.5rem;
    list-style: none;
    margin: 0;
    padding: 0;
  }

  li {
    display: inline-flex;
    align-items: center;
    gap: 0.5rem;
    font-family: var(--font-body);
    font-size: var(--font-size-sm);
  }

  a {
    color: ${({ $variant }) =>
      $variant === "dark" ? "var(--ink-300)" : "var(--muted-color)"};
    text-decoration: none;
    transition: color 0.2s ease;

    &:hover {
      color: ${({ $variant }) =>
        $variant === "dark" ? "var(--ink-0)" : "var(--secondary-color)"};
    }
  }

  .separator {
    color: ${({ $variant }) =>
      $variant === "dark" ? "var(--ink-500)" : "var(--subtle-color)"};
    font-size: 0.85rem;
    line-height: 1;
  }

  .current {
    color: ${({ $variant }) =>
      $variant === "dark" ? "var(--gold-300)" : "var(--main-color)"};
    font-weight: var(--font-weight-semibold);
  }
`;