import React from 'react';
import Link from 'next/link';

export default function RenderingOverview() {
  const renderingMethods = [
    {
      title: 'Client-Side Rendering (CSR)',
      icon: '🔄',
      color: 'blue',
      description: 'Data fetched in the browser after page loads',
      route: '/rendering/csr',
      useCase: 'Interactive dashboards, user-specific content',
      pros: ['Fast subsequent loads', 'Rich interactions', 'Reduced server load'],
      cons: ['Slower initial load', 'Poor SEO', 'Loading states needed']
    },
    {
      title: 'Server-Side Rendering (SSR)',
      icon: '⚡',
      color: 'green',
      description: 'HTML generated on server for each request',
      route: '/rendering/ssr',
      useCase: 'Dynamic content, personalized pages',
      pros: ['Excellent SEO', 'Fast perceived load', 'Works without JS'],
      cons: ['Higher server load', 'Slower TTFB', 'Complex caching']
    },
    {
      title: 'Static Site Generation (SSG)',
      icon: '🚀',
      color: 'purple',
      description: 'Pages pre-built at compile time',
      route: '/rendering/ssg',
      useCase: 'Marketing sites, blogs, documentation',
      pros: ['Blazing fast', 'Perfect SEO', 'CDN cacheable', 'Scalable'],
      cons: ['Static content only', 'Build time increases', 'Need rebuilds']
    },
    {
      title: 'Incremental Static Regeneration (ISR)',
      icon: '🔄',
      color: 'orange',
      description: 'Static generation with periodic updates',
      route: '/rendering/isr',
      useCase: 'E-commerce, news sites, periodic updates',
      pros: ['Static performance', 'Fresh content', 'No rebuilds'],
      cons: ['Stale-while-revalidate', 'Not real-time', 'Complex caching']
    }
  ];

  const getColorClasses = (color: string) => {
    const colors = {
      blue: 'bg-blue-50 border-blue-200 text-blue-800 hover:bg-blue-100',
      green: 'bg-green-50 border-green-200 text-green-800 hover:bg-green-100',
      purple: 'bg-purple-50 border-purple-200 text-purple-800 hover:bg-purple-100',
      orange: 'bg-orange-50 border-orange-200 text-orange-800 hover:bg-orange-100'
    };
    return colors[color as keyof typeof colors] || colors.blue;
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-blue-50 py-8">
      <div className="max-w-6xl mx-auto p-6">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-5xl font-bold text-gray-800 mb-4">
            🎭 Next.js Rendering Methods
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Explore the core rendering concepts in modern web development through interactive cinema examples
          </p>
        </div>

        {/* Comparison Table */}
        <div className="mb-12 overflow-x-auto">
          <table className="w-full bg-white rounded-lg shadow-lg border-collapse">
            <thead className="bg-gray-100">
              <tr>
                <th className="p-4 text-left font-bold">Method</th>
                <th className="p-4 text-center font-bold">When Rendered</th>
                <th className="p-4 text-center font-bold">Data Freshness</th>
                <th className="p-4 text-center font-bold">Performance</th>
                <th className="p-4 text-center font-bold">SEO</th>
                <th className="p-4 text-center font-bold">Server Load</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-t">
                <td className="p-4 font-semibold text-blue-800">CSR</td>
                <td className="p-4 text-center">In Browser</td>
                <td className="p-4 text-center">🟢 Real-time</td>
                <td className="p-4 text-center">🟡 After Load</td>
                <td className="p-4 text-center">🔴 Poor</td>
                <td className="p-4 text-center">🟢 Low</td>
              </tr>
              <tr className="border-t bg-gray-50">
                <td className="p-4 font-semibold text-green-800">SSR</td>
                <td className="p-4 text-center">On Request</td>
                <td className="p-4 text-center">🟢 Real-time</td>
                <td className="p-4 text-center">🟢 Immediate</td>
                <td className="p-4 text-center">🟢 Excellent</td>
                <td className="p-4 text-center">🔴 High</td>
              </tr>
              <tr className="border-t">
                <td className="p-4 font-semibold text-purple-800">SSG</td>
                <td className="p-4 text-center">At Build Time</td>
                <td className="p-4 text-center">🔴 Static</td>
                <td className="p-4 text-center">🟢 Blazing Fast</td>
                <td className="p-4 text-center">🟢 Perfect</td>
                <td className="p-4 text-center">🟢 None</td>
              </tr>
              <tr className="border-t bg-gray-50">
                <td className="p-4 font-semibold text-orange-800">ISR</td>
                <td className="p-4 text-center">Build + Revalidate</td>
                <td className="p-4 text-center">🟡 Periodic</td>
                <td className="p-4 text-center">🟢 Fast</td>
                <td className="p-4 text-center">🟢 Excellent</td>
                <td className="p-4 text-center">🟡 Medium</td>
              </tr>
            </tbody>
          </table>
        </div>

        {/* Interactive Examples */}
        <div className="grid md:grid-cols-2 gap-8 mb-12">
          {renderingMethods.map((method) => (
            <Link key={method.route} href={method.route}>
              <div className={`border-2 rounded-xl p-6 transition-all duration-200 cursor-pointer transform hover:scale-105 ${getColorClasses(method.color)}`}>
                <div className="flex items-center mb-4">
                  <span className="text-4xl mr-3">{method.icon}</span>
                  <h3 className="text-xl font-bold">{method.title}</h3>
                </div>
                
                <p className="text-sm mb-4 opacity-80">{method.description}</p>
                
                <div className="mb-4">
                  <h4 className="font-semibold text-sm mb-2">Perfect for:</h4>
                  <p className="text-xs opacity-75">{method.useCase}</p>
                </div>

                <div className="grid grid-cols-2 gap-4 text-xs">
                  <div>
                    <h5 className="font-semibold mb-1">✅ Pros:</h5>
                    <ul className="space-y-1 opacity-75">
                      {method.pros.slice(0, 2).map((pro, index) => (
                        <li key={index}>• {pro}</li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <h5 className="font-semibold mb-1">⚠️ Cons:</h5>
                    <ul className="space-y-1 opacity-75">
                      {method.cons.slice(0, 2).map((con, index) => (
                        <li key={index}>• {con}</li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="mt-4 pt-3 border-t border-current border-opacity-20">
                  <span className="text-sm font-semibold">Click to explore →</span>
                </div>
              </div>
            </Link>
          ))}
        </div>

        {/* Decision Tree */}
        <div className="bg-white rounded-xl shadow-lg p-8 mb-8">
          <h2 className="text-2xl font-bold text-gray-800 mb-6 text-center">
            🤔 Which Method Should You Choose?
          </h2>
          
          <div className="space-y-6">
            <div className="p-4 bg-blue-50 rounded-lg border-l-4 border-blue-500">
              <h3 className="font-bold text-blue-800 mb-2">Choose CSR when:</h3>
              <p className="text-blue-700 text-sm">You need highly interactive UIs, user-specific content, or building a Single Page Application (SPA)</p>
            </div>
            
            <div className="p-4 bg-green-50 rounded-lg border-l-4 border-green-500">
              <h3 className="font-bold text-green-800 mb-2">Choose SSR when:</h3>
              <p className="text-green-700 text-sm">You need SEO, personalized content, or real-time data that changes frequently</p>
            </div>
            
            <div className="p-4 bg-purple-50 rounded-lg border-l-4 border-purple-500">
              <h3 className="font-bold text-purple-800 mb-2">Choose SSG when:</h3>
              <p className="text-purple-700 text-sm">Content is mostly static, you want maximum performance, or building marketing sites/blogs</p>
            </div>
            
            <div className="p-4 bg-orange-50 rounded-lg border-l-4 border-orange-500">
              <h3 className="font-bold text-orange-800 mb-2">Choose ISR when:</h3>
              <p className="text-orange-700 text-sm">You want static performance but need content updates without rebuilds (e-commerce, news)</p>
            </div>
          </div>
        </div>

        {/* Additional Resources */}
        <div className="text-center space-y-4">
          <Link 
            href="/rendering/concepts"
            className="inline-block bg-gradient-to-r from-cyan-600 to-blue-600 hover:from-cyan-700 hover:to-blue-700 text-white px-8 py-3 rounded-lg font-semibold transition-all duration-200 mr-4"
          >
            💧 Hydration & Core Concepts
          </Link>
          <Link 
            href="/"
            className="inline-block bg-indigo-600 hover:bg-indigo-700 text-white px-8 py-3 rounded-lg font-semibold transition-colors duration-200"
          >
            🎬 Back to Cinema Booking
          </Link>
        </div>
      </div>
    </div>
  );
}