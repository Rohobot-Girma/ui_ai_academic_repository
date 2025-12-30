import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Project, Review, Comment } from '../types';
import { mockProjectService, mockReviewService, mockAIService } from '../services/mockData';
import { Layout } from '../components/Layout';
import { Button } from '../components/Button';

export const ProjectDetailPage = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [project, setProject] = useState<Project | null>(null);
  const [reviews, setReviews] = useState<Review[]>([]);
  const [comments, setComments] = useState<Comment[]>([]);
  const [loading, setLoading] = useState(true);
  const [newComment, setNewComment] = useState('');
  const [plagiarismReport, setPlagiarismReport] = useState<any>(null);

  useEffect(() => {
    const loadData = async () => {
      if (!id) return;
      
      try {
        const projectData = await mockProjectService.getProject(id);
        if (projectData) {
          setProject(projectData);
          const reviewsData = await mockReviewService.getReviews(id);
          setReviews(reviewsData);
          const commentsData = await mockReviewService.getComments(id);
          setComments(commentsData);
          
          try {
            const report = await mockAIService.getPlagiarismReport(id);
            setPlagiarismReport(report);
          } catch (err) {
            // Report not available
          }
        }
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    loadData();
  }, [id]);

  const handleCommentSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newComment.trim() || !id) return;

    try {
      // Flow 8: Submit comment
      const comment = await mockReviewService.submitComment(id, newComment);
      setComments(prev => [...prev, comment]);
      setNewComment('');
    } catch (err) {
      console.error(err);
    }
  };

  const handleDownload = () => {
    // Flow 10: Project Download
    if (project) {
      window.open(project.fileUrl, '_blank');
    }
  };

  if (loading) {
    return (
      <Layout>
        <div className="text-center py-12">Loading...</div>
      </Layout>
    );
  }

  if (!project) {
    return (
      <Layout>
        <div className="text-center py-12">
          <p className="text-text-secondary-light dark:text-text-secondary-dark mb-4">
            Project not found
          </p>
          <Button onClick={() => navigate('/projects')}>Back to Projects</Button>
        </div>
      </Layout>
    );
  }

  const averageScore = reviews.length > 0
    ? reviews.reduce((sum, r) => sum + r.score, 0) / reviews.length
    : 0;

  return (
    <Layout>
      <div className="max-w-4xl mx-auto">
        <Button variant="secondary" onClick={() => navigate(-1)} className="mb-6">
          ← Back
        </Button>

        <div className="card-academic p-8 mb-6">
          <div className="flex justify-between items-start mb-6">
            <div className="flex-1">
              <h1 className="text-page-title font-semibold mb-4">{project.title}</h1>
              <div className="flex flex-wrap gap-4 text-metadata text-text-secondary-light dark:text-text-secondary-dark mb-4">
                <span>Author: {project.author}</span>
                <span>Department: {project.department}</span>
                <span>Year: {project.year}</span>
                <span className={`px-3 py-1 rounded-md text-xs font-medium ${
                  project.status === 'published' 
                    ? 'bg-green-100 dark:bg-green-900 text-green-800 dark:text-green-200'
                    : 'bg-yellow-100 dark:bg-yellow-900 text-yellow-800 dark:text-yellow-200'
                }`}>
                  {project.status.replace('_', ' ')}
                </span>
              </div>
            </div>
            <Button onClick={handleDownload}>Download PDF</Button>
          </div>

          <div className="mb-6">
            <h2 className="text-section font-semibold mb-3">Abstract</h2>
            <p className="text-abstract text-text-secondary-light dark:text-text-secondary-dark leading-relaxed font-serif">
              {project.abstract}
            </p>
          </div>

          {plagiarismReport && (
            <div className="mb-6 p-4 bg-primary-light dark:bg-primary/20 rounded-md">
              <h3 className="font-semibold mb-2">Plagiarism Report</h3>
              <p className="text-sm text-text-secondary-light dark:text-text-secondary-dark">
                Similarity Score: {(plagiarismReport.similarityScore * 100).toFixed(1)}%
              </p>
            </div>
          )}
        </div>

        {/* Reviews Section */}
        <div className="card-academic p-6 mb-6">
          <h2 className="text-section font-semibold mb-4">
            Reviews {reviews.length > 0 && `(${reviews.length})`}
          </h2>
          {reviews.length > 0 ? (
            <div className="space-y-4">
              {reviews.map((review) => (
                <div key={review.id} className="border-b border-border-light dark:border-border-dark pb-4 last:border-0">
                  <div className="flex justify-between items-start mb-2">
                    <span className="font-medium">{review.reviewerName}</span>
                    <span className="text-primary dark:text-primary-dark font-semibold">
                      {review.score}/5.0
                    </span>
                  </div>
                  <p className="text-body text-text-secondary-light dark:text-text-secondary-dark">
                    {review.comments}
                  </p>
                  <p className="text-metadata text-text-muted-light dark:text-text-muted-dark mt-2">
                    {new Date(review.createdAt).toLocaleDateString()}
                  </p>
                </div>
              ))}
              {averageScore > 0 && (
                <div className="mt-4 p-4 bg-primary-light dark:bg-primary/20 rounded-md">
                  <p className="font-semibold">
                    Average Score: {averageScore.toFixed(1)}/5.0
                  </p>
                </div>
              )}
            </div>
          ) : (
            <p className="text-text-secondary-light dark:text-text-secondary-dark">
              No reviews yet.
            </p>
          )}
        </div>

        {/* Comments Section */}
        <div className="card-academic p-6">
          <h2 className="text-section font-semibold mb-4">
            Comments ({comments.length})
          </h2>
          
          <form onSubmit={handleCommentSubmit} className="mb-6">
            <textarea
              value={newComment}
              onChange={(e) => setNewComment(e.target.value)}
              placeholder="Add a comment..."
              rows={3}
              className="w-full px-4 py-2 border border-border-light dark:border-border-dark rounded-md bg-surface-light dark:bg-surface-dark text-text-primary-light dark:text-text-primary-dark focus:outline-none focus:ring-2 focus:ring-primary dark:focus:ring-primary-dark mb-2"
            />
            <Button type="submit" disabled={!newComment.trim()}>
              Post Comment
            </Button>
          </form>

          <div className="space-y-4">
            {comments.map((comment) => (
              <div key={comment.id} className="border-l-2 border-primary dark:border-primary-dark pl-4">
                <div className="flex justify-between items-start mb-1">
                  <span className="font-medium">{comment.userName}</span>
                  <span className="text-metadata text-text-muted-light dark:text-text-muted-dark">
                    {new Date(comment.createdAt).toLocaleDateString()}
                  </span>
                </div>
                <p className="text-body text-text-secondary-light dark:text-text-secondary-dark">
                  {comment.content}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </Layout>
  );
};

