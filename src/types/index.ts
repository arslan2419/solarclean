export type UserRole = 'customer' | 'provider';

export type BookingStatus =
  | 'pending'
  | 'confirmed'
  | 'rejected'
  | 'cancelled'
  | 'completed';

export type Severity = 'none' | 'low' | 'medium' | 'high';

export type DetectionType = 'dust' | 'birdDroppings' | 'scratches' | 'clean';

export type AlertType =
  | 'dust'
  | 'birdDroppings'
  | 'scratch'
  | 'booking'
  | 'maintenance';

export type MockListState = 'loading' | 'success' | 'empty' | 'error';

export type Recommendation = 'clean' | 'monitor' | 'maintenance' | 'none';

export interface User {
  id: string;
  name: string;
  email: string;
  phone: string;
  role: UserRole;
  avatarUrl?: string;
  address?: string;
}

export interface Panel {
  id: string;
  customerId: string;
  name: string;
  location: string;
  capacityKw: number;
  installedAt: string;
  lastScanAt: string;
  status: 'healthy' | 'needs_cleaning' | 'needs_maintenance' | 'unknown';
}

export interface DetectionResult {
  id: string;
  panelId: string;
  capturedAt: string;
  imageUrl: string;
  dust: boolean;
  birdDroppings: boolean;
  scratches: boolean;
  dustSeverity: Severity;
  birdSeverity: Severity;
  scratchSeverity: Severity;
  overallSeverity: Severity;
  recommendation: Recommendation;
  notes: string;
}

export interface Alert {
  id: string;
  userId: string;
  type: AlertType;
  title: string;
  message: string;
  createdAt: string;
  read: boolean;
  relatedId?: string;
}

export interface ProviderProfile {
  id: string;
  userId: string;
  businessName: string;
  bio: string;
  serviceArea: string;
  yearsExperience: number;
  rating: number;
  reviewCount: number;
  startingPrice: number;
  avatarUrl?: string;
  coverUrl?: string;
  verified: boolean;
}

export interface ServiceOffering {
  id: string;
  providerId: string;
  name: string;
  description: string;
  price: number;
  durationMinutes: number;
  active: boolean;
}

export interface AvailabilitySlot {
  id: string;
  providerId: string;
  dayOfWeek: number; // 0=Sun
  startTime: string;
  endTime: string;
  enabled: boolean;
}

export interface Booking {
  id: string;
  customerId: string;
  providerId: string;
  serviceId: string;
  panelId?: string;
  status: BookingStatus;
  scheduledAt: string;
  address: string;
  notes?: string;
  providerNote?: string;
  createdAt: string;
  detectionId?: string;
}

export interface Review {
  id: string;
  bookingId: string;
  customerId: string;
  providerId: string;
  rating: number;
  comment: string;
  createdAt: string;
}
