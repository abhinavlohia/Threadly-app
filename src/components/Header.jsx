/** @jsxImportSource @emotion/react */
import { LogIn, LogOut } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';
import Button from './Button';
import { 
  headerContainer, 
  headerInner, 
  logo, 
  logoIcon, 
  logoIconInner, 
  logoText 
} from '../styles/header.styles';

const Header = ({ onLoginClick }) => {
  const { user, logout } = useAuth();

  return (
    <header css={headerContainer}>
      <div css={headerInner}>
        <div css={logo}>
          <div css={logoIcon}>
            <div css={logoIconInner} />
          </div>
          <span css={logoText}>Threadly</span>
        </div>
        
        {user ? (
          <Button 
            variant="secondary" 
            icon={<LogOut size={18} />}
            onClick={logout}
          >
            <span>{user.username || user.email}</span>
          </Button>
        ) : (
          <Button 
            variant="secondary" 
            icon={<LogIn size={18} />}
            onClick={onLoginClick}
          >
            <span>Login</span>
          </Button>
        )}
      </div>
    </header>
  );
};

export default Header;
