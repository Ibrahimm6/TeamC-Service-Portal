import styled from "styled-components";
import motifFan from "../../../assets/brand/motif-fan.svg";

export const EmptyCard = styled.section`
  position: relative;
  overflow: hidden;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  width: 100%;
  padding-block: 5.5rem 4.75rem;
  padding-inline: 2rem;
  background-color: var(--surface);
  border: 1px solid var(--border-color);
  border-radius: var(--radius-lg);
  text-align: center;

  .motif {
    position: absolute;
    top: -6.375rem;
    inset-inline-start: 50%;
    width: 30rem;
    height: 14rem;
    transform: translateX(-50%);
    background-color: var(--gold-300);
    opacity: 0.45;
    -webkit-mask-image: url("${motifFan}");
    mask-image: url("${motifFan}");
    -webkit-mask-repeat: no-repeat;
    mask-repeat: no-repeat;
    -webkit-mask-position: bottom center;
    mask-position: bottom center;
    -webkit-mask-size: contain;
    mask-size: contain;
    pointer-events: none;
    user-select: none;

    [dir="rtl"] & {
      transform: translateX(50%);
    }
  }

  .icon-badge {
    position: relative;
    z-index: 1;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    width: 4.25rem;
    height: 4.25rem;
    border-radius: 50%;
    background-color: var(--secondary-color);
    color: var(--gold-300);
    flex-shrink: 0;
  }

  .title {
    position: relative;
    z-index: 1;
    margin-block-start: 1.5rem;
    font-family: var(--font-heading);
    font-size: var(--font-size-h2);
    font-weight: var(--font-weight-extrabold);
    color: var(--dark-color);
    line-height: 1.3;
  }

  .description {
    position: relative;
    z-index: 1;
    max-width: 30rem;
    margin-block-start: 0.625rem;
    font-family: var(--font-body);
    font-size: var(--font-size);
    color: var(--muted-color);
    line-height: 1.75;
  }

  .action {
    position: relative;
    z-index: 1;
    margin-block-start: 1.75rem;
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
