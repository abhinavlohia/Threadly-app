import { css } from '@emotion/react';
import { colors, spacing, borderRadius, transitions } from '../constants/theme';

export const baseButton = css`
  display: flex;
  align-items: center;
  gap: ${spacing.sm};
  padding: ${spacing.sm} ${spacing.md};
  font-size: 14px;
  font-weight: 500;
  border-radius: ${borderRadius.sm};
  transition: all ${transitions.normal};
  cursor: pointer;
  border: none;
  background: none;

  &:disabled {
    opacity: 0.5;
    cursor: not-allowed;
  }
`;

export const variants = {
    primary: css`
    background-color: ${colors.primary};
    color: ${colors.bg.primary};

    &:hover:not(:disabled) {
      opacity: 0.9;
    }

    &:active:not(:disabled) {
      transform: scale(0.98);
    }
  `,
    secondary: css`
    color: ${colors.text.secondary};

    &:hover:not(:disabled) {
      color: ${colors.primary};
    }

    svg {
      transition: transform ${transitions.normal};
    }

    &:hover:not(:disabled) svg {
      transform: scale(1.1);
    }
  `,
    ghost: css`
    color: ${colors.text.primary};
    padding: ${spacing.xs};

    &:hover:not(:disabled) {
      color: ${colors.primary};
    }
  `,
    icon: css`
    padding: ${spacing.sm};
    color: ${colors.text.secondary};

    &:hover:not(:disabled) {
      color: ${colors.text.primary};
    }
  `,
    textboxIcon: css`
    padding: 0;
    color: ${colors.text.secondary};
    height: 25px;

    &:hover:not(:disabled) {
      color: ${colors.text.primary};
    }
  `
};
