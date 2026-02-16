import React, { useState, type InputHTMLAttributes, type ReactNode } from 'react';
import { Eye, EyeOff, AlertCircle } from 'lucide-react';
import './InputField.scss';

interface InputFieldProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'size'> {
  label?: string;
  error?: string;
  helperText?: string;
  required?: boolean;
  icon?: ReactNode;
  showPasswordToggle?: boolean;
  onValueChange?: (value: string) => void;
}

const InputField: React.FC<InputFieldProps> = ({
  label,
  error,
  helperText,
  required = false,
  icon,
  type = 'text',
  showPasswordToggle = false,
  className = '',
  onValueChange,
  onChange,
  ...rest
}) => {
  const [showPassword, setShowPassword] = useState(false);

  const inputType = type === 'password' && showPasswordToggle && showPassword ? 'text' : type;

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (onChange) {
      onChange(e);
    }
    if (onValueChange) {
      onValueChange(e.target.value);
    }
  };

  const togglePasswordVisibility = () => {
    setShowPassword(!showPassword);
  };

  const inputClassName = [
    'input-field__input',
    error && 'input-field__input--error',
    !error && rest.value && 'input-field__input--success',
    icon && 'input-field__input--with-icon',
    (type === 'password' && showPasswordToggle) && 'input-field__input--password',
    className
  ].filter(Boolean).join(' ');

  return (
    <div className="input-field">
      {label && (
        <label className={`input-field__label ${required ? 'input-field__label--required' : ''}`}>
          {label}
        </label>
      )}
      
      <div className="input-field__wrapper">
        {icon && (
          <span className={`input-field__icon ${error ? 'input-field__icon--error' : ''}`}>
            {icon}
          </span>
        )}
        
        <input
          type={inputType}
          className={inputClassName}
          onChange={handleChange}
          aria-invalid={error ? 'true' : 'false'}
          aria-describedby={error ? 'error-message' : helperText ? 'helper-text' : undefined}
          {...rest}
        />
        
        {type === 'password' && showPasswordToggle && (
          <button
            type="button"
            className="input-field__toggle-password"
            onClick={togglePasswordVisibility}
            aria-label={showPassword ? 'Hide password' : 'Show password'}
            tabIndex={-1}
          >
            {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
          </button>
        )}
      </div>
      
      {error && (
        <span className="input-field__error-message" id="error-message" role="alert">
          <AlertCircle size={16} />
          {error}
        </span>
      )}
      
      {!error && helperText && (
        <span className="input-field__helper-text" id="helper-text">
          {helperText}
        </span>
      )}
    </div>
  );
};

export default InputField;