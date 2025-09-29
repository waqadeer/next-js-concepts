import React from 'react';
import { Seat } from '@/types/seat';
import { SeatComponent } from './SeatComponent';

interface CinemaGridProps {
  seats: Seat[];
  onSeatClick: (seat: Seat) => void;
}

export const CinemaGrid: React.FC<CinemaGridProps> = ({ seats, onSeatClick }) => {
  // Group seats by row
  const seatsByRow = seats.reduce((acc, seat) => {
    if (!acc[seat.row]) {
      acc[seat.row] = [];
    }
    acc[seat.row].push(seat);
    return acc;
  }, {} as Record<string, Seat[]>);

  // Sort rows alphabetically and seats by number within each row
  const sortedRows = Object.keys(seatsByRow).sort();

  return (
    <div className="bg-gray-900 p-8 rounded-lg">
      {/* Screen */}
      <div className="mb-12 flex justify-center">
        <div className="w-3/4 h-4 bg-gradient-to-r from-gray-700 via-gray-300 to-gray-700 rounded-t-full border-2 border-gray-400 relative">
          <div className="absolute -bottom-8 left-1/2 transform -translate-x-1/2 text-gray-400 text-sm font-semibold">
            SCREEN
          </div>
        </div>
      </div>

      {/* Seating Area */}
      <div className="space-y-4">
        {sortedRows.map((row) => {
          const rowSeats = seatsByRow[row].sort((a, b) => a.number - b.number);
          return (
            <div key={row} className="flex items-center justify-center">
              {/* Row Label */}
              <div className="w-8 text-center text-white font-bold mr-4">
                {row}
              </div>
              
              {/* Seats */}
              <div className="flex">
                {rowSeats.map((seat, index) => (
                  <React.Fragment key={seat.id}>
                    <SeatComponent seat={seat} onSeatClick={onSeatClick} />
                    {/* Add aisle space after seat 6 */}
                    {index === 5 && <div className="w-8"></div>}
                  </React.Fragment>
                ))}
              </div>
              
              {/* Row Label (right side) */}
              <div className="w-8 text-center text-white font-bold ml-4">
                {row}
              </div>
            </div>
          );
        })}
      </div>

      {/* Legend */}
      <div className="mt-8 flex justify-center space-x-8">
        <div className="flex items-center space-x-2">
          <div className="w-4 h-4 bg-gray-200 border-2 border-gray-400 rounded-t-lg"></div>
          <span className="text-white text-sm">Available</span>
        </div>
        <div className="flex items-center space-x-2">
          <div className="w-4 h-4 bg-green-500 border-2 border-green-600 rounded-t-lg"></div>
          <span className="text-white text-sm">Selected</span>
        </div>
        <div className="flex items-center space-x-2">
          <div className="w-4 h-4 bg-red-500 border-2 border-red-600 rounded-t-lg"></div>
          <span className="text-white text-sm">Booked</span>
        </div>
        <div className="flex items-center space-x-2">
          <div className="w-4 h-4 bg-blue-200 border-2 border-blue-400 rounded-t-lg"></div>
          <span className="text-white text-sm">Premium ($15)</span>
        </div>
        <div className="flex items-center space-x-2">
          <div className="w-4 h-4 bg-yellow-200 border-2 border-yellow-400 rounded-t-lg"></div>
          <span className="text-white text-sm">VIP ($25)</span>
        </div>
      </div>
    </div>
  );
};