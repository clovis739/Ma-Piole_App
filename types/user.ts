export interface User {
  id: string;
  email: string;
  name?: string;
  role: UserRole;
  phoneNumber?: string;
  avatarUrl?: string;
  createdAt: string;
  updatedAt: string;
}

export enum UserRole {
  TENANT = 'TENANT',
  LANDLORD = 'LANDLORD',
  ADMIN = 'ADMIN',
}

export interface UserProfile extends User {
  memberSince: string;
  rating?: number;
  completedBookings?: number;
  favoriteProperties?: number;
  totalSpent?: string;
  activeRentals?: number;
}

export interface AuthState {
  user: User | null;
  isAuthenticated: boolean;
  loading: boolean;
  error: string | null;
}
