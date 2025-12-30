import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { mockProjects } from '../services/mockData';
import { Layout } from '../components/Layout';
import { Button } from '../components/Button';
import { Project } from '../types';

export const AdminPage = () => {
  const navigate = useNavigate();
  const [projects, setProjects] = useState<Project[]>([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    // Flow 11: Admin Moderation - Load flagged projects
    const flaggedProjects = mockProjects.filter(p => 
      p.status === 'under_review' || p.status === 'rejected'
    );
    setProjects(flaggedProjects);
  }, []);

  const handleAction = async (projectId: string, actionType: 'approve' | 'reject' | 'reprocess') => {
    setLoading(true);
    
    try {
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      setProjects(prev => prev.map(p => 
        p.id === projectId 
          ? { ...p, status: actionType === 'approve' ? 'published' : actionType === 'reject' ? 'rejected' : 'processing' }
          : p
      ));
      
      console.log(`Admin action: ${actionType} on project ${projectId}`);
      
      alert(`Project ${actionType === 'approve' ? 'approved' : actionType === 'reject' ? 'rejected' : 'sent for reprocessing'}`);
    } catch (err) {
      alert('Action failed. The project may have been modified. Please reload and try again.');
    } finally {
      setLoading(false);
    }
  };

  const user = JSON.parse(localStorage.getItem('user') || '{}');
  if (user.role !== 'Admin') {
    return (
      <Layout>
        <div className="text-center py-12">
          <p className="text-text-secondary-light dark:text-text-secondary-dark mb-4">
            Access denied. Admin access required.
          </p>
          <Button onClick={() => navigate('/')}>Go Home</Button>
        </div>
      </Layout>
    );
  }

  return (
    <Layout>
      <div className="max-w-6xl mx-auto">
        <h1 className="text-page-title font-semibold mb-2">Admin Moderation</h1>
        <p className="text-text-secondary-light dark:text-text-secondary-dark mb-8">
          Review and moderate flagged projects
        </p>

        {projects.length === 0 ? (
          <div className="card-academic p-6 text-center">
            <p className="text-text-secondary-light dark:text-text-secondary-dark">
              No projects require moderation at this time.
            </p>
          </div>
        ) : (
          <div className="space-y-4">
            {projects.map((project) => (
              <div key={project.id} className="card-academic p-6">
                <div className="flex justify-between items-start mb-4">
                  <div className="flex-1">
                    <h3 className="text-xl font-semibold mb-2">{project.title}</h3>
                    <p className="text-sm text-text-secondary-light dark:text-text-secondary-dark mb-2">
                      {project.author} • {project.department} • {project.year}
                    </p>
                    <p className="text-body text-text-secondary-light dark:text-text-secondary-dark line-clamp-2">
                      {project.abstract}
                    </p>
                  </div>
                  <span className={`px-3 py-1 rounded-md text-xs font-medium ${
                    project.status === 'under_review'
                      ? 'bg-yellow-100 dark:bg-yellow-900 text-yellow-800 dark:text-yellow-200'
                      : 'bg-red-100 dark:bg-red-900 text-red-800 dark:text-red-200'
                  }`}>
                    {project.status.replace('_', ' ')}
                  </span>
                </div>
                <div className="flex gap-2 flex-wrap">
                  <Button
                    variant="primary"
                    onClick={() => handleAction(project.id, 'approve')}
                    disabled={loading}
                  >
                    Approve
                  </Button>
                  <Button
                    variant="danger"
                    onClick={() => handleAction(project.id, 'reject')}
                    disabled={loading}
                  >
                    Reject
                  </Button>
                  <Button
                    variant="secondary"
                    onClick={() => handleAction(project.id, 'reprocess')}
                    disabled={loading}
                  >
                    Reprocess
                  </Button>
                  <Button
                    variant="secondary"
                    onClick={() => navigate(`/projects/${project.id}`)}
                  >
                    View Details
                  </Button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </Layout>
  );
};

