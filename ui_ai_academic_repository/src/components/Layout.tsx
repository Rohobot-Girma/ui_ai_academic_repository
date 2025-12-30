import { ReactNode } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useTheme } from '../contexts/ThemeContext';
import { ThemeToggle } from './ThemeToggle';
import { Button } from './Button';
import { FloatingChat } from './FloatingChat';
import { User } from '../types';
import { LogOut, GraduationCap, Sparkles } from 'lucide-react';

interface LayoutProps {
  children: ReactNode;
}

export const Layout = ({ children }: LayoutProps) => {
  const location = useLocation();
  const navigate = useNavigate();
  const { isDark } = useTheme();
  const storedUser = localStorage.getItem('user');
  const user: User | null = storedUser ? JSON.parse(storedUser) : null;

  const handleLogout = () => {
    localStorage.removeItem('user');
    localStorage.removeItem('accessToken');
    localStorage.removeItem('refreshToken');
    navigate('/login');
  };

  const navigation = [
    { name: 'Home', path: '/' },
    { name: 'Projects', path: '/projects' },
    { name: 'Search', path: '/search' },
    { name: 'Upload', path: '/upload' },
    { name: 'Reviews', path: '/reviews' },
    { name: 'Chat', path: '/chat' },
  ];

  return (
    <div className="min-h-screen bg-bg-light dark:bg-bg-dark flex flex-col">
      {/* Navigation */}
      <nav className="border-b border-border-light dark:border-border-dark bg-surface-light dark:bg-surface-dark shadow-sm">
        <div className="container-academic">
          <div className="flex items-center justify-between h-20">
            <div className="flex items-center space-x-6">
              <Link 
                to="/" 
                className="flex items-center gap-3 group hover:opacity-90 transition-opacity"
              >
                <div className="relative">
                  <div className="absolute inset-0 bg-primary/10 dark:bg-primary-dark/20 rounded-lg blur-md group-hover:blur-lg transition-all"></div>
                  <div className="relative w-12 h-12 rounded-lg bg-gradient-to-br from-primary dark:from-primary-dark to-accent dark:to-accent-dark flex items-center justify-center shadow-lg group-hover:scale-105 transition-transform">
                    <GraduationCap className="w-7 h-7 text-white" />
                  </div>
                </div>
                <div className="flex flex-col">
                  <div className="flex items-center gap-2">
                    <span className="text-2xl font-bold bg-gradient-to-r from-primary dark:from-primary-dark via-accent dark:via-accent-dark to-primary dark:to-primary-dark bg-clip-text text-transparent">
                      AAU
                    </span>
                    <Sparkles className="w-4 h-4 text-accent dark:text-accent-dark animate-pulse" />
                  </div>
                  <span className="text-xs font-medium text-text-secondary-light dark:text-text-secondary-dark tracking-wider uppercase">
                    Academic Repository
                  </span>
                </div>
              </Link>
              <div className="hidden md:flex space-x-1 ml-4">
                {navigation.map((item) => (
                  <Link
                    key={item.path}
                    to={item.path}
                    className={`px-4 py-2 text-sm font-medium rounded-md transition-all ${
                      location.pathname === item.path
                        ? 'bg-primary-light dark:bg-primary/20 text-primary dark:text-primary-dark font-semibold'
                        : 'text-text-secondary-light dark:text-text-secondary-dark hover:bg-primary-light dark:hover:bg-primary/10 hover:text-primary dark:hover:text-primary-dark'
                    }`}
                  >
                    {item.name}
                  </Link>
                ))}
              </div>
            </div>
            <div className="flex items-center space-x-4">
              <ThemeToggle />
              {user ? (
                <div className="flex items-center gap-3">
                  <span className="text-sm text-text-secondary-light dark:text-text-secondary-dark hidden sm:block">
                    {user.name} ({user.role})
                  </span>
                  <button
                    onClick={handleLogout}
                    className="p-2 text-text-secondary-light dark:text-text-secondary-dark hover:text-primary dark:hover:text-primary-dark transition-colors"
                    aria-label="Logout"
                  >
                    <LogOut className="w-5 h-5" />
                  </button>
                </div>
              ) : (
                <Link to="/login">
                  <Button variant="secondary" className="text-sm">
                    Login
                  </Button>
                </Link>
              )}
            </div>
          </div>
        </div>
      </nav>

      {/* Mobile Navigation */}
      <div className="md:hidden border-b border-border-light dark:border-border-dark bg-surface-light dark:bg-surface-dark">
        <div className="container-academic py-3">
          <div className="flex flex-wrap gap-2">
            {navigation.map((item) => (
              <Link
                key={item.path}
                to={item.path}
                className={`px-3 py-2 text-sm rounded-md transition-all font-medium ${
                  location.pathname === item.path
                    ? 'bg-primary-light dark:bg-primary/20 text-primary dark:text-primary-dark font-semibold'
                    : 'text-text-secondary-light dark:text-text-secondary-dark hover:bg-primary-light dark:hover:bg-primary/10 hover:text-primary dark:hover:text-primary-dark'
                }`}
              >
                {item.name}
              </Link>
            ))}
          </div>
        </div>
      </div>

      {/* Main Content */}
      <main className="container-academic py-8 flex-1">
        {children}
      </main>

      {/* Footer */}
      <footer className="border-t border-border-light dark:border-border-dark bg-surface-light dark:bg-surface-dark mt-auto">
        <div className="container-academic py-6">
          <p className="text-sm text-text-muted-light dark:text-text-muted-dark text-center">
            © 2025 Addis Ababa University. Academic Repository System.
          </p>
        </div>
      </footer>
      
      {/* Floating AI Chat - Available on all pages */}
      <FloatingChat />
    </div>
  );
};

