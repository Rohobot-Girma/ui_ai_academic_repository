import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { mockAuthService } from '../services/mockData';
import { Button } from '../components/Button';
import { Layout } from '../components/Layout';

export const LoginPage = () => {
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [attempts, setAttempts] = useState(0);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    // Flow 1: Too Many Attempts check
    if (attempts >= 5) {
      setError('Too many login attempts. Please try again later.');
      return;
    }

    setLoading(true);
    try {
      const result = await mockAuthService.login(email, password);
      localStorage.setItem('accessToken', result.accessToken);
      localStorage.setItem('refreshToken', result.refreshToken);
      localStorage.setItem('user', JSON.stringify(result.user));
      navigate('/dashboard');
    } catch (err) {
      setAttempts(prev => prev + 1);
      const errorMessage = err instanceof Error ? err.message : 'Invalid credentials';
      setError(errorMessage);
    } finally {
      setLoading(false);
    }
  };

  return (
    <Layout>
      <div className="max-w-md mx-auto">
        <h1 className="text-page-title font-semibold mb-2">Login</h1>
        <p className="text-text-secondary-light dark:text-text-secondary-dark mb-8">
          Sign in to access the Academic Repository System
        </p>

        <form onSubmit={handleSubmit} className="card-academic p-6 space-y-6">
          {error && (
            <div className="bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 text-red-800 dark:text-red-200 px-4 py-3 rounded-md">
              {error}
            </div>
          )}

          {attempts >= 5 && (
            <div className="bg-yellow-50 dark:bg-yellow-900/20 border border-yellow-200 dark:border-yellow-800 text-yellow-800 dark:text-yellow-200 px-4 py-3 rounded-md">
              Rate limit exceeded. Please wait before trying again.
            </div>
          )}

          <div>
            <label htmlFor="email" className="block text-sm font-medium mb-2">
              Email
            </label>
            <input
              type="email"
              id="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              className="w-full px-4 py-2 border border-border-light dark:border-border-dark rounded-md bg-surface-light dark:bg-surface-dark text-text-primary-light dark:text-text-primary-dark focus:outline-none focus:ring-2 focus:ring-primary dark:focus:ring-primary-dark"
              placeholder="user@aau.edu.et"
            />
          </div>

          <div>
            <label htmlFor="password" className="block text-sm font-medium mb-2">
              Password
            </label>
            <input
              type="password"
              id="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              className="w-full px-4 py-2 border border-border-light dark:border-border-dark rounded-md bg-surface-light dark:bg-surface-dark text-text-primary-light dark:text-text-primary-dark focus:outline-none focus:ring-2 focus:ring-primary dark:focus:ring-primary-dark"
              placeholder="Enter your password"
            />
          </div>

          <Button type="submit" disabled={loading || attempts >= 5} className="w-full">
            {loading ? 'Signing in...' : 'Sign In'}
          </Button>

          <div className="mt-6 p-4 bg-primary-light dark:bg-primary/10 rounded-md">
            <p className="text-sm font-semibold mb-2 text-primary dark:text-primary-dark">Demo Credentials:</p>
            <div className="text-xs text-text-secondary-light dark:text-text-secondary-dark space-y-1">
              <p><strong>Student:</strong> student@aau.edu.et / student123</p>
              <p><strong>Faculty:</strong> faculty@aau.edu.et / faculty123</p>
              <p><strong>Admin:</strong> admin@aau.edu.et / admin123</p>
            </div>
          </div>
        </form>
      </div>
    </Layout>
  );
};

