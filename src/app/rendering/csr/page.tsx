'use client';

import React, { useState, useEffect } from 'react';
import { Movie, fetchMovies } from '@/lib/mockApi';

export default function CSRExample() {
  const [movies, setMovies] = useState<Movie[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Client-side data fetching
  useEffect(() => {
    const loadMovies = async () => {
      try {
        setLoading(true);
        const moviesData = await fetchMovies();
        setMovies(moviesData);
      } catch (err) {
        setError('Failed to load movies');
      } finally {
        setLoading(false);
      }
    };

    loadMovies();
  }, []);

  const refreshData = async () => {
    setLoading(true);
    const moviesData = await fetchMovies();
    setMovies(moviesData);
    setLoading(false);
  };

  return (
    <div className="max-w-4xl mx-auto p-6">
      <div className="bg-blue-50 border border-blue-200 rounded-lg p-6 mb-6">
        <h1 className="text-3xl font-bold text-blue-800 mb-2">
          🔄 Client-Side Rendering (CSR)
        </h1>
        <p className="text-blue-700 mb-4">
          Data is fetched in the browser after the page loads. Users see loading states and the page is interactive immediately.
        </p>
        
        <div className="bg-white p-4 rounded border">
          <h3 className="font-semibold text-blue-800 mb-2">How CSR Works:</h3>
          <ol className="list-decimal list-inside space-y-1 text-sm text-blue-700">
            <li>Browser receives empty HTML shell</li>
            <li>JavaScript loads and executes</li>
            <li>useEffect triggers API calls</li>
            <li>Component re-renders with data</li>
          </ol>
        </div>
      </div>

      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold">Now Playing (CSR)</h2>
        <button
          onClick={refreshData}
          disabled={loading}
          className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 disabled:opacity-50"
        >
          {loading ? 'Loading...' : 'Refresh Data'}
        </button>
      </div>

      {loading && (
        <div className="flex items-center justify-center py-12">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
          <span className="ml-3 text-gray-600">Loading movies...</span>
        </div>
      )}

      {error && (
        <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded mb-6">
          {error}
        </div>
      )}

      {!loading && !error && (
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {movies.map((movie) => (
            <div key={movie.id} className="bg-white rounded-lg shadow-md p-6 border">
              <div className="text-4xl mb-3 text-center">{movie.poster}</div>
              <h3 className="font-bold text-lg mb-2">{movie.title}</h3>
              <p className="text-gray-600 text-sm mb-2">{movie.genre} • {movie.year}</p>
              <p className="text-yellow-600 font-semibold mb-2">⭐ {movie.rating}/10</p>
              <p className="text-gray-700 text-sm mb-4">{movie.description}</p>
              <div className="border-t pt-3">
                <p className="text-sm font-semibold text-gray-700 mb-2">Showtimes:</p>
                <div className="flex flex-wrap gap-2">
                  {movie.showtimes.map((time, index) => (
                    <span
                      key={index}
                      className="px-2 py-1 bg-blue-100 text-blue-800 text-xs rounded"
                    >
                      {time}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      <div className="mt-8 bg-gray-50 p-6 rounded-lg">
        <h3 className="font-bold text-gray-800 mb-3">CSR Characteristics:</h3>
        <div className="grid md:grid-cols-2 gap-4 text-sm">
          <div>
            <h4 className="font-semibold text-green-700 mb-2">✅ Advantages:</h4>
            <ul className="space-y-1 text-green-600">
              <li>• Fast subsequent page loads</li>
              <li>• Rich interactions</li>
              <li>• Reduced server load</li>
              <li>• Great for SPAs</li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold text-red-700 mb-2">❌ Disadvantages:</h4>
            <ul className="space-y-1 text-red-600">
              <li>• Slower initial load</li>
              <li>• Poor SEO (without SSR)</li>
              <li>• Loading states required</li>
              <li>• JavaScript dependency</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}