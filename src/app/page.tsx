'use client';

import { useState, useCallback } from 'react';
import { CinemaGrid } from '@/components/CinemaGrid';
import { BookingSummary } from '@/components/BookingSummary';
import { Seat } from '@/types/seat';

// Generate initial seat data
const generateSeats = (): Seat[] => {
  const seats: Seat[] = [];
  const rows = ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H'];
  const seatsPerRow = 12;

  rows.forEach((row, rowIndex) => {
    for (let seatNumber = 1; seatNumber <= seatsPerRow; seatNumber++) {
      // Determine seat type based on row and position
      let type: 'standard' | 'premium' | 'vip' = 'standard';
      let price = 10; // Standard price

      if (rowIndex <= 2) { // First 3 rows are VIP
        type = 'vip';
        price = 25;
      } else if (rowIndex <= 4) { // Next 2 rows are premium
        type = 'premium';
        price = 15;
      }

      // Some seats are already booked (randomly)
      const isBooked = Math.random() < 0.15; // 15% chance of being booked

      seats.push({
        id: `${row}${seatNumber}`,
        row,
        number: seatNumber,
        status: isBooked ? 'booked' : 'available',
        price,
        type,
      });
    }
  });

  return seats;
};

export default function CinemaBooking() {
  const [seats, setSeats] = useState<Seat[]>(generateSeats());
  const [selectedSeats, setSelectedSeats] = useState<Seat[]>([]);

  const handleSeatClick = useCallback((clickedSeat: Seat) => {
    if (clickedSeat.status === 'booked') return;

    setSeats(prevSeats =>
      prevSeats.map(seat => {
        if (seat.id === clickedSeat.id) {
          const newStatus = seat.status === 'selected' ? 'available' : 'selected';
          return { ...seat, status: newStatus };
        }
        return seat;
      })
    );

    setSelectedSeats(prevSelected => {
      const isAlreadySelected = prevSelected.some(seat => seat.id === clickedSeat.id);

      if (isAlreadySelected) {
        return prevSelected.filter(seat => seat.id !== clickedSeat.id);
      } else {
        return [...prevSelected, { ...clickedSeat, status: 'selected' }];
      }
    });
  }, []);

  const totalPrice = selectedSeats.reduce((sum, seat) => sum + seat.price, 0);

  const handleConfirmBooking = () => {
    // Mark selected seats as booked
    setSeats(prevSeats =>
      prevSeats.map(seat => {
        if (selectedSeats.some(selected => selected.id === seat.id)) {
          return { ...seat, status: 'booked' };
        }
        return seat;
      })
    );

    // Clear selection
    setSelectedSeats([]);

    // Show confirmation (you could replace this with a proper modal)
    alert(`Booking confirmed! ${selectedSeats.length} seat(s) booked for $${totalPrice}`);
  };

  const handleClearSelection = () => {
    // Reset selected seats to available
    setSeats(prevSeats =>
      prevSeats.map(seat => {
        if (seat.status === 'selected') {
          return { ...seat, status: 'available' };
        }
        return seat;
      })
    );
    setSelectedSeats([]);
  };

  const primeNumber = (num: number) => {
    if (num <= 1) return false;
    for (let i = 2; i <= Math.sqrt(num); i++) {
      if (num % i === 0) return false;
    }
    return true;
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-900 via-blue-900 to-indigo-900 p-4">
      <div className="container mx-auto">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-white mb-2">Cinema Seat Booking</h1>
          <p className="text-gray-300">Select your seats for the best movie experience</p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Cinema Grid */}
          <div className="lg:col-span-2">
            <CinemaGrid seats={seats} onSeatClick={handleSeatClick} />
          </div>

          {/* Booking Summary */}
          <div className="lg:col-span-1">
            <BookingSummary
              selectedSeats={selectedSeats}
              totalPrice={totalPrice}
              onConfirmBooking={handleConfirmBooking}
              onClearSelection={handleClearSelection}
            />
          </div>
        </div>
        <div>
          <p>Prime Number</p>
          <p>{primeNumber(11) ? '11 is a prime number' : '11 is not a prime number'}</p>
          <p>{primeNumber(15) ? '15 is a prime number' : '15 is not a prime number'}</p>
        </div>

        {/* Footer Info */}
        <div className="mt-8 text-center text-gray-400 text-sm">
          <p>Click on available seats to select them. VIP and Premium seats offer enhanced comfort and viewing experience.</p>
          <div className="mt-4 space-x-4 flex flex-wrap gap-4 justify-center">
            <a
              href="/reduce"
              className="inline-block bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg transition-colors duration-200"
            >
              📚 Learn Reduce Function
            </a>
            <a
              href="/prime"
              className="inline-block bg-purple-600 hover:bg-purple-700 text-white px-4 py-2 rounded-lg transition-colors duration-200"
            >
              🔢 Prime Number Deep Dive
            </a>
            <a
              href="/rendering"
              className="inline-block bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 text-white px-4 py-2 rounded-lg transition-all duration-200"
            >
              🎭 CSR vs SSR vs SSG vs ISR
            </a>
            <a
              href="/FRONTEND-CHEATSHEET.md"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-lg transition-colors duration-200"
            >
              📋 Complete Cheatsheet
            </a>
            <a
              href="/QUICK-REFERENCE.md"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block bg-orange-600 hover:bg-orange-700 text-white px-4 py-2 rounded-lg transition-colors duration-200"
            >
              ⚡ Quick Reference
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}