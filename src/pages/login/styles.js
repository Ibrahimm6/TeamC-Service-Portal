import styled from "styled-components";
import { AuthForm } from "../../component/auth";

export const LoginForm = styled(AuthForm)`
  .options-row {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 1rem;
    margin-block-end: 0.75rem;
  }

  .remember-label {
    display: inline-flex;
    align-items: center;
    gap: 0.625rem;
    font-family: var(--font-body);
    font-size: var(--font-size-body-sm);
    color: var(--dark-color);
    cursor: pointer;
    user-select: none;
  }
`;