// Mock API data for our examples
export interface Movie {
  id: number;
  title: string;
  genre: string;
  year: number;
  rating: number;
  description: string;
  poster: string;
  showtimes: string[];
}

export interface User {
  id: number;
  name: string;
  email: string;
  membershipLevel: 'standard' | 'premium' | 'vip';
  joinDate: string;
}

export interface TheaterStats {
  totalMovies: number;
  totalSeats: number;
  occupancyRate: number;
  revenue: number;
  lastUpdated: string;
}

// Simulated API delays
export const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

// Mock movie data
export const mockMovies: Movie[] = [
  {
    id: 1,
    title: "The Amazing Cinema Experience",
    genre: "Action",
    year: 2024,
    rating: 8.5,
    description: "An incredible journey through the world of cinema technology.",
    poster: "🎬",
    showtimes: ["2:00 PM", "5:30 PM", "8:00 PM"]
  },
  {
    id: 2,
    title: "Code Warriors",
    genre: "Sci-Fi",
    year: 2024,
    rating: 9.1,
    description: "Developers fight bugs in a virtual reality world.",
    poster: "💻",
    showtimes: ["1:30 PM", "4:00 PM", "7:30 PM"]
  },
  {
    id: 3,
    title: "React Romance",
    genre: "Comedy",
    year: 2023,
    rating: 7.8,
    description: "A love story between two frontend developers.",
    poster: "💕",
    showtimes: ["3:00 PM", "6:00 PM", "9:00 PM"]
  }
];

// Mock user data
export const mockUsers: User[] = [
  {
    id: 1,
    name: "John Developer",
    email: "john@example.com",
    membershipLevel: "premium",
    joinDate: "2023-01-15"
  },
  {
    id: 2,
    name: "Sarah Coder",
    email: "sarah@example.com",
    membershipLevel: "vip",
    joinDate: "2022-08-20"
  }
];

// Simulated API functions
export const fetchMovies = async (): Promise<Movie[]> => {
  await delay(1000); // Simulate API delay
  return mockMovies;
};

export const fetchMovie = async (id: number): Promise<Movie | null> => {
  await delay(800);
  return mockMovies.find(movie => movie.id === id) || null;
};

export const fetchUser = async (id: number): Promise<User | null> => {
  await delay(600);
  return mockUsers.find(user => user.id === id) || null;
};

export const fetchTheaterStats = async (): Promise<TheaterStats> => {
  await delay(500);
  return {
    totalMovies: mockMovies.length,
    totalSeats: 96, // 8 rows × 12 seats
    occupancyRate: Math.floor(Math.random() * 40) + 60, // 60-100%
    revenue: Math.floor(Math.random() * 10000) + 50000,
    lastUpdated: new Date().toISOString()
  };
};