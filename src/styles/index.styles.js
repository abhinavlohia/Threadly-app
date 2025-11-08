import { css } from '@emotion/react';

export const container = css`
  min-height: 100vh;
  background-color: #fafafa;
`;

export const main = css`
  max-width: 896px;
  margin: 0 auto;
  padding: 24px 16px;
`;

export const postsContainer = css`
  display: flex;
  flex-direction: column;
  gap: 16px;
`;

export const emptyState = css`
  background-color: #ffffff;
  border-radius: 16px;
  padding: 48px 24px;
  text-align: center;
  border: 1px solid #e5e5e5;
`;

export const emptyStateIcon = css`
  font-size: 48px;
  margin-bottom: 16px;
`;

export const emptyStateTitle = css`
  font-size: 18px;
  font-weight: 600;
  color: #1a1a1a;
  margin-bottom: 8px;
`;

export const emptyStateText = css`
  font-size: 14px;
  color: #737373;
`;
