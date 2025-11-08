import { css, keyframes } from '@emotion/react';

const fadeSlideIn = keyframes`
  from {
    opacity: 0;
    transform: translateY(-10px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
`;

export const container = css`
  background-color: #ffffff;
  border-radius: 16px;
  box-shadow: 0 2px 8px 0 rgba(0, 0, 0, 0.1);
  border: 1px solid #e5e5e5;
  padding: 24px;
  transition: all 0.2s ease;
  animation: ${fadeSlideIn} 0.3s ease-out;

  &:hover {
    box-shadow: 0 4px 16px 0 rgba(0, 0, 0, 0.15);
    transform: translateY(-2px);
  }
`;

export const userInfo = css`
  display: flex;
  align-items: flex-start;
  gap: 12px;
  margin-bottom: 16px;
`;

export const avatar = css`
  width: 40px;
  height: 40px;
  border-radius: 50%;
  object-fit: cover;
`;

export const userDetails = css`
  flex: 1;
`;

export const username = css`
  font-weight: 600;
  color: #1a1a1a;
  font-size: 15px;
`;

export const timestamp = css`
  font-size: 14px;
  color: #737373;
  margin-top: 2px;
`;

export const content = css`
  display: flex;
  align-items: flex-start;
  gap: 12px;
  margin-bottom: 16px;
`;

export const emoji = css`
  font-size: 18px;
  line-height: 1;
  flex-shrink: 0;
  width: 40px;
  text-align: center;
  padding: 9px;
  border-radius: 50px;
  background: #e5e5e557;
`;

export const text = css`
  flex: 1;
  color: #1a1a1a;
  line-height: 1.6;
  font-size: 15px;
`;

export const actions = css`
  display: flex;
  align-items: center;
  gap: 16px;
`;
