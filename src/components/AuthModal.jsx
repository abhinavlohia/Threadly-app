/** @jsxImportSource @emotion/react */
import { useState, useEffect, useRef } from 'react';
import { X, LogIn, UserPlus } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';
import { useFormValidation } from '../hooks/useFormValidation';
import { 
  backdrop, 
  modal, 
  closeButton, 
  header, 
  iconContainer, 
  title, 
  subtitle, 
  form, 
  formGroup, 
  label, 
  input, 
  error as errorStyle, 
  submitButton, 
  footer, 
  linkButton,
  formContainer,
  fieldError as fieldErrorStyle
} from '../styles/authModal.styles';

const AuthModal = ({ isOpen, onClose, initialMode = 'signin' }) => {
  const [mode, setMode] = useState(initialMode);
  const [formData, setFormData] = useState({ email: '', password: '', repeatPassword: '' });
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const { login, signup } = useAuth();
  const emailInputRef = useRef(null);
  
  const { 
    fieldErrors, 
    handleBlur: validateOnBlur, 
    clearAllErrors,
    setError: setFieldError 
  } = useFormValidation(mode);

  useEffect(() => {
    if (!isOpen) return;

    const handleEscape = (e) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };

    document.addEventListener('keydown', handleEscape);
    return () => document.removeEventListener('keydown', handleEscape);
  }, [isOpen, onClose]);

  useEffect(() => {
    if (!isOpen) {
      setMode(initialMode);
      setFormData({ email: '', password: '', repeatPassword: '' });
      setError('');
      clearAllErrors();
      setIsLoading(false);
    }
  }, [isOpen, initialMode, clearAllErrors]);

  useEffect(() => {
    if (isOpen) {
      const timer = setTimeout(() => {
        if (emailInputRef.current) {
          emailInputRef.current.focus();
        }
      }, 100);
      return () => clearTimeout(timer);
    }
  }, [isOpen, mode]);

  if (!isOpen) return null;

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setIsLoading(true);

    if (mode === 'signin') {
      await new Promise(resolve => setTimeout(resolve, 500));
      
      const success = login(formData.email, formData.password);
      if (success) {
        onClose();
      } else {
        setError('Invalid email or password');
      }
      setIsLoading(false);
    } else {
      if (formData.password !== formData.repeatPassword) {
        setFieldError('repeatPassword', 'Passwords do not match');
        setIsLoading(false);
        return;
      }

      clearAllErrors();
      
      await new Promise(resolve => setTimeout(resolve, 500));

      const result = signup(formData.email, formData.password, formData.password);
      if (result.success) {
        onClose();
      } else {
        setError(result.error || 'Signup failed');
      }
      setIsLoading(false);
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleBlur = (e) => {
    validateOnBlur(e, formData);
  };

  const toggleMode = () => {
    setMode(mode === 'signin' ? 'signup' : 'signin');
    setError('');
    clearAllErrors();
    setIsLoading(false);
    setFormData({ email: '', password: '', repeatPassword: '' });
  };

  const handleBackdropClick = (e) => {
  };

  return (
    <div css={backdrop} onClick={handleBackdropClick}>
      <div css={modal}>
        <button css={closeButton} onClick={onClose}>
          <X size={20} />
        </button>

        <div css={header}>
          <div css={iconContainer}>
            {mode === 'signin' ? <LogIn size={24} color="#5b5fff" /> : <UserPlus size={24} color="#5b5fff" />}
          </div>
          <h2 css={title}>{mode === 'signin' ? 'Sign in to continue' : 'Create an account to continue'}</h2>
          <p css={subtitle}>
            {mode === 'signin' ? 'Sign in to access all the features on this app' : 'Create an account to access all the features on this app'}
          </p>
        </div>

        <div key={mode} css={formContainer}>
          <form css={form} onSubmit={handleSubmit}>
            <div css={formGroup}>
              <label css={label} htmlFor="email">
                {mode === 'signup' ? 'Email or Username' : 'Email'}
              </label>
              <input
                ref={emailInputRef}
                css={input}
                type="text"
                id="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                onBlur={handleBlur}
                placeholder={mode === 'signup' ? 'Enter your email or username' : 'Enter your email'}
                required
              />
              {fieldErrors.email && <div css={fieldErrorStyle}>{fieldErrors.email}</div>}
            </div>

            <div css={formGroup}>
              <label css={label} htmlFor="password">Password</label>
              <input
                css={input}
                type="password"
                id="password"
                name="password"
                value={formData.password}
                onChange={handleChange}
                onBlur={handleBlur}
                placeholder="Enter your password"
                required
              />
              {fieldErrors.password && <div css={fieldErrorStyle}>{fieldErrors.password}</div>}
            </div>

            {mode === 'signup' && (
              <div css={formGroup}>
                <label css={label} htmlFor="repeatPassword">Repeat Password</label>
                <input
                  css={input}
                  type="password"
                  id="repeatPassword"
                  name="repeatPassword"
                  value={formData.repeatPassword}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  placeholder="Repeat your password"
                  required
                />
                {fieldErrors.repeatPassword && <div css={fieldErrorStyle}>{fieldErrors.repeatPassword}</div>}
              </div>
            )}

            {error && <div css={errorStyle}>{error}</div>}

          <button css={submitButton} type="submit" disabled={isLoading}>
            {isLoading 
              ? 'Please wait...' 
              : mode === 'signin' ? 'Sign in' : 'Sign up'}
          </button>
        </form>
        </div>

        <div css={footer}>
          {mode === 'signin' ? "Don't have an account? " : 'Already have an account? '}
          <button css={linkButton} onClick={toggleMode}>
            {mode === 'signin' ? 'Sign up' : 'Sign in'}
          </button>
        </div>
      </div>
    </div>
  );
};

export default AuthModal;
