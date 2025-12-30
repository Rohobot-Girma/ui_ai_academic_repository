import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { mockProjectService } from '../services/mockData';
import { Layout } from '../components/Layout';
import { Button } from '../components/Button';
import { Project } from '../types';

export const UploadPage = () => {
  const navigate = useNavigate();
  const [file, setFile] = useState<File | null>(null);
  const [title, setTitle] = useState('');
  const [abstract, setAbstract] = useState('');
  const [department, setDepartment] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [status, setStatus] = useState<'idle' | 'uploading' | 'processing' | 'success' | 'failed'>('idle');

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFile = e.target.files?.[0];
    if (!selectedFile) return;

    // Flow 3: File format validation
    if (selectedFile.type !== 'application/pdf') {
      setError('Invalid file format. Please upload a PDF file.');
      return;
    }

    // Flow 3: File size validation (10MB limit)
    if (selectedFile.size > 10 * 1024 * 1024) {
      setError('File size exceeds 10MB limit.');
      return;
    }

    setFile(selectedFile);
    setError('');
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (!file || !title || !abstract || !department) {
      setError('Please fill in all fields and select a file.');
      return;
    }

    setLoading(true);
    setStatus('uploading');

    try {
      const project = await mockProjectService.uploadProject(file, {
        title,
        abstract,
        department,
        year: new Date().getFullYear(),
        author: 'Current User',
      } as Partial<Project>);

      setStatus('processing');
      
      setTimeout(() => {
        setStatus('success');
        setTimeout(() => {
          navigate(`/projects/${project.id}`);
        }, 2000);
      }, 3000);

    } catch (err) {
      setStatus('failed');
      setError('Upload failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <Layout>
      <div className="max-w-3xl mx-auto">
        <h1 className="text-page-title font-semibold mb-2">Upload Project</h1>
        <p className="text-text-secondary-light dark:text-text-secondary-dark mb-8">
          Submit your academic project to the repository
        </p>

        <form onSubmit={handleSubmit} className="card-academic p-6 space-y-6">
          {error && (
            <div className="bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 text-red-800 dark:text-red-200 px-4 py-3 rounded-md">
              {error}
            </div>
          )}

          {status === 'uploading' && (
            <div className="bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 text-blue-800 dark:text-blue-200 px-4 py-3 rounded-md">
              Uploading file...
            </div>
          )}

          {status === 'processing' && (
            <div className="bg-yellow-50 dark:bg-yellow-900/20 border border-yellow-200 dark:border-yellow-800 text-yellow-800 dark:text-yellow-200 px-4 py-3 rounded-md">
              Processing document with AI... This may take a few moments.
            </div>
          )}

          {status === 'success' && (
            <div className="bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800 text-green-800 dark:text-green-200 px-4 py-3 rounded-md">
              Project uploaded successfully! Processing complete.
            </div>
          )}

          <div>
            <label htmlFor="file" className="block text-sm font-medium mb-2">
              PDF File *
            </label>
            <input
              type="file"
              id="file"
              accept=".pdf"
              onChange={handleFileChange}
              required
              className="w-full px-4 py-2 border border-border-light dark:border-border-dark rounded-md bg-surface-light dark:bg-surface-dark text-text-primary-light dark:text-text-primary-dark"
            />
            {file && (
              <p className="text-sm text-text-secondary-light dark:text-text-secondary-dark mt-2">
                Selected: {file.name} ({(file.size / 1024 / 1024).toFixed(2)} MB)
              </p>
            )}
          </div>

          <div>
            <label htmlFor="title" className="block text-sm font-medium mb-2">
              Title *
            </label>
            <input
              type="text"
              id="title"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              required
              className="w-full px-4 py-2 border border-border-light dark:border-border-dark rounded-md bg-surface-light dark:bg-surface-dark text-text-primary-light dark:text-text-primary-dark focus:outline-none focus:ring-2 focus:ring-primary dark:focus:ring-primary-dark"
            />
          </div>

          <div>
            <label htmlFor="department" className="block text-sm font-medium mb-2">
              Department *
            </label>
            <select
              id="department"
              value={department}
              onChange={(e) => setDepartment(e.target.value)}
              required
              className="w-full px-4 py-2 border border-border-light dark:border-border-dark rounded-md bg-surface-light dark:bg-surface-dark text-text-primary-light dark:text-text-primary-dark focus:outline-none focus:ring-2 focus:ring-primary dark:focus:ring-primary-dark"
            >
              <option value="">Select Department</option>
              <option value="Computer Science">Computer Science</option>
              <option value="Information Technology">Information Technology</option>
              <option value="Electrical Engineering">Electrical Engineering</option>
              <option value="Software Engineering">Software Engineering</option>
            </select>
          </div>

          <div>
            <label htmlFor="abstract" className="block text-sm font-medium mb-2">
              Abstract *
            </label>
            <textarea
              id="abstract"
              value={abstract}
              onChange={(e) => setAbstract(e.target.value)}
              required
              rows={6}
              className="w-full px-4 py-2 border border-border-light dark:border-border-dark rounded-md bg-surface-light dark:bg-surface-dark text-text-primary-light dark:text-text-primary-dark focus:outline-none focus:ring-2 focus:ring-primary dark:focus:ring-primary-dark"
              placeholder="Enter project abstract..."
            />
          </div>

          <Button type="submit" disabled={loading || status !== 'idle'} className="w-full">
            {loading ? 'Uploading...' : 'Upload Project'}
          </Button>
        </form>
      </div>
    </Layout>
  );
};

