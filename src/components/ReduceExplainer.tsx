'use client';

import React, { useState } from 'react';

// Sample data for demonstrations
const sampleSeats = [
  { id: 'A1', row: 'A', number: 1, price: 25, type: 'vip', status: 'selected' },
  { id: 'A2', row: 'A', number: 2, price: 25, type: 'vip', status: 'available' },
  { id: 'B1', row: 'B', number: 1, price: 15, type: 'premium', status: 'selected' },
  { id: 'B2', row: 'B', number: 2, price: 15, type: 'premium', status: 'booked' },
  { id: 'C1', row: 'C', number: 1, price: 10, type: 'standard', status: 'selected' },
  { id: 'C2', row: 'C', number: 2, price: 10, type: 'standard', status: 'available' },
];

interface ReduceExample {
  title: string;
  description: string;
  code: string;
  result: any;
  step_by_step?: string[];
}

export default function ReduceExplainer() {
  const [currentExample, setCurrentExample] = useState(0);

  // 1. Basic sum (your totalPrice calculation)
  const example1 = (() => {
    const selectedSeats = sampleSeats.filter(seat => seat.status === 'selected');
    let steps: string[] = [];
    
    const total = selectedSeats.reduce((acc, seat, index) => {
      const newAcc = acc + seat.price;
      steps.push(`Step ${index + 1}: ${acc} + $${seat.price} (${seat.id}) = $${newAcc}`);
      return newAcc;
    }, 0);

    return {
      title: "1. Basic Sum - Calculate Total Price",
      description: "This is exactly like your totalPrice calculation in BookingSummary component",
      code: `const total = selectedSeats.reduce((acc, seat) => acc + seat.price, 0)`,
      result: `Total: $${total}`,
      step_by_step: [`Initial value: $0`, ...steps]
    };
  })();

  // 2. Grouping by row (your CinemaGrid logic)
  const example2 = (() => {
    let steps: string[] = [];
    
    const grouped = sampleSeats.reduce((acc, seat, index) => {
      if (!acc[seat.row]) {
        acc[seat.row] = [];
        steps.push(`Step ${index + 1}: Created row ${seat.row} for seat ${seat.id}`);
      } else {
        steps.push(`Step ${index + 1}: Adding seat ${seat.id} to existing row ${seat.row}`);
      }
      acc[seat.row].push(seat);
      return acc;
    }, {} as Record<string, typeof sampleSeats>);

    return {
      title: "2. Grouping - Seats by Row",
      description: "Similar to your CinemaGrid component grouping seats by row",
      code: `const seatsByRow = seats.reduce((acc, seat) => {
  if (!acc[seat.row]) acc[seat.row] = [];
  acc[seat.row].push(seat);
  return acc;
}, {})`,
      result: grouped,
      step_by_step: [`Initial value: {}`, ...steps]
    };
  })();

  // 3. Revenue analytics
  const example3 = (() => {
    let steps: string[] = [];
    
    const analytics = sampleSeats.reduce((acc, seat, index) => {
      // Count by type
      acc.byType[seat.type] = (acc.byType[seat.type] || 0) + 1;
      
      // Revenue by type (only for selected/booked)
      if (seat.status !== 'available') {
        acc.revenue[seat.type] = (acc.revenue[seat.type] || 0) + seat.price;
      }
      
      // Total seats
      acc.totalSeats++;
      
      steps.push(`Step ${index + 1}: Processed ${seat.id} (${seat.type}, ${seat.status})`);
      
      return acc;
    }, {
      byType: {} as Record<string, number>,
      revenue: {} as Record<string, number>,
      totalSeats: 0
    });

    return {
      title: "3. Complex Analytics - Multiple Calculations",
      description: "Building comprehensive analytics in one pass",
      code: `const analytics = seats.reduce((acc, seat) => {
  acc.byType[seat.type] = (acc.byType[seat.type] || 0) + 1;
  if (seat.status !== 'available') {
    acc.revenue[seat.type] = (acc.revenue[seat.type] || 0) + seat.price;
  }
  acc.totalSeats++;
  return acc;
}, { byType: {}, revenue: {}, totalSeats: 0 })`,
      result: analytics,
      step_by_step: [`Initial: { byType: {}, revenue: {}, totalSeats: 0 }`, ...steps]
    };
  })();

  // 4. Finding best seats
  const example4 = (() => {
    let steps: string[] = [];
    
    const bestSeats = sampleSeats.reduce((acc, seat, index) => {
      // Find most expensive available seat
      if (seat.status === 'available') {
        if (!acc.mostExpensive || seat.price > acc.mostExpensive.price) {
          acc.mostExpensive = seat;
          steps.push(`Step ${index + 1}: New most expensive available: ${seat.id} ($${seat.price})`);
        }
      }
      
      // Collect VIP seats
      if (seat.type === 'vip') {
        acc.vipSeats.push(seat);
      }
      
      return acc;
    }, {
      mostExpensive: null as any,
      vipSeats: [] as typeof sampleSeats
    });

    return {
      title: "4. Finding & Filtering - Best Seats",
      description: "Finding specific seats and building filtered collections",
      code: `const bestSeats = seats.reduce((acc, seat) => {
  if (seat.status === 'available' && (!acc.mostExpensive || seat.price > acc.mostExpensive.price)) {
    acc.mostExpensive = seat;
  }
  if (seat.type === 'vip') {
    acc.vipSeats.push(seat);
  }
  return acc;
}, { mostExpensive: null, vipSeats: [] })`,
      result: bestSeats,
      step_by_step: steps
    };
  })();

  const examples: ReduceExample[] = [example1, example2, example3, example4];

  const renderResult = (result: any) => {
    if (typeof result === 'string' || typeof result === 'number') {
      return <span className="text-green-600 font-mono">{result}</span>;
    }
    
    return (
      <pre className="bg-gray-100 p-3 rounded text-sm overflow-auto">
        {JSON.stringify(result, null, 2)}
      </pre>
    );
  };

  return (
    <div className="max-w-4xl mx-auto p-6 bg-white">
      <h1 className="text-3xl font-bold mb-6 text-center">
        🎬 Reduce Function Deep Dive - Cinema App Examples
      </h1>
      
      {/* Navigation */}
      <div className="flex space-x-2 mb-6 overflow-x-auto">
        {examples.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrentExample(index)}
            className={`px-4 py-2 rounded whitespace-nowrap ${
              currentExample === index
                ? 'bg-blue-500 text-white'
                : 'bg-gray-200 hover:bg-gray-300'
            }`}
          >
            Example {index + 1}
          </button>
        ))}
      </div>

      {/* Current Example */}
      <div className="bg-gray-50 p-6 rounded-lg">
        <h2 className="text-xl font-bold mb-3 text-blue-600">
          {examples[currentExample].title}
        </h2>
        
        <p className="text-gray-700 mb-4">
          {examples[currentExample].description}
        </p>

        {/* Code */}
        <div className="mb-4">
          <h3 className="font-semibold mb-2">Code:</h3>
          <pre className="bg-gray-800 text-white p-4 rounded overflow-x-auto text-sm">
            {examples[currentExample].code}
          </pre>
        </div>

        {/* Result */}
        <div className="mb-4">
          <h3 className="font-semibold mb-2">Result:</h3>
          {renderResult(examples[currentExample].result)}
        </div>

        {/* Step by Step */}
        {examples[currentExample].step_by_step && (
          <div>
            <h3 className="font-semibold mb-2">Step-by-step execution:</h3>
            <div className="bg-white border rounded p-3 space-y-1">
              {examples[currentExample].step_by_step!.map((step, index) => (
                <div key={index} className="text-sm font-mono text-gray-600">
                  {step}
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Key Concepts */}
      <div className="mt-8 grid md:grid-cols-2 gap-6">
        <div className="bg-blue-50 p-4 rounded">
          <h3 className="font-bold text-blue-800 mb-2">✅ Remember:</h3>
          <ul className="text-sm text-blue-700 space-y-1">
            <li>• Always return the accumulator</li>
            <li>• Initial value prevents errors</li>
            <li>• Accumulator can be any data type</li>
            <li>• Great for transforming arrays</li>
          </ul>
        </div>
        
        <div className="bg-red-50 p-4 rounded">
          <h3 className="font-bold text-red-800 mb-2">⚠️ Common Mistakes:</h3>
          <ul className="text-sm text-red-700 space-y-1">
            <li>• Forgetting to return accumulator</li>
            <li>• Not providing initial value</li>
            <li>• Mutating the accumulator directly</li>
            <li>• Using reduce for simple iterations</li>
          </ul>
        </div>
      </div>

      {/* Sample Data Display */}
      <div className="mt-6 bg-gray-50 p-4 rounded">
        <h3 className="font-semibold mb-2">Sample Data Used:</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-2 text-sm">
          {sampleSeats.map(seat => (
            <div key={seat.id} className="bg-white p-2 rounded border">
              <strong>{seat.id}</strong> - {seat.type} - ${seat.price} - {seat.status}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}