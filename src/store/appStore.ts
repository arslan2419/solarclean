import { create } from 'zustand';

import {
  alerts as seedAlerts,
  availability as seedAvailability,
  bookings as seedBookings,
  DEMO_PASSWORD,
  detections as seedDetections,
  panels as seedPanels,
  providers as seedProviders,
  reviews as seedReviews,
  services as seedServices,
  users,
} from '@/src/mocks/data';
import type {
  Alert,
  AvailabilitySlot,
  Booking,
  BookingStatus,
  DetectionResult,
  Panel,
  ProviderProfile,
  Review,
  ServiceOffering,
  User,
  UserRole,
} from '@/src/types';

interface AppState {
  user: User | null;
  authError: string | null;
  authLoading: boolean;
  panels: Panel[];
  detections: DetectionResult[];
  alerts: Alert[];
  providers: ProviderProfile[];
  services: ServiceOffering[];
  availability: AvailabilitySlot[];
  bookings: Booking[];
  reviews: Review[];

  login: (email: string, password: string, role?: UserRole) => Promise<boolean>;
  register: (payload: {
    name: string;
    email: string;
    phone: string;
    password: string;
    role: UserRole;
  }) => Promise<boolean>;
  clearAuthError: () => void;
  logout: () => void;
  markAlertRead: (id: string) => void;
  markAllAlertsRead: () => void;
  addPanel: (panel: Omit<Panel, 'id' | 'customerId' | 'lastScanAt' | 'status'>) => void;
  updateBookingStatus: (
    id: string,
    status: BookingStatus,
    providerNote?: string
  ) => void;
  createBooking: (payload: Omit<Booking, 'id' | 'createdAt' | 'status'>) => Booking;
  cancelBooking: (id: string) => void;
  addReview: (payload: Omit<Review, 'id' | 'createdAt'>) => void;
  upsertService: (service: ServiceOffering) => void;
  toggleServiceActive: (id: string) => void;
  toggleAvailability: (id: string) => void;
  updateProviderProfile: (patch: Partial<ProviderProfile>) => void;
  updateUserProfile: (patch: Partial<User>) => void;
}

export const useAppStore = create<AppState>((set, get) => ({
  user: null,
  authError: null,
  authLoading: false,
  panels: seedPanels,
  detections: seedDetections,
  alerts: seedAlerts,
  providers: seedProviders,
  services: seedServices,
  availability: seedAvailability,
  bookings: seedBookings,
  reviews: seedReviews,

  login: async (email, password, role) => {
    set({ authLoading: true, authError: null });
    await new Promise((r) => setTimeout(r, 500));
    const found = users.find(
      (u) =>
        u.email.toLowerCase() === email.trim().toLowerCase() &&
        (!role || u.role === role)
    );
    if (!found || password !== DEMO_PASSWORD) {
      set({
        authLoading: false,
        authError: 'Invalid email or password. Try the demo accounts.',
      });
      return false;
    }
    set({ user: found, authLoading: false, authError: null });
    return true;
  },

  register: async ({ name, email, phone, password, role }) => {
    set({ authLoading: true, authError: null });
    await new Promise((r) => setTimeout(r, 600));
    if (!name.trim() || !email.trim() || !password) {
      set({ authLoading: false, authError: 'Please fill all required fields.' });
      return false;
    }
    if (users.some((u) => u.email.toLowerCase() === email.toLowerCase())) {
      set({ authLoading: false, authError: 'An account with this email already exists.' });
      return false;
    }
    const newUser: User = {
      id: `u-${Date.now()}`,
      name: name.trim(),
      email: email.trim().toLowerCase(),
      phone: phone.trim(),
      role,
    };
    users.push(newUser);

    if (role === 'provider') {
      const profile: ProviderProfile = {
        id: `prov-${Date.now()}`,
        userId: newUser.id,
        businessName: `${newUser.name}'s Cleaning`,
        bio: 'New cleaning provider on SolarClean.',
        serviceArea: 'Lahore',
        yearsExperience: 1,
        rating: 0,
        reviewCount: 0,
        startingPrice: 2500,
        verified: false,
      };
      set((s) => ({
        user: newUser,
        authLoading: false,
        authError: null,
        providers: [profile, ...s.providers],
      }));
      return true;
    }

    set({ user: newUser, authLoading: false, authError: null });
    return true;
  },

  clearAuthError: () => set({ authError: null }),

  logout: () => set({ user: null, authError: null }),

  markAlertRead: (id) =>
    set((s) => ({
      alerts: s.alerts.map((a) => (a.id === id ? { ...a, read: true } : a)),
    })),

  markAllAlertsRead: () =>
    set((s) => ({ alerts: s.alerts.map((a) => ({ ...a, read: true })) })),

  addPanel: (panel) => {
    const user = get().user;
    if (!user) return;
    const next: Panel = {
      ...panel,
      id: `panel-${Date.now()}`,
      customerId: user.id,
      lastScanAt: new Date().toISOString(),
      status: 'unknown',
    };
    set((s) => ({ panels: [next, ...s.panels] }));
  },

  updateBookingStatus: (id, status, providerNote) =>
    set((s) => ({
      bookings: s.bookings.map((b) =>
        b.id === id ? { ...b, status, providerNote: providerNote ?? b.providerNote } : b
      ),
    })),

  createBooking: (payload) => {
    const booking: Booking = {
      ...payload,
      id: `book-${Date.now()}`,
      status: 'pending',
      createdAt: new Date().toISOString(),
    };
    set((s) => ({ bookings: [booking, ...s.bookings] }));
    return booking;
  },

  cancelBooking: (id) =>
    set((s) => ({
      bookings: s.bookings.map((b) =>
        b.id === id ? { ...b, status: 'cancelled' } : b
      ),
    })),

  addReview: (payload) => {
    const review: Review = {
      ...payload,
      id: `rev-${Date.now()}`,
      createdAt: new Date().toISOString(),
    };
    set((s) => ({ reviews: [review, ...s.reviews] }));
  },

  upsertService: (service) =>
    set((s) => {
      const exists = s.services.some((x) => x.id === service.id);
      return {
        services: exists
          ? s.services.map((x) => (x.id === service.id ? service : x))
          : [service, ...s.services],
      };
    }),

  toggleServiceActive: (id) =>
    set((s) => ({
      services: s.services.map((svc) =>
        svc.id === id ? { ...svc, active: !svc.active } : svc
      ),
    })),

  toggleAvailability: (id) =>
    set((s) => ({
      availability: s.availability.map((slot) =>
        slot.id === id ? { ...slot, enabled: !slot.enabled } : slot
      ),
    })),

  updateProviderProfile: (patch) => {
    const user = get().user;
    if (!user) return;
    set((s) => ({
      providers: s.providers.map((p) =>
        p.userId === user.id ? { ...p, ...patch } : p
      ),
    }));
  },

  updateUserProfile: (patch) =>
    set((s) => ({
      user: s.user ? { ...s.user, ...patch } : null,
    })),
}));
