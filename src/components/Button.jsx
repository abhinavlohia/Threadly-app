/** @jsxImportSource @emotion/react */
import { baseButton, variants } from '../styles/button.styles';

const Button = ({ 
  children, 
  variant = 'primary', 
  icon, 
  onClick, 
  disabled = false,
  className,
  ...props 
}) => {
  return (
    <button
      css={[baseButton, variants[variant], className]}
      onClick={onClick}
      disabled={disabled}
      {...props}
    >
      {icon}
      {children}
    </button>
  );
};

export default Button;
