
import React, { useState } from 'react';
import type { SearchResult, GroundingChunk } from '../types';
import { searchWithGrounding } from '../services/geminiService';
import { Spinner } from './Spinner';
import { SearchIcon, LinkIcon } from './icons';

interface GroundedSearchProps {
  videoSummary: string;
}

const GroundedSearch: React.FC<GroundedSearchProps> = ({ videoSummary }) => {
  const [query, setQuery] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<SearchResult | null>(null);

  const handleSearch = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!query.trim()) return;

    setIsLoading(true);
    setError(null);
    setResult(null);

    try {
      const fullQuery = `Based on the context of a video summarized as: "${videoSummary}", answer the following question: ${query}`;
      const { text, groundingMetadata } = await searchWithGrounding(fullQuery);
      
      const sources = groundingMetadata?.groundingChunks?.filter(c => c.web) || [];

      setResult({
        answer: text,
        sources,
      });

    } catch (err) {
      setError(err instanceof Error ? err.message : 'An unknown error occurred.');
    } finally {
      setIsLoading(false);
    }
  };

  const getFaviconUrl = (url: string) => {
    try {
      const hostname = new URL(url).hostname;
      return `https://www.google.com/s2/favicons?domain=${hostname}&sz=32`;
    } catch {
      return '';
    }
  };

  return (
    <div className="bg-base-200 p-4 sm:p-6 rounded-lg shadow-lg">
      <h2 className="text-lg font-semibold mb-3 text-gray-300">3. Ask a Follow-up Question</h2>
      <p className="text-sm text-gray-400 mb-4">Get up-to-date information related to the video content, powered by Google Search.</p>
      
      <form onSubmit={handleSearch} className="flex items-center gap-2">
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="e.g., What are the latest trends in this topic?"
          className="w-full bg-base-100 border border-base-300 rounded-md py-2 px-3 text-gray-200 focus:outline-none focus:ring-2 focus:ring-brand-primary transition"
        />
        <button
          type="submit"
          disabled={isLoading}
          className="bg-brand-secondary hover:bg-brand-secondary/90 text-white font-bold py-2 px-4 rounded-md flex items-center justify-center gap-2 transition-all duration-300 disabled:bg-base-300 disabled:cursor-not-allowed"
        >
          {isLoading ? <Spinner /> : <SearchIcon className="w-5 h-5"/>}
        </button>
      </form>
      
      {error && <p className="text-red-400 mt-4 text-center">{error}</p>}

      {isLoading && (
        <div className="mt-6 text-center text-gray-400">
            <p>Searching for the most up-to-date info...</p>
        </div>
      )}

      {result && (
        <div className="mt-6">
          <h3 className="text-md font-semibold text-gray-200 mb-2">Answer:</h3>
          <p className="bg-base-100 p-4 rounded-md text-gray-300 whitespace-pre-wrap">{result.answer}</p>

          {result.sources.length > 0 && (
            <div className="mt-4">
              <h4 className="text-md font-semibold text-gray-200 mb-2">Sources:</h4>
              <ul className="space-y-2">
                {/* FIX: Check for source.web.uri as it is now optional in the GroundingChunk type. */}
                {result.sources.map((source, index) => source.web && source.web.uri && (
                  <li key={index}>
                    <a
                      href={source.web.uri}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-3 bg-base-100 p-3 rounded-md hover:bg-base-300 transition-colors duration-200"
                    >
                      <img src={getFaviconUrl(source.web.uri)} alt="" className="w-5 h-5 rounded-full flex-shrink-0" />
                      <span className="text-brand-primary truncate hover:underline text-sm">{source.web.title || source.web.uri}</span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default GroundedSearch;
