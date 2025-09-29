import React from 'react';
import { Seat } from '@/types/seat';

interface BookingSummaryProps {
  selectedSeats: Seat[];
  totalPrice: number;
  onConfirmBooking: () => void;
  onClearSelection: () => void;
}

export const BookingSummary: React.FC<BookingSummaryProps> = ({
  selectedSeats,
  totalPrice,
  onConfirmBooking,
  onClearSelection,
}) => {
  if (selectedSeats.length === 0) {
    return (
      <div className="bg-white p-6 rounded-lg shadow-lg">
        <h3 className="text-xl font-bold text-gray-800 mb-4">Booking Summary</h3>
        <p className="text-gray-600">No seats selected</p>
      </div>
    );
  }

  return (
    <div className="bg-white p-6 rounded-lg shadow-lg">
      <h3 className="text-xl font-bold text-gray-800 mb-4">Booking Summary</h3>
      
      {/* Selected Seats */}
      <div className="mb-6">
        <h4 className="font-semibold text-gray-700 mb-2">Selected Seats:</h4>
        <div className="space-y-2">
          {selectedSeats.map((seat) => (
            <div key={seat.id} className="flex justify-between items-center bg-gray-50 p-2 rounded">
              <span className="text-sm">
                Row {seat.row}, Seat {seat.number}
                <span className="ml-2 px-2 py-1 text-xs rounded bg-blue-100 text-blue-800">
                  {seat.type}
                </span>
              </span>
              <span className="font-semibold">${seat.price}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Total */}
      <div className="border-t pt-4 mb-6">
        <div className="flex justify-between items-center">
          <span className="text-lg font-bold">Total:</span>
          <span className="text-xl font-bold text-green-600">${totalPrice}</span>
        </div>
        <p className="text-sm text-gray-600 mt-1">
          {selectedSeats.length} seat{selectedSeats.length !== 1 ? 's' : ''} selected
        </p>
      </div>

      {/* Actions */}
      <div className="space-y-3">
        <button
          onClick={onConfirmBooking}
          className="w-full bg-green-600 hover:bg-green-700 text-white font-bold py-3 px-4 rounded-lg transition-colors duration-200"
        >
          Confirm Booking
        </button>
        <button
          onClick={onClearSelection}
          className="w-full bg-gray-500 hover:bg-gray-600 text-white font-bold py-2 px-4 rounded-lg transition-colors duration-200"
        >
          Clear Selection
        </button>
      </div>

      {/* Booking Info */}
      <div className="mt-4 p-3 bg-blue-50 rounded-lg">
        <p className="text-sm text-blue-800">
          <strong>Movie:</strong> The Amazing Cinema Experience<br />
          <strong>Show Time:</strong> 7:30 PM<br />
          <strong>Date:</strong> Today<br />
          <strong>Hall:</strong> Cinema Hall 1
        </p>
      </div>
    </div>
  );
};