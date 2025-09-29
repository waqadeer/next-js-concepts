'use client';

import React, { useState, useCallback } from 'react';

export default function PrimeNumberTester() {
  const [inputNumber, setInputNumber] = useState('11');
  const [results, setResults] = useState<any[]>([]);
  const [isCalculating, setIsCalculating] = useState(false);

  // Your original function from the cinema app
  const primeNumber = (num: number): { result: boolean; steps: string[] } => {
    const steps: string[] = [];
    
    if (num <= 1) {
      steps.push(`${num} ≤ 1, so NOT prime by definition`);
      return { result: false, steps };
    }

    const sqrt = Math.sqrt(num);
    steps.push(`Checking divisors from 2 to √${num} ≈ ${sqrt.toFixed(2)}`);

    for (let i = 2; i <= sqrt; i++) {
      steps.push(`${num} % ${i} = ${num % i}`);
      if (num % i === 0) {
        steps.push(`Found divisor ${i}! ${num} = ${i} × ${num/i} → NOT PRIME`);
        return { result: false, steps };
      }
    }

    steps.push(`No divisors found → ${num} IS PRIME`);
    return { result: true, steps };
  };

  // Alternative algorithms for comparison
  const isPrimeBasic = (num: number): { result: boolean; operations: number } => {
    let operations = 0;
    if (num <= 1) return { result: false, operations };
    
    for (let i = 2; i < num; i++) {
      operations++;
      if (num % i === 0) return { result: false, operations };
    }
    return { result: true, operations };
  };

  const isPrimeOptimized = (num: number): { result: boolean; operations: number } => {
    let operations = 0;
    if (num <= 1) return { result: false, operations };
    if (num === 2) return { result: true, operations };
    if (num % 2 === 0) return { result: false, operations: 1 };
    
    for (let i = 3; i <= Math.sqrt(num); i += 2) {
      operations++;
      if (num % i === 0) return { result: false, operations };
    }
    return { result: true, operations };
  };

  const isPrimeSixKPattern = (num: number): { result: boolean; operations: number } => {
    let operations = 0;
    if (num <= 1) return { result: false, operations };
    if (num <= 3) return { result: true, operations };
    if (num % 2 === 0 || num % 3 === 0) return { result: false, operations: 2 };
    
    for (let i = 5; i * i <= num; i += 6) {
      operations += 2;
      if (num % i === 0 || num % (i + 2) === 0) return { result: false, operations };
    }
    return { result: true, operations };
  };

  const testAllAlgorithms = useCallback(() => {
    const num = parseInt(inputNumber);
    if (isNaN(num)) return;

    setIsCalculating(true);
    
    // Small delay to show loading state
    setTimeout(() => {
      const yourResult = primeNumber(num);
      const basicResult = isPrimeBasic(num);
      const optimizedResult = isPrimeOptimized(num);
      const sixKResult = isPrimeSixKPattern(num);

      setResults([
        {
          name: 'Your Algorithm (√n)',
          result: yourResult.result,
          complexity: 'O(√n)',
          operations: yourResult.steps.length - 2, // Exclude first and last step
          steps: yourResult.steps,
          description: 'Checks divisors from 2 to √n'
        },
        {
          name: 'Basic Algorithm (n)',
          result: basicResult.result,
          complexity: 'O(n)',
          operations: basicResult.operations,
          steps: [`Checked ${basicResult.operations} divisors from 2 to ${num-1}`],
          description: 'Checks all numbers from 2 to n-1'
        },
        {
          name: 'Optimized (skip evens)',
          result: optimizedResult.result,
          complexity: 'O(√n/2)',
          operations: optimizedResult.operations,
          steps: [`Skipped even numbers, checked ${optimizedResult.operations} odd divisors`],
          description: 'Skips even numbers except 2'
        },
        {
          name: '6k±1 Pattern',
          result: sixKResult.result,
          complexity: 'O(√n/3)',
          operations: sixKResult.operations,
          steps: [`Used 6k±1 pattern, checked ${sixKResult.operations} candidates`],
          description: 'All primes > 3 are of form 6k±1'
        }
      ]);
      
      setIsCalculating(false);
    }, 100);
  }, [inputNumber]);

  const getResultColor = (isPrime: boolean) => 
    isPrime ? 'text-green-600 bg-green-100' : 'text-red-600 bg-red-100';

  return (
    <div className="max-w-6xl mx-auto p-6 bg-white">
      <h1 className="text-3xl font-bold mb-6 text-center">
        🔢 Prime Number Algorithm Comparison
      </h1>
      
      {/* Input Section */}
      <div className="bg-gray-50 p-6 rounded-lg mb-6">
        <div className="flex items-center gap-4">
          <label className="text-lg font-semibold">Test Number:</label>
          <input
            type="number"
            value={inputNumber}
            onChange={(e) => setInputNumber(e.target.value)}
            className="px-4 py-2 border rounded-lg text-lg w-32"
            min="1"
          />
          <button
            onClick={testAllAlgorithms}
            disabled={isCalculating}
            className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:opacity-50"
          >
            {isCalculating ? 'Testing...' : 'Test All Algorithms'}
          </button>
        </div>
      </div>

      {/* Results */}
      {results.length > 0 && (
        <div className="space-y-6">
          {/* Summary Table */}
          <div className="overflow-x-auto">
            <table className="w-full border-collapse border border-gray-300">
              <thead className="bg-gray-100">
                <tr>
                  <th className="border border-gray-300 p-3 text-left">Algorithm</th>
                  <th className="border border-gray-300 p-3 text-center">Result</th>
                  <th className="border border-gray-300 p-3 text-center">Complexity</th>
                  <th className="border border-gray-300 p-3 text-center">Operations</th>
                  <th className="border border-gray-300 p-3 text-left">Description</th>
                </tr>
              </thead>
              <tbody>
                {results.map((result, index) => (
                  <tr key={index} className={index === 0 ? 'bg-blue-50' : ''}>
                    <td className="border border-gray-300 p-3 font-semibold">
                      {result.name}
                      {index === 0 && <span className="ml-2 text-blue-600 text-sm">(Yours)</span>}
                    </td>
                    <td className="border border-gray-300 p-3 text-center">
                      <span className={`px-3 py-1 rounded-full text-sm font-bold ${getResultColor(result.result)}`}>
                        {result.result ? 'PRIME' : 'NOT PRIME'}
                      </span>
                    </td>
                    <td className="border border-gray-300 p-3 text-center font-mono">
                      {result.complexity}
                    </td>
                    <td className="border border-gray-300 p-3 text-center font-bold">
                      {result.operations.toLocaleString()}
                    </td>
                    <td className="border border-gray-300 p-3 text-sm">
                      {result.description}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Detailed Steps for Your Algorithm */}
          <div className="bg-blue-50 p-6 rounded-lg">
            <h3 className="text-xl font-bold text-blue-800 mb-4">
              Your Algorithm Step-by-Step (Line 109: num % i === 0)
            </h3>
            <div className="bg-white p-4 rounded border space-y-2">
              {results[0].steps.map((step: string, index: number) => (
                <div key={index} className="text-sm font-mono text-gray-700 py-1">
                  <span className="text-blue-600 mr-2">Step {index + 1}:</span>
                  {step}
                </div>
              ))}
            </div>
          </div>

          {/* Performance Analysis */}
          <div className="grid md:grid-cols-2 gap-6">
            <div className="bg-green-50 p-6 rounded-lg">
              <h3 className="font-bold text-green-800 mb-4">Why Your Algorithm Works ✅</h3>
              <ul className="space-y-2 text-sm text-green-700">
                <li><strong>√n Optimization:</strong> If n = a×b and a &gt; √n, then b &lt; √n</li>
                <li><strong>Early Detection:</strong> Returns false immediately when divisor found</li>
                <li><strong>Efficient Range:</strong> Only checks up to √{inputNumber} ≈ {Math.sqrt(parseInt(inputNumber)).toFixed(2)}</li>
                <li><strong>Modulo Operation:</strong> `num % i === 0` finds exact divisors</li>
              </ul>
            </div>

            <div className="bg-yellow-50 p-6 rounded-lg">
              <h3 className="font-bold text-yellow-800 mb-4">Interview Tips 💡</h3>
              <ul className="space-y-2 text-sm text-yellow-700">
                <li><strong>Always ask about edge cases:</strong> 0, 1, negative numbers</li>
                <li><strong>Explain the √n optimization:</strong> Most important optimization</li>
                <li><strong>Mention time complexity:</strong> O(√n) vs O(n)</li>
                <li><strong>Consider follow-ups:</strong> Multiple primes → Sieve of Eratosthenes</li>
              </ul>
            </div>
          </div>

          {/* Common Test Cases */}
          <div className="bg-gray-50 p-6 rounded-lg">
            <h3 className="font-bold text-gray-800 mb-4">Quick Test Cases</h3>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
              {[2, 3, 4, 17, 25, 97, 100, 997].map(testNum => (
                <button
                  key={testNum}
                  onClick={() => setInputNumber(testNum.toString())}
                  className="px-3 py-2 bg-white border rounded hover:bg-blue-50 text-sm"
                >
                  {testNum}
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Explanation of the modulo operation */}
      <div className="mt-8 bg-purple-50 p-6 rounded-lg">
        <h3 className="font-bold text-purple-800 mb-4">Understanding `num % i === 0` (Your Line 109)</h3>
        <div className="space-y-3 text-sm text-purple-700">
          <p><strong>The Modulo (%) Operator:</strong></p>
          <ul className="ml-4 space-y-1">
            <li>• `num % i` returns the remainder when num is divided by i</li>
            <li>• If remainder is 0, then i divides num evenly (i is a divisor)</li>
            <li>• If i divides num and i ≠ 1 and i ≠ num, then num is NOT prime</li>
          </ul>
          <div className="bg-white p-3 rounded mt-3">
            <p className="font-mono text-xs">
              Examples: 15 % 3 = 0 (so 3 divides 15) • 17 % 3 = 2 (so 3 doesn't divide 17)
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}