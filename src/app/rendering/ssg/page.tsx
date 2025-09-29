import React from 'react';
import { Movie, fetchMovies } from '@/lib/mockApi';

// This runs at build time and generates static HTML
export default async function SSGExample() {
  // Static data fetching at build time
  const movies = await fetchMovies();
  const buildTime = new Date().toLocaleString();

  return (
    <div className="max-w-4xl mx-auto p-6">
      <div className="bg-purple-50 border border-purple-200 rounded-lg p-6 mb-6">
        <h1 className="text-3xl font-bold text-purple-800 mb-2">
          🚀 Static Site Generation (SSG)
        </h1>
        <p className="text-purple-700 mb-4">
          Pages are pre-built at compile time. Super fast delivery from CDN with perfect SEO.
        </p>
        
        <div className="bg-white p-4 rounded border">
          <h3 className="font-semibold text-purple-800 mb-2">How SSG Works:</h3>
          <ol className="list-decimal list-inside space-y-1 text-sm text-purple-700">
            <li>Data fetched at build time</li>
            <li>Static HTML files generated</li>
            <li>Files deployed to CDN</li>
            <li>Users get instant HTML</li>
          </ol>
        </div>
        
        <div className="mt-4 p-3 bg-purple-100 rounded">
          <p className="text-sm text-purple-800">
            <strong>🏗️ Built at:</strong> {buildTime}
          </p>
          <p className="text-xs text-purple-600 mt-1">
            This timestamp shows when the page was built (not when you requested it). 
            It only changes when you rebuild the application!
          </p>
        </div>
      </div>

      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold">Now Playing (SSG)</h2>
        <div className="text-sm text-gray-600">
          ⚡ Served from CDN - Super Fast!
        </div>
      </div>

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
                    className="px-2 py-1 bg-purple-100 text-purple-800 text-xs rounded"
                  >
                    {time}
                  </span>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-8 bg-gray-50 p-6 rounded-lg">
        <h3 className="font-bold text-gray-800 mb-3">SSG Characteristics:</h3>
        <div className="grid md:grid-cols-2 gap-4 text-sm">
          <div>
            <h4 className="font-semibold text-green-700 mb-2">✅ Advantages:</h4>
            <ul className="space-y-1 text-green-600">
              <li>• Blazing fast performance</li>
              <li>• Perfect SEO</li>
              <li>• CDN cacheable</li>
              <li>• Lower hosting costs</li>
              <li>• High scalability</li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold text-red-700 mb-2">❌ Disadvantages:</h4>
            <ul className="space-y-1 text-red-600">
              <li>• Static content only</li>
              <li>• Build time increases</li>
              <li>• Need rebuilds for updates</li>
              <li>• Not for user-specific content</li>
            </ul>
          </div>
        </div>
      </div>

      <div className="mt-6 p-4 bg-green-50 rounded-lg">
        <h4 className="font-semibent text-green-800 mb-2">🎯 Perfect For:</h4>
        <ul className="text-sm text-green-700 space-y-1">
          <li>• Marketing websites</li>
          <li>• Blogs and documentation</li>
          <li>• Product catalogs</li>
          <li>• Landing pages</li>
        </ul>
      </div>

      <div className="mt-4 p-4 bg-yellow-50 rounded-lg">
        <h4 className="font-semibold text-yellow-800 mb-2">⚠️ Note:</h4>
        <p className="text-sm text-yellow-700">
          To see SSG in action, you'd need to run `npm run build` and `npm run start`. 
          In development mode, pages are rendered on-demand.
        </p>
      </div>
    </div>
  );
}