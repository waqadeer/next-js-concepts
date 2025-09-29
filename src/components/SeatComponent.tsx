import React from 'react';
import { Seat } from '@/types/seat';

interface SeatComponentProps {
  seat: Seat;
  onSeatClick: (seat: Seat) => void;
}

export const SeatComponent: React.FC<SeatComponentProps> = ({ seat, onSeatClick }) => {
  const getSeatStyle = () => {
    const baseStyle = "w-8 h-8 mx-1 my-1 rounded-t-lg border-2 cursor-pointer transition-all duration-200 hover:scale-110 flex items-center justify-center text-xs font-bold";
    
    switch (seat.status) {
      case 'available':
        return seat.type === 'vip' 
          ? `${baseStyle} bg-yellow-200 border-yellow-400 hover:bg-yellow-300 text-yellow-800`
          : seat.type === 'premium'
          ? `${baseStyle} bg-blue-200 border-blue-400 hover:bg-blue-300 text-blue-800`
          : `${baseStyle} bg-gray-200 border-gray-400 hover:bg-gray-300 text-gray-800`;
      
      case 'selected':
        return `${baseStyle} bg-green-500 border-green-600 text-white shadow-lg`;
      
      case 'booked':
        return `${baseStyle} bg-red-500 border-red-600 text-white cursor-not-allowed`;
      
      default:
        return baseStyle;
    }
  };

  const handleClick = () => {
    if (seat.status !== 'booked') {
      onSeatClick(seat);
    }
  };

  return (
    <div
      className={getSeatStyle()}
      onClick={handleClick}
      title={`Row ${seat.row}, Seat ${seat.number} - $${seat.price} (${seat.type})`}
    >
      {seat.number}
    </div>
  );
};