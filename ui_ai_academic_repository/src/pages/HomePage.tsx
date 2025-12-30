import { Link } from 'react-router-dom';
import { Layout } from '../components/Layout';
import { Button } from '../components/Button';
import { ProjectCard } from '../components/ProjectCard';
import { mockProjects } from '../services/mockData';
import { 
  Search, 
  Upload, 
  BookOpen, 
  Shield, 
  Brain, 
  FileText, 
  Users, 
  TrendingUp,
  ArrowRight,
  Sparkles
} from 'lucide-react';

export const HomePage = () => {
  const featuredProjects = mockProjects.filter(p => p.status === 'published').slice(0, 3);

  return (
    <>
      <Layout>
        {/* Hero Section */}
        <div className="text-center mb-16 relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-primary/5 dark:from-primary-dark/10 to-accent/5 dark:to-accent-dark/10 -z-10"></div>
          <div className="relative z-10">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary-light dark:bg-primary/20 text-primary dark:text-primary-dark text-sm font-medium mb-6 animate-fade-in">
              <Sparkles className="w-4 h-4" />
              <span>AI-Powered Academic Repository</span>
            </div>
            <h1 className="text-5xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-primary dark:from-primary-dark to-accent dark:to-accent-dark bg-clip-text text-transparent animate-slide-up">
              Discover, Share & Research
            </h1>
            <p className="text-xl text-text-secondary-light dark:text-text-secondary-dark max-w-3xl mx-auto mb-8 leading-relaxed">
              A centralized platform for managing and analyzing academic projects at Addis Ababa University.
              Explore cutting-edge research, submit your work, and leverage AI-powered search and analysis.
            </p>
            <div className="flex gap-4 justify-center flex-wrap">
              <Link to="/search">
                <Button className="group">
                  <Search className="w-4 h-4 inline mr-2 group-hover:translate-x-1 transition-transform" />
                  Search Projects
                </Button>
              </Link>
              <Link to="/upload">
                <Button variant="secondary" className="group">
                  <Upload className="w-4 h-4 inline mr-2 group-hover:translate-y-[-2px] transition-transform" />
                  Upload Project
                </Button>
              </Link>
              <Link to="/chat">
                <Button variant="secondary" className="group">
                  <Brain className="w-4 h-4 inline mr-2 group-hover:rotate-12 transition-transform" />
                  AI Assistant
                </Button>
              </Link>
            </div>
          </div>
        </div>

        {/* Features Grid */}
        <div className="grid md:grid-cols-3 gap-6 mb-16">
          <div className="card-academic p-8 hover:border-primary dark:hover:border-primary-dark transition-all group cursor-pointer">
            <div className="w-12 h-12 rounded-lg bg-primary-light dark:bg-primary/20 text-primary dark:text-primary-dark flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
              <Search className="w-6 h-6" />
            </div>
            <h3 className="text-section font-semibold mb-3">Semantic Search</h3>
            <p className="text-body text-text-secondary-light dark:text-text-secondary-dark mb-4">
              Find relevant projects using AI-powered semantic search that understands context and meaning beyond keywords.
            </p>
            <Link to="/search" className="text-primary dark:text-primary-dark hover:opacity-80 inline-flex items-center gap-1 font-medium transition-opacity">
              Try Search <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="card-academic p-8 hover:border-primary dark:hover:border-primary-dark transition-all group cursor-pointer">
            <div className="w-12 h-12 rounded-lg bg-accent-light dark:bg-accent-dark/20 text-accent dark:text-accent-dark flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
              <Brain className="w-6 h-6" />
            </div>
            <h3 className="text-section font-semibold mb-3">AI Chat Assistant</h3>
            <p className="text-body text-text-secondary-light dark:text-text-secondary-dark mb-4">
              Ask questions about projects and get intelligent answers powered by RAG (Retrieval-Augmented Generation) technology.
            </p>
            <Link to="/chat" className="text-primary dark:text-primary-dark hover:opacity-80 inline-flex items-center gap-1 font-medium transition-opacity">
              Start Chatting <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="card-academic p-8 hover:border-primary dark:hover:border-primary-dark transition-all group cursor-pointer">
            <div className="w-12 h-12 rounded-lg bg-green-100 dark:bg-green-900/20 text-green-600 dark:text-green-400 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
              <Shield className="w-6 h-6" />
            </div>
            <h3 className="text-section font-semibold mb-3">Plagiarism Detection</h3>
            <p className="text-body text-text-secondary-light dark:text-text-secondary-dark mb-4">
              Advanced plagiarism detection using MinHash fingerprinting and semantic similarity analysis for academic integrity.
            </p>
            <Link to="/projects" className="text-primary dark:text-primary-dark hover:opacity-80 inline-flex items-center gap-1 font-medium transition-opacity">
              View Projects <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>

        {/* Stats Section */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-16">
          <div className="text-center">
            <div className="text-4xl font-bold text-primary dark:text-primary-dark mb-2">500+</div>
            <div className="text-text-secondary-light dark:text-text-secondary-dark">Projects</div>
          </div>
          <div className="text-center">
            <div className="text-4xl font-bold text-primary dark:text-primary-dark mb-2">200+</div>
            <div className="text-text-secondary-light dark:text-text-secondary-dark">Researchers</div>
          </div>
          <div className="text-center">
            <div className="text-4xl font-bold text-primary dark:text-primary-dark mb-2">50+</div>
            <div className="text-text-secondary-light dark:text-text-secondary-dark">Departments</div>
          </div>
          <div className="text-center">
            <div className="text-4xl font-bold text-primary dark:text-primary-dark mb-2">24/7</div>
            <div className="text-text-secondary-light dark:text-text-secondary-dark">AI Support</div>
          </div>
        </div>

        {/* How It Works */}
        <div className="mb-16">
          <h2 className="text-section font-semibold mb-8 text-center">How It Works</h2>
          <div className="grid md:grid-cols-4 gap-6">
            {[
              { icon: Upload, title: 'Upload', desc: 'Submit your academic project' },
              { icon: Brain, title: 'AI Processing', desc: 'Automatic analysis & indexing' },
              { icon: Users, title: 'Peer Review', desc: 'Faculty review & feedback' },
              { icon: BookOpen, title: 'Publish', desc: 'Share with the community' },
            ].map((step, idx) => (
              <div key={idx} className="text-center">
                <div className="w-16 h-16 rounded-full bg-primary-light dark:bg-primary/20 text-primary dark:text-primary-dark flex items-center justify-center mx-auto mb-4">
                  <step.icon className="w-8 h-8" />
                </div>
                <div className="w-8 h-8 rounded-full bg-primary dark:bg-primary-dark text-white flex items-center justify-center mx-auto mb-2 text-sm font-bold">
                  {idx + 1}
                </div>
                <h3 className="font-semibold mb-2">{step.title}</h3>
                <p className="text-sm text-text-secondary-light dark:text-text-secondary-dark">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Featured Projects */}
        {featuredProjects.length > 0 && (
          <div>
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-section font-semibold">Featured Projects</h2>
              <Link to="/projects" className="text-primary dark:text-primary-dark hover:opacity-80 inline-flex items-center gap-1 transition-opacity">
                View All <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
            <div className="space-y-4">
              {featuredProjects.map((project) => (
                <ProjectCard key={project.id} project={project} />
              ))}
            </div>
          </div>
        )}
      </Layout>
    </>
  );
};
