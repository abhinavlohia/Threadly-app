import { css } from '@emotion/react';

export const container = css`
  display: flex;
  min-height: 100vh;
  align-items: center;
  justify-content: center;
  background-color: #f5f5f5;
`;

export const content = css`
  text-align: center;
`;

export const title = css`
  margin-bottom: 16px;
  font-size: 36px;
  font-weight: 700;
  color: #1a1a1a;
`;

export const message = css`
  margin-bottom: 16px;
  font-size: 20px;
  color: #737373;
`;

export const link = css`
  color: #5b5fff;
  text-decoration: underline;

  &:hover {
    color: #4a4fdd;
  }
`;
