import { Property, User } from './property';

export interface Visit {
  id: string;
  propertyId: string;
  property?: Property;
  tenantId: string;
  tenant?: User;
  landlordId: string;
  landlord?: User;
  date: string;
  time: string;
  status: VisitStatus;
  visitType: VisitType;
  feedback?: string;
  rating?: number;
  cancelReason?: string;
  createdAt: string;
  updatedAt: string;
}

export enum VisitStatus {
  PENDING = 'PENDING',
  CONFIRMED = 'CONFIRMED',
  COMPLETED = 'COMPLETED',
  CANCELLED = 'CANCELLED',
}

export enum VisitType {
  INSTANT_TOUR = 'INSTANT_TOUR',
  SCHEDULED_VISIT = 'SCHEDULED_VISIT',
  PROPERTY_TOUR = 'PROPERTY_TOUR',
  INITIAL_VISIT = 'INITIAL_VISIT',
}
