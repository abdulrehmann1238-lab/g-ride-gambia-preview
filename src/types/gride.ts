export type RideCategoryId = 'standard' | 'comfort' | 'xl';

export type PaymentMethod = 'Cash' | 'Mobile Money' | 'Card';

export type BookingStatus =
  | 'Pending'
  | 'Accepted'
  | 'In Progress'
  | 'Completed'
  | 'Cancelled';

export type ActiveRidePhase =
  | 'idle'
  | 'matching'
  | 'driver_assigned'
  | 'driver_arriving'
  | 'driver_arrived'
  | 'in_progress'
  | 'arriving_destination'
  | 'completed';

export type DriverTripPhase =
  | 'idle'
  | 'request_received'
  | 'accepted'
  | 'heading_to_pickup'
  | 'arrived_at_pickup'
  | 'passenger_onboard'
  | 'trip_in_progress'
  | 'trip_completed';

export interface GambiaLocation {
  id: string;
  name: string;
  area: string;
  lat: number;
  lng: number;
  popular?: boolean;
}

export interface RideCategory {
  id: RideCategoryId;
  name: string;
  description: string;
  capacity: number;
  etaMinutes: number;
  baseFare: number;
  perKmRate: number;
  multiplier: number;
}

export interface Passenger {
  id: string;
  name: string;
  email: string;
  phone: string;
  totalTrips: number;
  totalSpending: number;
  registrationDate: string;
  status: 'Active' | 'Inactive';
  avatarInitials: string;
}

export interface Driver {
  id: string;
  name: string;
  phone: string;
  email: string;
  rating: number;
  completedTrips: number;
  earnings: number;
  availability: 'Online' | 'On Trip' | 'Offline';
  status: 'Active' | 'Pending Review' | 'Suspended';
  vehicleId: string;
  vehicleLabel: string;
  plateNumber: string;
  vehicleColor: string;
  lat: number;
  lng: number;
  avatarInitials: string;
}

export interface Vehicle {
  id: string;
  make: string;
  model: string;
  year: number;
  registration: string;
  color: string;
  category: RideCategoryId;
  driverId: string | null;
  driverName: string;
  availability: 'Available' | 'In Use' | 'Maintenance';
  maintenanceStatus: 'Good' | 'Due Soon' | 'In Service';
}

export interface Booking {
  id: string;
  passengerId: string;
  passengerName: string;
  driverId: string | null;
  driverName: string;
  pickup: string;
  destination: string;
  pickupCoords: [number, number];
  destinationCoords: [number, number];
  category: RideCategoryId;
  distanceKm: number;
  durationMin: number;
  fare: number;
  paymentMethod: PaymentMethod;
  paymentStatus: 'Paid' | 'Pending' | 'Failed';
  status: BookingStatus;
  createdAt: string;
  vehicleLabel?: string;
  plateNumber?: string;
}

export interface Transaction {
  id: string;
  bookingId: string;
  passengerName: string;
  method: PaymentMethod;
  amount: number;
  date: string;
  status: 'Successful' | 'Pending' | 'Failed';
}

export interface NotificationItem {
  id: string;
  title: string;
  message: string;
  type: 'booking' | 'driver' | 'payment' | 'system';
  timestamp: string;
  read: boolean;
}

export interface DemoSettings {
  companyName: string;
  serviceRegion: string;
  currency: string;
  baseFareStandard: number;
  baseFareComfort: number;
  baseFareXl: number;
  autoMatchSeconds: number;
  emailNotifications: boolean;
  smsAlerts: boolean;
}

export interface ToastMessage {
  id: string;
  title: string;
  description?: string;
  variant?: 'default' | 'success' | 'warning';
}
