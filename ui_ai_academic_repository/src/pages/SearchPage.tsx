import { useState } from 'react';
import { mockSearchService } from '../services/mockData';
import { Layout } from '../components/Layout';
import { ProjectCard } from '../components/ProjectCard';
import { Button } from '../components/Button';
import { SearchResult } from '../types';

export const SearchPage = () => {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState<SearchResult[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [searchType, setSearchType] = useState<'keyword' | 'semantic'>('semantic');

  const handleSearch = async (e: React.FormEvent) => {
    e.preventDefault();
    
    // Flow 5: Query validation
    if (!query.trim()) {
      setError('Please enter a search query');
      return;
    }

    setError('');
    setLoading(true);

    try {
      let searchResults: SearchResult[];
      
      if (searchType === 'semantic') {
        searchResults = await mockSearchService.semanticSearch(query);
      } else {
        searchResults = await mockSearchService.search(query);
      }

      // Flow 5: Check if results found
      if (searchResults.length === 0) {
        setError('No results found. Try different keywords.');
      } else {
        setResults(searchResults);
      }
    } catch (err) {
      // Flow 5: AI service unavailable - fallback
      setError('Semantic search unavailable. Falling back to keyword search...');
      try {
        const fallbackResults = await mockSearchService.search(query);
        setResults(fallbackResults);
      } catch (fallbackErr) {
        setError('Search failed. Please try again.');
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <Layout>
      <div className="max-w-4xl mx-auto">
        <h1 className="text-page-title font-semibold mb-2">Search Repository</h1>
        <p className="text-text-secondary-light dark:text-text-secondary-dark mb-8">
          Search academic projects using semantic or keyword search
        </p>

        <form onSubmit={handleSearch} className="card-academic p-6 mb-6">
          <div className="flex gap-4 mb-4">
            <div className="flex-1">
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Enter your search query..."
                className="w-full px-4 py-2 border border-border-light dark:border-border-dark rounded-md bg-surface-light dark:bg-surface-dark text-text-primary-light dark:text-text-primary-dark focus:outline-none focus:ring-2 focus:ring-primary dark:focus:ring-primary-dark"
              />
            </div>
            <Button type="submit" disabled={loading}>
              {loading ? 'Searching...' : 'Search'}
            </Button>
          </div>

          <div className="flex gap-4">
            <label className="flex items-center">
              <input
                type="radio"
                value="semantic"
                checked={searchType === 'semantic'}
                onChange={(e) => setSearchType(e.target.value as 'semantic')}
                className="mr-2"
              />
              <span className="text-sm">Semantic Search</span>
            </label>
            <label className="flex items-center">
              <input
                type="radio"
                value="keyword"
                checked={searchType === 'keyword'}
                onChange={(e) => setSearchType(e.target.value as 'keyword')}
                className="mr-2"
              />
              <span className="text-sm">Keyword Search</span>
            </label>
          </div>

          {error && (
            <div className={`mt-4 px-4 py-3 rounded-md ${
              error.includes('No results') 
                ? 'bg-yellow-50 dark:bg-yellow-900/20 border border-yellow-200 dark:border-yellow-800 text-yellow-800 dark:text-yellow-200'
                : 'bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 text-red-800 dark:text-red-200'
            }`}>
              {error}
            </div>
          )}
        </form>

        {results.length > 0 && (
          <div>
            <h2 className="text-section font-semibold mb-4">
              Search Results ({results.length})
            </h2>
            <div className="space-y-4">
              {results.map((result) => (
                <div key={result.project.id}>
                  <ProjectCard project={result.project} />
                  <p className="text-sm text-text-secondary-light dark:text-text-secondary-dark mt-2 ml-6">
                    Relevance: {(result.relevanceScore * 100).toFixed(1)}% • {result.snippet}
                  </p>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </Layout>
  );
};

