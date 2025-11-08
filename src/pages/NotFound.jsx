/** @jsxImportSource @emotion/react */
import { useLocation } from 'react-router-dom';
import { useEffect } from 'react';
import { container, content, title, message, link } from '../styles/notFound.styles';

const NotFound = () => {
  const location = useLocation();

  useEffect(() => {
    console.error('404 Error: User attempted to access non-existent route:', location.pathname);
  }, [location.pathname]);

  return (
    <div css={container}>
      <div css={content}>
        <h1 css={title}>404</h1>
        <p css={message}>Oops! Page not found</p>
        <a href="/" css={link}>
          Return to Home
        </a>
      </div>
    </div>
  );
};

export default NotFound;
