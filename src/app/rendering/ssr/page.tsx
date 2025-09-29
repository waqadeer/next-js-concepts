import React from 'react';
import { Movie, fetchMovies } from '@/lib/mockApi';

// This runs on the server for every request
export default async function SSRExample() {
  // Server-side data fetching
  const movies = await fetchMovies();
  const currentTime = new Date().toLocaleString();

  return (
    <div className="max-w-4xl mx-auto p-6">
      <div className="bg-green-50 border border-green-200 rounded-lg p-6 mb-6">
        <h1 className="text-3xl font-bold text-green-800 mb-2">
          ⚡ Server-Side Rendering (SSR)
        </h1>
        <p className="text-green-700 mb-4">
          Data is fetched on the server for each request. Users get fully rendered HTML immediately.
        </p>
        
        <div className="bg-white p-4 rounded border">
          <h3 className="font-semibold text-green-800 mb-2">How SSR Works:</h3>
          <ol className="list-decimal list-inside space-y-1 text-sm text-green-700">
            <li>User requests page</li>
            <li>Server fetches data</li>
            <li>Server renders React to HTML</li>
            <li>Browser receives complete HTML</li>
          </ol>
        </div>
        
        <div className="mt-4 p-3 bg-green-100 rounded">
          <p className="text-sm text-green-800">
            <strong>🕐 Page rendered at:</strong> {currentTime}
          </p>
          <p className="text-xs text-green-600 mt-1">
            This timestamp proves the page was rendered on the server. Refresh to see it update!
          </p>
        </div>
      </div>

      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold">Now Playing (SSR)</h2>
        <button
          onClick={() => window.location.reload()}
          className="px-4 py-2 bg-green-600 text-white rounded hover:bg-green-700"
        >
          🔄 Refresh (Server Re-render)
        </button>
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
                    className="px-2 py-1 bg-green-100 text-green-800 text-xs rounded"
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
        <h3 className="font-bold text-gray-800 mb-3">SSR Characteristics:</h3>
        <div className="grid md:grid-cols-2 gap-4 text-sm">
          <div>
            <h4 className="font-semibold text-green-700 mb-2">✅ Advantages:</h4>
            <ul className="space-y-1 text-green-600">
              <li>• Excellent SEO</li>
              <li>• Fast perceived load time</li>
              <li>• Works without JavaScript</li>
              <li>• Good for dynamic content</li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold text-red-700 mb-2">❌ Disadvantages:</h4>
            <ul className="space-y-1 text-red-600">
              <li>• Higher server load</li>
              <li>• Slower TTFB (Time to First Byte)</li>
              <li>• Server costs</li>
              <li>• Complex caching</li>
            </ul>
          </div>
        </div>
      </div>

      <div className="mt-6 p-4 bg-blue-50 rounded-lg">
        <h4 className="font-semibold text-blue-800 mb-2">💡 Try This:</h4>
        <p className="text-sm text-blue-700">
          Right-click and "View Page Source" - you'll see the full HTML content, including all the movie data. 
          This is great for SEO because search engines can read all the content immediately!
        </p>
      </div>
    </div>
  );
}