import { useState, useCallback } from 'react';
import { validateEmail, validatePassword } from '../utils/validation';

export const useFormValidation = (mode) => {
    const [fieldErrors, setFieldErrors] = useState({});

    const validateField = useCallback((name, value, formData = {}) => {
        if (!value.trim()) {
            return '';
        }

        let error = ''; switch (name) {
            case 'email':
                if (mode === 'signup') {
                    error = validateEmail(value);
                }
                break;

            case 'password':
                if (mode === 'signup' && value.length > 0) {
                    error = validatePassword(value);
                }
                break;

            case 'repeatPassword':
                if (mode === 'signup' && formData.password) {
                    if (value !== formData.password) {
                        error = 'Passwords do not match';
                    }
                }
                break;

            default:
                break;
        }

        return error;
    }, [mode]);

    const handleBlur = useCallback((e, formData) => {
        const { name, value } = e.target;
        const error = validateField(name, value, formData);

        if (error) {
            setFieldErrors(prev => ({ ...prev, [name]: error }));
        }
    }, [validateField]);

    const clearFieldError = useCallback((fieldName) => {
        setFieldErrors(prev => ({ ...prev, [fieldName]: '' }));
    }, []);

    const clearAllErrors = useCallback(() => {
        setFieldErrors({});
    }, []);

    const setError = useCallback((fieldName, error) => {
        setFieldErrors(prev => ({ ...prev, [fieldName]: error }));
    }, []);

    return {
        fieldErrors,
        handleBlur,
        clearFieldError,
        clearAllErrors,
        setError,
        validateField,
    };
};
