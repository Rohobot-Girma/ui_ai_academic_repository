import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { mockProjectService, mockReviewService } from '../services/mockData';
import { Layout } from '../components/Layout';
import { Button } from '../components/Button';
import { Project } from '../types';

export const ReviewPage = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [project, setProject] = useState<Project | null>(null);
  const [score, setScore] = useState<number>(0);
  const [comments, setComments] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [alreadyReviewed, setAlreadyReviewed] = useState(false);

  useEffect(() => {
    const loadProject = async () => {
      if (!id) return;
      try {
        const projectData = await mockProjectService.getProject(id);
        setProject(projectData || null);
        
        // Flow 7: Check if already reviewed
        const reviews = await mockReviewService.getReviews(id);
        const currentUser = JSON.parse(localStorage.getItem('user') || '{}');
        const userReview = reviews.find(r => r.reviewerId === currentUser.id);
        if (userReview) {
          setAlreadyReviewed(true);
          setScore(userReview.score);
          setComments(userReview.comments);
        }
      } catch (err) {
        console.error(err);
      }
    };
    loadProject();
  }, [id]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!id) return;

    // Flow 7: Validate reviewer authorization
    const user = JSON.parse(localStorage.getItem('user') || '{}');
    if (user.role !== 'Faculty' && user.role !== 'Admin') {
      setError('Only faculty and admins can submit reviews.');
      return;
    }

    if (score === 0) {
      setError('Please provide a score.');
      return;
    }

    setLoading(true);
    setError('');

    try {
      await mockReviewService.submitReview(id, score, comments);
      
      // Flow 4: Check if status should transition
      const allReviews = await mockReviewService.getReviews(id);
      const averageScore = allReviews.reduce((sum, r) => sum + r.score, 0) / allReviews.length;
      
      if (allReviews.length >= 2 && averageScore >= 4.0) {
        alert('Review submitted! Project meets approval threshold and will be published.');
      } else {
        alert('Review submitted successfully!');
      }
      
      navigate(`/projects/${id}`);
    } catch (err) {
      setError('Failed to submit review. You may have already reviewed this project.');
    } finally {
      setLoading(false);
    }
  };

  if (!project) {
    return (
      <Layout>
        <div className="text-center py-12">Loading...</div>
      </Layout>
    );
  }

  if (alreadyReviewed) {
    return (
      <Layout>
        <div className="max-w-2xl mx-auto">
          <div className="card-academic p-6">
            <h2 className="text-section font-semibold mb-4">You have already reviewed this project</h2>
            <p className="text-text-secondary-light dark:text-text-secondary-dark mb-4">
              Your previous review: {score}/5.0
            </p>
            <p className="text-body text-text-secondary-light dark:text-text-secondary-dark mb-6">
              {comments}
            </p>
            <Button onClick={() => navigate(`/projects/${id}`)}>Back to Project</Button>
          </div>
        </div>
      </Layout>
    );
  }

  return (
    <Layout>
      <div className="max-w-3xl mx-auto">
        <h1 className="text-page-title font-semibold mb-2">Review Project</h1>
        
        <div className="card-academic p-6 mb-6">
          <h2 className="text-xl font-semibold mb-2">{project.title}</h2>
          <p className="text-text-secondary-light dark:text-text-secondary-dark mb-4">
            {project.author} • {project.department} • {project.year}
          </p>
          <p className="text-abstract text-text-secondary-light dark:text-text-secondary-dark">
            {project.abstract}
          </p>
        </div>

        <form onSubmit={handleSubmit} className="card-academic p-6">
          {error && (
            <div className="bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 text-red-800 dark:text-red-200 px-4 py-3 rounded-md mb-6">
              {error}
            </div>
          )}

          <div className="mb-6">
            <label className="block text-sm font-medium mb-4">
              Score (1-5) *
            </label>
            <div className="flex gap-2">
              {[1, 2, 3, 4, 5].map((num) => (
                <button
                  key={num}
                  type="button"
                  onClick={() => setScore(num)}
                  className={`w-12 h-12 rounded-md font-semibold transition-colors ${
                    score === num
                      ? 'bg-primary dark:bg-primary-dark text-white'
                      : 'bg-primary-light dark:bg-primary/20 text-text-primary-light dark:text-text-primary-dark hover:bg-primary dark:hover:bg-primary-dark hover:text-white'
                  }`}
                >
                  {num}
                </button>
              ))}
            </div>
            {score > 0 && (
              <p className="text-sm text-text-secondary-light dark:text-text-secondary-dark mt-2">
                Selected: {score}/5.0
              </p>
            )}
          </div>

          <div className="mb-6">
            <label htmlFor="comments" className="block text-sm font-medium mb-2">
              Comments *
            </label>
            <textarea
              id="comments"
              value={comments}
              onChange={(e) => setComments(e.target.value)}
              required
              rows={6}
              className="w-full px-4 py-2 border border-border-light dark:border-border-dark rounded-md bg-surface-light dark:bg-surface-dark text-text-primary-light dark:text-text-primary-dark focus:outline-none focus:ring-2 focus:ring-primary dark:focus:ring-primary-dark"
              placeholder="Provide detailed feedback on the project..."
            />
          </div>

          <div className="flex gap-4">
            <Button type="submit" disabled={loading || score === 0}>
              {loading ? 'Submitting...' : 'Submit Review'}
            </Button>
            <Button variant="secondary" onClick={() => navigate(`/projects/${id}`)}>
              Cancel
            </Button>
          </div>
        </form>
      </div>
    </Layout>
  );
};

