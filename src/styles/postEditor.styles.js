import { css } from '@emotion/react';

export const container = css`
  background-color: #ffffff;
  border-radius: 16px;
  box-shadow: 0 2px 8px 0 rgba(0, 0, 0, 0.1);
  border: 1px solid #e5e5e5;
  margin-bottom: 24px;
`;

export const toolbar = css`
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 12px 16px;
  border-bottom: 1px solid #e5e5e5;
`;

export const select = css`
  padding: 4px 8px;
  border: 1px solid #e5e5e5;
  border-radius: 6px;
  font-size: 14px;
  background-color: #ffffff;
  cursor: pointer;
  transition: border-color 0.2s;

  &:hover {
    border-color: #5b5fff;
  }

  &:focus {
    outline: none;
    border-color: #5b5fff;
  }
`;

export const spacer = css`
  flex: 1;
`;

export const divider = css`
  width: 1px;
  height: 20px;
  background-color: #e5e5e5;
`;

export const inputArea = css`
  display: flex;
  padding: 16px;
  gap: 12px;
`;

export const textarea = css`
  flex: 1;
  border: none;
  resize: none;
  font-size: 15px;
  line-height: 1.6;
  min-height: 80px;
  font-family: inherit;

  &:focus {
    outline: none;
  }

  &::placeholder {
    color: #a3a3a3;
  }
`;

export const actions = css`
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 12px 16px;
  border-top: 1px solid #e5e5e5;
`;

export const actionButtons = css`
  display: flex;
  gap: 8px;
`;
