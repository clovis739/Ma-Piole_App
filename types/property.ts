export interface Property {
  id: string;
  title: string;
  description: string;
  price: number;
  currency: string;
  location: string;
  address?: string;
  latitude?: number;
  longitude?: number;
  type: PropertyType;
  listingType: ListingType;
  bedrooms: number;
  bathrooms: number;
  area?: number;
  features: string[];
  isAvailable: boolean;
  landlordId: string;
  landlord?: User;
  images: PropertyImage[];
  reservations?: Reservation[];
  reviews?: Review[];
  averageRating?: number;
  totalReviews?: number;
  createdAt: string;
  updatedAt: string;
}

export interface PropertyImage {
  id: string;
  url: string;
  propertyId: string;
}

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

export interface Reservation {
  id: string;
  startDate: string;
  endDate: string;
  totalPrice: number;
  status: ReservationStatus;
  tenantId: string;
  propertyId: string;
  tenant?: User;
  property?: Property;
  createdAt: string;
  updatedAt: string;
}

export interface Review {
  id: string;
  rating: number;
  comment?: string;
  userId: string;
  propertyId: string;
  user?: User;
  property?: Property;
  createdAt: string;
}

export interface Wishlist {
  id: string;
  userId: string;
  propertyId: string;
  user?: User;
  property?: Property;
  createdAt: string;
}

export enum UserRole {
  TENANT = 'TENANT',
  LANDLORD = 'LANDLORD',
  ADMIN = 'ADMIN',
}

export enum PropertyType {
  APARTMENT = 'APARTMENT',
  HOUSE = 'HOUSE',
  STUDIO = 'STUDIO',
  VILLA = 'VILLA',
  COMMERCIAL = 'COMMERCIAL',
  LAND = 'LAND',
}

export enum ListingType {
  RENT = 'RENT',
  SALE = 'SALE',
}

export enum ReservationStatus {
  PENDING = 'PENDING',
  CONFIRMED = 'CONFIRMED',
  CANCELLED = 'CANCELLED',
  COMPLETED = 'COMPLETED',
}
