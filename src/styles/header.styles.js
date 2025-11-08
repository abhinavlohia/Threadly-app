import { css } from '@emotion/react';
import { breakpoints } from '../utils/breakpoints';

export const headerContainer = css`
  position: sticky;
  top: 0;
  z-index: 50;
  width: 100%;
  border-bottom: 1px solid #e5e5e5;
  background-color: rgba(255, 255, 255, 0.8);
  backdrop-filter: blur(8px);
`;

export const headerInner = css`
  max-width: 896px;
  margin: 0 auto;
  display: flex;
  align-items: center;
  justify-content: space-between;
  height: 64px;
  padding: 0 16px;

  ${breakpoints.mobile} {
    height: 56px;
    padding: 0 12px;
  }
`;

export const logo = css`
  display: flex;
  align-items: center;
  gap: 8px;
  cursor: pointer;
`;

export const logoIcon = css`
  width: 32px;
  height: 32px;
  border-radius: 50%;
  background-color: #1a1a1a;
  display: flex;
  align-items: center;
  justify-content: center;
`;

export const logoIconInner = css`
  width: 16px;
  height: 16px;
  border-radius: 50%;
  border: 2px solid #fff;
`;

export const logoText = css`
  font-size: 20px;
  font-weight: 600;
  color: #1a1a1a;

  ${breakpoints.mobile} {
    font-size: 18px;
  }
`;

