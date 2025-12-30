import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { User } from '../types';
import { Layout } from '../components/Layout';
import { ProjectCard } from '../components/ProjectCard';
import { mockProjects } from '../services/mockData';

export const DashboardPage = () => {
  const navigate = useNavigate();
  const [user, setUser] = useState<User | null>(null);
  const [projects] = useState(mockProjects.slice(0, 3));

  useEffect(() => {
    // Flow 2: RBAC Check - Validate token and get user
    const storedUser = localStorage.getItem('user');
    if (storedUser) {
      setUser(JSON.parse(storedUser));
    } else {
      navigate('/login');
    }
  }, [navigate]);

  if (!user) {
    return null;
  }

  return (
    <Layout>
      <div className="mb-8">
        <h1 className="text-page-title font-semibold mb-2">Dashboard</h1>
        <p className="text-text-secondary-light dark:text-text-secondary-dark">
          Welcome back, {user.name} ({user.role})
        </p>
      </div>

      {user.role === 'Student' && (
        <div className="grid md:grid-cols-3 gap-4 mb-8">
          <div className="card-academic p-6">
            <h3 className="text-section font-semibold mb-2">My Projects</h3>
            <p className="text-3xl font-bold text-primary dark:text-primary-dark">2</p>
          </div>
          <div className="card-academic p-6">
            <h3 className="text-section font-semibold mb-2">Under Review</h3>
            <p className="text-3xl font-bold text-primary dark:text-primary-dark">1</p>
          </div>
          <div className="card-academic p-6">
            <h3 className="text-section font-semibold mb-2">Published</h3>
            <p className="text-3xl font-bold text-primary dark:text-primary-dark">1</p>
          </div>
        </div>
      )}

      {user.role === 'Faculty' && (
        <div className="grid md:grid-cols-3 gap-4 mb-8">
          <div className="card-academic p-6">
            <h3 className="text-section font-semibold mb-2">Pending Reviews</h3>
            <p className="text-3xl font-bold text-primary dark:text-primary-dark">5</p>
          </div>
          <div className="card-academic p-6">
            <h3 className="text-section font-semibold mb-2">Completed Reviews</h3>
            <p className="text-3xl font-bold text-primary dark:text-primary-dark">12</p>
          </div>
          <div className="card-academic p-6">
            <h3 className="text-section font-semibold mb-2">Total Projects</h3>
            <p className="text-3xl font-bold text-primary dark:text-primary-dark">45</p>
          </div>
        </div>
      )}

      {user.role === 'Admin' && (
        <div className="grid md:grid-cols-4 gap-4 mb-8">
          <div className="card-academic p-6">
            <h3 className="text-section font-semibold mb-2">Total Users</h3>
            <p className="text-3xl font-bold text-primary dark:text-primary-dark">250</p>
          </div>
          <div className="card-academic p-6">
            <h3 className="text-section font-semibold mb-2">Pending Moderation</h3>
            <p className="text-3xl font-bold text-primary dark:text-primary-dark">8</p>
          </div>
          <div className="card-academic p-6">
            <h3 className="text-section font-semibold mb-2">Total Projects</h3>
            <p className="text-3xl font-bold text-primary dark:text-primary-dark">500</p>
          </div>
          <div className="card-academic p-6">
            <h3 className="text-section font-semibold mb-2">System Health</h3>
            <p className="text-3xl font-bold text-green-600 dark:text-green-400">98%</p>
          </div>
        </div>
      )}

      <div className="mb-6">
        <h2 className="text-section font-semibold mb-4">Recent Projects</h2>
        <div className="space-y-4">
          {projects.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
      </div>
    </Layout>
  );
};

