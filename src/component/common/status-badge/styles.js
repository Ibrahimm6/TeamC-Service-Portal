import styled, { css } from "styled-components";
import { STATUS } from "../../../constants/statuses";

const statusStyles = {
  [STATUS.PENDING]: css`
    background-color: var(--warning-bg);
    color: var(--warning);
    border-color: color-mix(in srgb, var(--warning) 35%, transparent);
  `,
  [STATUS.APPROVED]: css`
    background-color: var(--success-bg);
    color: var(--success);
    border-color: color-mix(in srgb, var(--success) 35%, transparent);
  `,
  [STATUS.REJECTED]: css`
    background-color: var(--danger-bg);
    color: var(--danger);
    border-color: color-mix(in srgb, var(--danger) 35%, transparent);
  `,
  [STATUS.MORE_INFO]: css`
    background-color: var(--info-bg);
    color: var(--info);
    border-color: color-mix(in srgb, var(--info) 35%, transparent);
  `,
};

export const BadgeWrapper = styled.span`
  display: inline-flex;
  align-items: center;
  gap: 0.375rem;
  padding-block: 0.25rem;
  padding-inline: 0.625rem;
  border: 1px solid transparent;
  border-radius: 0.375rem;
  font-family: var(--font-heading);
  font-size: var(--font-size-sm);
  font-weight: var(--font-weight-semibold);
  line-height: 1.4;
  white-space: nowrap;

  ${({ $status }) => statusStyles[$status] || statusStyles[STATUS.PENDING]}

  .badge-icon {
    display: inline-block;
    width: 0.875rem;
    height: 0.875rem;
    flex-shrink: 0;
    background-color: currentColor;
    -webkit-mask-image: var(--icon-url);
    mask-image: var(--icon-url);
    -webkit-mask-repeat: no-repeat;
    mask-repeat: no-repeat;
    -webkit-mask-position: center;
    mask-position: center;
    -webkit-mask-size: contain;
    mask-size: contain;
  }
`;