import { useState, useEffect } from 'react';
import { mockProjects } from '../services/mockData';
import { Layout } from '../components/Layout';
import { ProjectCard } from '../components/ProjectCard';
import { Project } from '../types';

export const ProjectsPage = () => {
  const [projects, setProjects] = useState<Project[]>([]);
  const [filter, setFilter] = useState<'all' | 'published' | 'under_review'>('all');
  const [department, setDepartment] = useState<string>('all');

  useEffect(() => {
    setProjects(mockProjects);
  }, []);

  const filteredProjects = projects.filter(project => {
    if (filter !== 'all' && project.status !== filter) return false;
    if (department !== 'all' && project.department !== department) return false;
    return true;
  });

  return (
    <Layout>
      <div className="mb-8">
        <h1 className="text-page-title font-semibold mb-2">Projects</h1>
        <p className="text-text-secondary-light dark:text-text-secondary-dark">
          Browse all academic projects in the repository
        </p>
      </div>

      <div className="card-academic p-6 mb-6">
        <div className="grid md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium mb-2">Status</label>
            <select
              value={filter}
              onChange={(e) => setFilter(e.target.value as any)}
              className="w-full px-4 py-2 border border-border-light dark:border-border-dark rounded-md bg-surface-light dark:bg-surface-dark text-text-primary-light dark:text-text-primary-dark"
            >
              <option value="all">All Status</option>
              <option value="published">Published</option>
              <option value="under_review">Under Review</option>
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium mb-2">Department</label>
            <select
              value={department}
              onChange={(e) => setDepartment(e.target.value)}
              className="w-full px-4 py-2 border border-border-light dark:border-border-dark rounded-md bg-surface-light dark:bg-surface-dark text-text-primary-light dark:text-text-primary-dark"
            >
              <option value="all">All Departments</option>
              <option value="Computer Science">Computer Science</option>
              <option value="Information Technology">Information Technology</option>
              <option value="Electrical Engineering">Electrical Engineering</option>
            </select>
          </div>
        </div>
      </div>

      <div className="mb-4">
        <p className="text-text-secondary-light dark:text-text-secondary-dark">
          Showing {filteredProjects.length} project{filteredProjects.length !== 1 ? 's' : ''}
        </p>
      </div>

      <div className="space-y-4">
        {filteredProjects.map((project) => (
          <ProjectCard key={project.id} project={project} />
        ))}
      </div>
    </Layout>
  );
};

