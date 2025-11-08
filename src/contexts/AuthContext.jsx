import { createContext, useContext, useState, useEffect } from 'react';
import { TEST_ACCOUNTS, USERS_KEY, CURRENT_USER_KEY } from '../constants/auth';

const AuthContext = createContext(undefined);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);

  useEffect(() => {
    try {
      const existingUsers = localStorage.getItem(USERS_KEY);
      if (!existingUsers) {
        localStorage.setItem(USERS_KEY, JSON.stringify(TEST_ACCOUNTS));
      }

      const currentUser = localStorage.getItem(CURRENT_USER_KEY);
      if (currentUser) {
        setUser(JSON.parse(currentUser));
      }
    } catch (error) {
      console.error('Failed to initialize auth:', error);
    }
  }, []);

  const login = (email, password) => {
    try {
      const users = JSON.parse(localStorage.getItem(USERS_KEY) || '[]');
      const foundUser = users.find(
        (u) => u.email === email && u.password === password
      );

      if (foundUser) {
        const userData = { email: foundUser.email, username: foundUser.username };
        setUser(userData);
        localStorage.setItem(CURRENT_USER_KEY, JSON.stringify(userData));
        return true;
      }
      return false;
    } catch (error) {
      console.error('Login failed:', error);
      return false;
    }
  };

  const signup = (email, password, confirmPassword) => {
    try {
      if (password !== confirmPassword) {
        return { success: false, error: 'Passwords do not match' };
      }

      if (password.length < 6) {
        return { success: false, error: 'Password must be at least 6 characters' };
      }

      const users = JSON.parse(localStorage.getItem(USERS_KEY) || '[]');
      
      if (users.some((u) => u.email === email)) {
        return { success: false, error: 'User already exists' };
      }

      const username = email.split('@')[0];
      const newUser = { email, password, username };
      users.push(newUser);
      localStorage.setItem(USERS_KEY, JSON.stringify(users));

      const userData = { email, username };
      setUser(userData);
      localStorage.setItem(CURRENT_USER_KEY, JSON.stringify(userData));

      return { success: true };
    } catch (error) {
      console.error('Signup failed:', error);
      return { success: false, error: 'An error occurred during signup' };
    }
  };

  const logout = () => {
    try {
      setUser(null);
      localStorage.removeItem(CURRENT_USER_KEY);
    } catch (error) {
      console.error('Logout failed:', error);
    }
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        login,
        signup,
        logout,
        isAuthenticated: !!user
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
