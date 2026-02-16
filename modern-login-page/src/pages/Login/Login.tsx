import React, { useState } from 'react';
import { Mail, Lock } from 'lucide-react';
import { InputField } from '../../components/ui/Inputfields';
import { useLogin } from '../../hooks/useLogin';
import './Login.scss';

const Login: React.FC = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [errors, setErrors] = useState({ email: '', password: '' });
  const { login, isLoading } = useLogin();

  const validateEmail = (email: string): boolean => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  };

  const handleEmailChange = (value: string) => {
    setEmail(value);
    if (errors.email) {
      setErrors({ ...errors, email: '' });
    }
  };

  const handlePasswordChange = (value: string) => {
    setPassword(value);
    if (errors.password) {
      setErrors({ ...errors, password: '' });
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    const newErrors = { email: '', password: '' };
    
    if (!email) {
      newErrors.email = 'Email is required';
    } else if (!validateEmail(email)) {
      newErrors.email = 'Please enter a valid email address';
    }
    
    if (!password) {
      newErrors.password = 'Password is required';
    } else if (password.length < 6) {
      newErrors.password = 'Password must be at least 6 characters';
    }
    
    setErrors(newErrors);
    
    if (!newErrors.email && !newErrors.password) {
      await login({ email, password });
    }
  };

  return (
    <div className="login-container">
      <form onSubmit={handleSubmit} className="login-form">
        <div className="login-header">
          <h2>Welcome Back</h2>
          <p className="subtitle">Please enter your credentials to login</p>
        </div>
        
        <InputField
          label="Email"
          type="email"
          placeholder="Enter your email"
          value={email}
          onValueChange={handleEmailChange}
          error={errors.email}
          required
          icon={<Mail size={20} />}
        />
        
        <InputField
          label="Password"
          type="password"
          placeholder="Enter your password"
          value={password}
          onValueChange={handlePasswordChange}
          error={errors.password}
          required
          showPasswordToggle
          icon={<Lock size={20} />}
        />
        
        <div className="form-options">
          <label className="remember-me">
            <input type="checkbox" />
            <span>Remember me</span>
          </label>
          <a href="/forgot-password" className="forgot-password">
            Forgot password?
          </a>
        </div>
        
        <button type="submit" className="login-button" disabled={isLoading}>
          {isLoading ? 'Signing in...' : 'Sign In'}
        </button>
        
        <p className="signup-link">
          Don't have an account? <a href="/signup">Sign up</a>
        </p>
      </form>
    </div>
  );
};

export default Login;