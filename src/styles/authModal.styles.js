import { css, keyframes } from '@emotion/react';
import { breakpoints } from '../utils/breakpoints';

const fadeIn = keyframes`
  from {
    opacity: 0;
  }
  to {
    opacity: 1;
  }
`;

const scaleIn = keyframes`
  from {
    transform: scale(0.95);
    opacity: 0;
  }
  to {
    transform: scale(1);
    opacity: 1;
  }
`;

const slideIn = keyframes`
  from {
    opacity: 0;
    transform: translateY(-10px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
`;

export const backdrop = css`
  position: fixed;
  inset: 0;
  z-index: 50;
  display: flex;
  align-items: center;
  justify-content: center;
  background-color: rgba(0, 0, 0, 0.4);
  backdrop-filter: blur(4px);
  animation: ${fadeIn} 0.2s ease-out;
`;

export const modal = css`
  position: relative;
  width: 100%;
  max-width: 448px;
  margin: 0 16px;
  background-color: #ffffff;
  border-radius: 16px;
  box-shadow: 0 10px 15px -3px rgba(0, 0, 0, 0.1);
  animation: ${scaleIn} 0.2s ease-out;
  padding: 32px;

  ${breakpoints.mobile} {
    padding: 24px 16px;
    margin: 0 8px;
    border-radius: 12px;
    max-width: calc(100% - 16px);
  }
`;

export const closeButton = css`
  position: absolute;
  top: 16px;
  right: 16px;
  padding: 4px;
  color: #737373;
  transition: color 0.2s;
  background: none;
  border: none;
  cursor: pointer;

  &:hover {
    color: #1a1a1a;
  }
`;

export const header = css`
  display: flex;
  flex-direction: column;
  align-items: center;
  margin-bottom: 24px;
`;

export const iconContainer = css`
  width: 48px;
  height: 48px;
  border-radius: 50%;
  background-color: rgba(91, 95, 255, 0.1);
  display: flex;
  align-items: center;
  justify-content: center;
  margin-bottom: 16px;
`;

export const title = css`
  font-size: 24px;
  font-weight: 700;
  text-align: center;
  color: #1a1a1a;
`;

export const subtitle = css`
  font-size: 14px;
  color: #737373;
  margin-top: 8px;
  text-align: center;
`;

export const form = css`
  display: flex;
  flex-direction: column;
  gap: 16px;
`;

export const formGroup = css`
  display: flex;
  flex-direction: column;
`;

export const label = css`
  font-size: 14px;
  font-weight: 500;
  margin-bottom: 8px;
  color: #1a1a1a;
`;

export const input = css`
  width: 100%;
  padding: 12px 16px;
  background-color: #f5f5f5;
  border: none;
  border-radius: 8px;
  font-size: 14px;
  transition: all 0.2s;
  font-family: inherit;

  &:focus {
    outline: none;
    box-shadow: 0 0 0 2px #5b5fff;
  }

  &::placeholder {
    color: #a3a3a3;
  }
`;

export const error = css`
  font-size: 14px;
  color: #ef4444;
`;

export const fieldError = css`
  font-size: 12px;
  color: #ef4444;
  margin-top: 4px;
`;

export const submitButton = css`
  width: 100%;
  padding: 12px;
  background-color: #5b5fff;
  color: #ffffff;
  font-weight: 500;
  border-radius: 8px;
  transition: opacity 0.2s, transform 0.1s;
  border: none;
  cursor: pointer;
  font-size: 14px;

  &:hover {
    opacity: 0.9;
  }

  &:active {
    transform: scale(0.98);
  }
`;

export const footer = css`
  margin-top: 24px;
  text-align: center;
  font-size: 14px;
  color: #737373;
`;

export const linkButton = css`
  color: #5b5fff;
  font-weight: 500;
  background: none;
  border: none;
  cursor: pointer;
  font-size: 14px;

  &:hover {
    text-decoration: underline;
  }
`;

export const formContainer = css`
  animation: ${slideIn} 0.25s ease-out;
`;
