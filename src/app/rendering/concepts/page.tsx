'use client';

import React, { useState, useEffect } from 'react';

export default function HydrationExample() {
  const [isClient, setIsClient] = useState(false);
  const [counter, setCounter] = useState(0);
  const [mounted, setMounted] = useState(false);

  // This will only run on the client
  useEffect(() => {
    setIsClient(true);
    setMounted(true);
  }, []);

  return (
    <div className="max-w-4xl mx-auto p-6">
      <div className="bg-cyan-50 border border-cyan-200 rounded-lg p-6 mb-6">
        <h1 className="text-3xl font-bold text-cyan-800 mb-2">
          💧 Hydration & Core Frontend Concepts
        </h1>
        <p className="text-cyan-700 mb-4">
          Understanding how React brings static HTML to life and other essential frontend patterns.
        </p>
      </div>

      {/* Hydration Demo */}
      <div className="bg-white rounded-lg shadow-md p-6 mb-6 border">
        <h2 className="text-2xl font-bold mb-4">🔄 Hydration Process</h2>
        
        <div className="grid md:grid-cols-2 gap-6">
          <div className="space-y-4">
            <h3 className="font-semibold text-lg">Server-Rendered HTML</h3>
            <div className="bg-gray-100 p-4 rounded text-sm font-mono">
              {`<div>
  <button>Count: 0</button>
  <p>Static content</p>
</div>`}
            </div>
            <p className="text-sm text-gray-600">
              ↑ This HTML is sent from the server - visible but not interactive
            </p>
          </div>
          
          <div className="space-y-4">
            <h3 className="font-semibold text-lg">After Hydration</h3>
            <div className="bg-blue-50 p-4 rounded">
              <button
                onClick={() => setCounter(c => c + 1)}
                className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
                disabled={!mounted}
              >
                Count: {counter}
              </button>
              <p className="mt-2 text-sm">Now interactive! ✨</p>
            </div>
            <p className="text-sm text-gray-600">
              ↑ React has "hydrated" the HTML - now fully interactive
            </p>
          </div>
        </div>

        <div className="mt-6 p-4 bg-yellow-50 rounded-lg border border-yellow-200">
          <h4 className="font-semibold text-yellow-800 mb-2">Hydration Status:</h4>
          <div className="space-y-2 text-sm">
            <div className="flex items-center gap-2">
              <span className={`w-3 h-3 rounded-full ${isClient ? 'bg-green-500' : 'bg-red-500'}`}></span>
              <span>Client-side React: {isClient ? '✅ Active' : '❌ Not loaded'}</span>
            </div>
            <div className="flex items-center gap-2">
              <span className={`w-3 h-3 rounded-full ${mounted ? 'bg-green-500' : 'bg-red-500'}`}></span>
              <span>Component Mounted: {mounted ? '✅ Complete' : '❌ Pending'}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Other Core Concepts */}
      <div className="grid md:grid-cols-2 gap-6">
        {/* Virtual DOM */}
        <div className="bg-white rounded-lg shadow-md p-6 border">
          <h3 className="text-xl font-bold mb-3 text-green-800">🌳 Virtual DOM</h3>
          <div className="space-y-3 text-sm">
            <p className="text-gray-700">
              React creates a JavaScript representation of the DOM in memory.
            </p>
            <div className="bg-green-50 p-3 rounded">
              <div className="font-mono text-xs">
                {`// Virtual DOM (JavaScript)
{
  type: 'button',
  props: { 
    onClick: handleClick,
    children: 'Count: 0'
  }
}`}
              </div>
            </div>
            <ul className="space-y-1 text-green-700">
              <li>• Fast diffing algorithm</li>
              <li>• Minimal DOM updates</li>
              <li>• Better performance</li>
            </ul>
          </div>
        </div>

        {/* State Management */}
        <div className="bg-white rounded-lg shadow-md p-6 border">
          <h3 className="text-xl font-bold mb-3 text-purple-800">📊 State Management</h3>
          <div className="space-y-3 text-sm">
            <p className="text-gray-700">
              Managing data that changes over time in your application.
            </p>
            <div className="space-y-2">
              <div className="bg-purple-50 p-2 rounded">
                <strong>Local State:</strong> useState, useReducer
              </div>
              <div className="bg-purple-50 p-2 rounded">
                <strong>Global State:</strong> Context, Redux, Zustand
              </div>
              <div className="bg-purple-50 p-2 rounded">
                <strong>Server State:</strong> React Query, SWR
              </div>
            </div>
          </div>
        </div>

        {/* Component Lifecycle */}
        <div className="bg-white rounded-lg shadow-md p-6 border">
          <h3 className="text-xl font-bold mb-3 text-blue-800">🔄 Component Lifecycle</h3>
          <div className="space-y-3 text-sm">
            <p className="text-gray-700">
              Components go through phases: mount, update, unmount.
            </p>
            <div className="space-y-2">
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                <span><strong>Mount:</strong> Component created</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 bg-yellow-500 rounded-full"></div>
                <span><strong>Update:</strong> Props/state change</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 bg-red-500 rounded-full"></div>
                <span><strong>Unmount:</strong> Component removed</span>
              </div>
            </div>
          </div>
        </div>

        {/* Event Handling */}
        <div className="bg-white rounded-lg shadow-md p-6 border">
          <h3 className="text-xl font-bold mb-3 text-orange-800">⚡ Event System</h3>
          <div className="space-y-3 text-sm">
            <p className="text-gray-700">
              React uses SyntheticEvents for cross-browser compatibility.
            </p>
            <div className="bg-orange-50 p-3 rounded font-mono text-xs">
              {`onClick={(e) => {
  e.preventDefault();
  e.stopPropagation();
  handleClick(e.target.value);
}}`}
            </div>
            <ul className="space-y-1 text-orange-700">
              <li>• Event delegation</li>
              <li>• Automatic cleanup</li>
              <li>• Performance optimized</li>
            </ul>
          </div>
        </div>
      </div>

      {/* Performance Concepts */}
      <div className="mt-6 bg-white rounded-lg shadow-md p-6 border">
        <h2 className="text-2xl font-bold mb-4">🚀 Performance Concepts</h2>
        
        <div className="grid md:grid-cols-3 gap-6">
          <div className="space-y-3">
            <h3 className="font-semibold text-lg text-indigo-800">Memoization</h3>
            <div className="text-sm space-y-2">
              <div className="bg-indigo-50 p-2 rounded">
                <strong>React.memo:</strong> Component memoization
              </div>
              <div className="bg-indigo-50 p-2 rounded">
                <strong>useMemo:</strong> Value memoization
              </div>
              <div className="bg-indigo-50 p-2 rounded">
                <strong>useCallback:</strong> Function memoization
              </div>
            </div>
          </div>
          
          <div className="space-y-3">
            <h3 className="font-semibold text-lg text-pink-800">Code Splitting</h3>
            <div className="text-sm space-y-2">
              <div className="bg-pink-50 p-2 rounded">
                <strong>Dynamic imports:</strong> Lazy loading
              </div>
              <div className="bg-pink-50 p-2 rounded">
                <strong>Route-based:</strong> Page-level splits
              </div>
              <div className="bg-pink-50 p-2 rounded">
                <strong>Component-based:</strong> Feature splits
              </div>
            </div>
          </div>
          
          <div className="space-y-3">
            <h3 className="font-semibold text-lg text-teal-800">Loading Strategies</h3>
            <div className="text-sm space-y-2">
              <div className="bg-teal-50 p-2 rounded">
                <strong>Eager:</strong> Load immediately
              </div>
              <div className="bg-teal-50 p-2 rounded">
                <strong>Lazy:</strong> Load when needed
              </div>
              <div className="bg-teal-50 p-2 rounded">
                <strong>Prefetch:</strong> Load in background
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Key Takeaways */}
      <div className="mt-6 bg-gradient-to-r from-blue-50 to-purple-50 rounded-lg p-6 border">
        <h2 className="text-2xl font-bold mb-4">🎯 Key Frontend Concepts</h2>
        <div className="grid md:grid-cols-2 gap-6 text-sm">
          <div>
            <h3 className="font-semibold text-blue-800 mb-3">Essential Patterns:</h3>
            <ul className="space-y-2 text-blue-700">
              <li>✅ <strong>Hydration:</strong> Making static HTML interactive</li>
              <li>✅ <strong>Virtual DOM:</strong> Efficient UI updates</li>
              <li>✅ <strong>Component Lifecycle:</strong> Mount/Update/Unmount</li>
              <li>✅ <strong>State Management:</strong> Data flow patterns</li>
            </ul>
          </div>
          <div>
            <h3 className="font-semibold text-purple-800 mb-3">Performance Tips:</h3>
            <ul className="space-y-2 text-purple-700">
              <li>🚀 <strong>Memoization:</strong> Prevent unnecessary renders</li>
              <li>🚀 <strong>Code Splitting:</strong> Load only what's needed</li>
              <li>🚀 <strong>Lazy Loading:</strong> Improve initial load time</li>
              <li>🚀 <strong>Event Delegation:</strong> Efficient event handling</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}