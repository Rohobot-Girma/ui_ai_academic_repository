import { Link } from 'react-router-dom';
import { Project } from '../types';

interface ProjectCardProps {
  project: Project;
}

export const ProjectCard = ({ project }: ProjectCardProps) => {
  const statusColors = {
    uploaded: 'bg-gray-100 dark:bg-gray-800 text-gray-800 dark:text-gray-200',
    processing: 'bg-yellow-100 dark:bg-yellow-900 text-yellow-800 dark:text-yellow-200',
    processed: 'bg-blue-100 dark:bg-blue-900 text-blue-800 dark:text-blue-200',
    under_review: 'bg-purple-100 dark:bg-purple-900 text-purple-800 dark:text-purple-200',
    published: 'bg-green-100 dark:bg-green-900 text-green-800 dark:text-green-200',
    rejected: 'bg-red-100 dark:bg-red-900 text-red-800 dark:text-red-200',
  };

  return (
    <div className="card-academic p-6 hover:border-primary dark:hover:border-primary-dark transition-colors">
      <div className="flex justify-between items-start mb-4">
        <div className="flex-1">
          <Link
            to={`/projects/${project.id}`}
            className="text-xl font-semibold text-text-primary-light dark:text-text-primary-dark hover:text-primary dark:hover:text-primary-dark mb-2 block"
          >
            {project.title}
          </Link>
          <p className="text-sm text-text-secondary-light dark:text-text-secondary-dark mb-2">
            {project.author} • {project.department} • {project.year}
          </p>
        </div>
        <span className={`px-3 py-1 rounded-md text-xs font-medium ${statusColors[project.status]}`}>
          {project.status.replace('_', ' ')}
        </span>
      </div>
      <p className="text-abstract text-text-secondary-light dark:text-text-secondary-dark mb-4 line-clamp-3">
        {project.abstract}
      </p>
      <div className="flex items-center justify-between">
        <span className="text-metadata text-text-muted-light dark:text-text-muted-dark">
          Updated {new Date(project.updatedAt).toLocaleDateString()}
        </span>
        <Link
          to={`/projects/${project.id}`}
          className="text-primary dark:text-primary-dark hover:opacity-80 text-sm font-medium transition-opacity"
        >
          Read more →
        </Link>
      </div>
    </div>
  );
};

