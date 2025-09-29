export interface Seat {
  id: string;
  row: string;
  number: number;
  status: 'available' | 'selected' | 'booked';
  price: number;
  type: 'standard' | 'premium' | 'vip';
}

export interface BookingState {
  selectedSeats: Seat[];
  totalPrice: number;
}