import React from 'react';
import { TheaterStats, fetchTheaterStats } from '@/lib/mockApi';

// ISR: Static generation with revalidation
export const revalidate = 10; // Revalidate every 10 seconds

export default async function ISRExample() {
  // Data fetched at build time, then revalidated based on revalidate setting
  const stats = await fetchTheaterStats();

  return (
    <div className="max-w-4xl mx-auto p-6">
      <div className="bg-orange-50 border border-orange-200 rounded-lg p-6 mb-6">
        <h1 className="text-3xl font-bold text-orange-800 mb-2">
          🔄 Incremental Static Regeneration (ISR)
        </h1>
        <p className="text-orange-700 mb-4">
          Best of both worlds: Static speed with dynamic content. Pages are statically generated but can be updated without rebuilds.
        </p>
        
        <div className="bg-white p-4 rounded border">
          <h3 className="font-semibold text-orange-800 mb-2">How ISR Works:</h3>
          <ol className="list-decimal list-inside space-y-1 text-sm text-orange-700">
            <li>Initial static page served (from build or cache)</li>
            <li>After revalidation time, page marked as stale</li>
            <li>Next request triggers background regeneration</li>
            <li>New version cached for future requests</li>
          </ol>
        </div>
        
        <div className="mt-4 p-3 bg-orange-100 rounded">
          <p className="text-sm text-orange-800">
            <strong>⏰ Revalidation:</strong> Every 10 seconds
          </p>
          <p className="text-xs text-orange-600 mt-1">
            Refresh after 10 seconds to see updated data (in production)
          </p>
        </div>
      </div>

      <div className="mb-6">
        <h2 className="text-2xl font-bold mb-4">Theater Dashboard (ISR)</h2>
        
        {/* Stats Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-6">
          <div className="bg-white rounded-lg shadow-md p-6 border text-center">
            <div className="text-3xl mb-2">🎬</div>
            <div className="text-2xl font-bold text-blue-600">{stats.totalMovies}</div>
            <div className="text-sm text-gray-600">Movies Playing</div>
          </div>
          
          <div className="bg-white rounded-lg shadow-md p-6 border text-center">
            <div className="text-3xl mb-2">💺</div>
            <div className="text-2xl font-bold text-green-600">{stats.totalSeats}</div>
            <div className="text-sm text-gray-600">Total Seats</div>
          </div>
          
          <div className="bg-white rounded-lg shadow-md p-6 border text-center">
            <div className="text-3xl mb-2">📊</div>
            <div className="text-2xl font-bold text-purple-600">{stats.occupancyRate}%</div>
            <div className="text-sm text-gray-600">Occupancy Rate</div>
          </div>
          
          <div className="bg-white rounded-lg shadow-md p-6 border text-center">
            <div className="text-3xl mb-2">💰</div>
            <div className="text-2xl font-bold text-yellow-600">${stats.revenue.toLocaleString()}</div>
            <div className="text-sm text-gray-600">Daily Revenue</div>
          </div>
        </div>

        {/* Last Updated */}
        <div className="bg-white rounded-lg shadow-md p-4 border">
          <div className="flex items-center justify-between">
            <span className="text-sm font-semibold text-gray-700">Last Updated:</span>
            <span className="text-sm text-gray-600">
              {new Date(stats.lastUpdated).toLocaleString()}
            </span>
          </div>
        </div>
      </div>

      <div className="mt-8 bg-gray-50 p-6 rounded-lg">
        <h3 className="font-bold text-gray-800 mb-3">ISR Characteristics:</h3>
        <div className="grid md:grid-cols-2 gap-4 text-sm">
          <div>
            <h4 className="font-semibold text-green-700 mb-2">✅ Advantages:</h4>
            <ul className="space-y-1 text-green-600">
              <li>• Static performance</li>
              <li>• Fresh content</li>
              <li>• No rebuilds needed</li>
              <li>• Handles traffic spikes</li>
              <li>• Automatic cache management</li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold text-red-700 mb-2">⚠️ Considerations:</h4>
            <ul className="space-y-1 text-red-600">
              <li>• Stale-while-revalidate pattern</li>
              <li>• Background processing needed</li>
              <li>• Not real-time updates</li>
              <li>• More complex caching</li>
            </ul>
          </div>
        </div>
      </div>

      <div className="mt-6 p-4 bg-blue-50 rounded-lg">
        <h4 className="font-semibold text-blue-800 mb-2">🎯 Perfect For:</h4>
        <ul className="text-sm text-blue-700 space-y-1">
          <li>• E-commerce product pages</li>
          <li>• News websites</li>
          <li>• Dashboard with periodic updates</li>
          <li>• Social media feeds</li>
        </ul>
      </div>

      <div className="mt-4 p-4 bg-green-50 rounded-lg">
        <h4 className="font-semibold text-green-800 mb-2">🚀 How to Enable ISR:</h4>
        <pre className="text-sm bg-white p-2 rounded border text-green-700 font-mono">
          {`export const revalidate = 10; // seconds

export default async function Page() {
  const data = await fetch('api/data');
  return <div>{data}</div>;
}`}
        </pre>
      </div>
    </div>
  );
}