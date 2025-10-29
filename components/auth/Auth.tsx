
import React, { useState } from 'react';
import type { User } from '../../types';
import { mockUser } from '../../constants';

interface AuthProps {
  onLoginSuccess: (user: User) => void;
}

const Auth: React.FC<AuthProps> = ({ onLoginSuccess }) => {
  const [isLoginView, setIsLoginView] = useState(true);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [error, setError] = useState('');

  const handleAuthAction = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    // Placeholder API call logic
    if (isLoginView) {
      if (email && password) {
        console.log('Logging in with:', { email, password });
        onLoginSuccess(mockUser);
      } else {
        setError('Please enter email and password.');
      }
    } else {
      if (email && password && name) {
        console.log('Signing up with:', { name, email, password });
        // Assume signup is successful and log the user in
        onLoginSuccess({ ...mockUser, name, email });
      } else {
        setError('Please fill all fields.');
      }
    }
  };

  return (
    <div className="w-full max-w-md p-8 space-y-6 bg-light-foreground dark:bg-dark-foreground rounded-lg shadow-lg border border-light-border dark:border-dark-border">
      <div className="text-center">
        <h1 className="text-3xl font-bold text-orange-600 dark:text-orange-500">AI Forge</h1>
        <p className="mt-2 text-light-text-secondary dark:text-dark-text-secondary">
          {isLoginView ? 'Welcome back to the future of AI' : 'Join the revolution in AI development'}
        </p>
      </div>
      <form className="space-y-6" onSubmit={handleAuthAction}>
        {!isLoginView && (
          <div>
            <label htmlFor="name" className="text-sm font-medium text-light-text dark:text-dark-text">
              Full Name
            </label>
            <input
              id="name"
              name="name"
              type="text"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="mt-1 block w-full px-3 py-2 bg-light-background dark:bg-dark-background border border-light-border dark:border-dark-border rounded-md shadow-sm placeholder-slate-400 focus:outline-none focus:ring-orange-500 focus:border-orange-500 sm:text-sm"
            />
          </div>
        )}
        <div>
          <label htmlFor="email" className="text-sm font-medium text-light-text dark:text-dark-text">
            Email address
          </label>
          <input
            id="email"
            name="email"
            type="email"
            autoComplete="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="mt-1 block w-full px-3 py-2 bg-light-background dark:bg-dark-background border border-light-border dark:border-dark-border rounded-md shadow-sm placeholder-slate-400 focus:outline-none focus:ring-orange-500 focus:border-orange-500 sm:text-sm"
          />
        </div>
        <div>
          <label htmlFor="password"className="text-sm font-medium text-light-text dark:text-dark-text">
            Password
          </label>
          <input
            id="password"
            name="password"
            type="password"
            autoComplete="current-password"
            required
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="mt-1 block w-full px-3 py-2 bg-light-background dark:bg-dark-background border border-light-border dark:border-dark-border rounded-md shadow-sm placeholder-slate-400 focus:outline-none focus:ring-orange-500 focus:border-orange-500 sm:text-sm"
          />
        </div>

        {error && <p className="text-sm text-red-500">{error}</p>}

        <div>
          <button
            type="submit"
            className="w-full flex justify-center py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-orange-600 hover:bg-orange-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-orange-500 transition-colors"
          >
            {isLoginView ? 'Sign in' : 'Create account'}
          </button>
        </div>
      </form>
      <div className="text-center">
        <button
          onClick={() => setIsLoginView(!isLoginView)}
          className="font-medium text-sm text-orange-600 hover:text-orange-500 dark:text-orange-500 dark:hover:text-orange-400"
        >
          {isLoginView ? 'Need an account? Sign up' : 'Already have an account? Sign in'}
        </button>
      </div>
    </div>
  );
};

export default Auth;
