import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Input } from '../components/Input';
import { Button } from '../components/Button';
import { useRegister } from '../hooks/useAuth';
import './AuthPage.css';

export const RegisterPage: React.FC = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const navigate = useNavigate();
  const registerMutation = useRegister();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    registerMutation.mutate({ name, email, password });
  };

  return (
    <div className="auth-container">
      <div className="auth-card">
        <h1 className="auth-title">📋 TaskFlow</h1>
        <p className="auth-subtitle">Create your account</p>

        {registerMutation.isError && (
          <div className="auth-error">Registration failed. Email may already exist.</div>
        )}

        <form onSubmit={handleSubmit} className="auth-form">
          <Input
            type="text"
            label="Full Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Enter your name"
            required
          />

          <Input
            type="email"
            label="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Enter your email"
            required
          />

          <Input
            type="password"
            label="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Enter your password (min 8 characters)"
            required
            minLength={8}
          />

          <Button type="submit" fullWidth disabled={registerMutation.isPending}>
            {registerMutation.isPending ? 'Creating account...' : 'Create Account'}
          </Button>
        </form>

        <p className="auth-link">
          Already have an account?{' '}
          <button onClick={() => navigate('/login')} className="link-btn">
            Sign In
          </button>
        </p>
      </div>
    </div>
  );
};
