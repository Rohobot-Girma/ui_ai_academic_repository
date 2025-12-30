import { useNavigate } from 'react-router-dom';
import { Layout } from '../components/Layout';
import { Button } from '../components/Button';
import { AlertCircle } from 'lucide-react';

interface ErrorPageProps {
  error?: string;
  retry?: () => void;
}

export const ErrorPage = ({ error, retry }: ErrorPageProps) => {
  const navigate = useNavigate();

  return (
    <Layout>
      <div className="max-w-2xl mx-auto text-center py-12">
        <div className="mb-6">
          <AlertCircle className="w-24 h-24 mx-auto text-red-500 dark:text-red-400" />
        </div>
        <h1 className="text-page-title font-semibold mb-4">System Error</h1>
        <p className="text-body text-text-secondary-light dark:text-text-secondary-dark mb-6">
          {error || 'An unexpected error occurred. Please try again later.'}
        </p>
        <div className="flex gap-4 justify-center">
          {retry && (
            <Button onClick={retry}>Retry</Button>
          )}
          <Button variant="secondary" onClick={() => navigate('/')}>
            Go Home
          </Button>
        </div>
      </div>
    </Layout>
  );
};

