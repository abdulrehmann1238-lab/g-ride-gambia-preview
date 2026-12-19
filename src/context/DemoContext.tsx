import React, { createContext, useCallback, useContext, useEffect, useState } from 'react';
import type {
  ActiveRidePhase,
  Booking,
  DemoSettings,
  Driver,
  DriverTripPhase,
  GambiaLocation,
  NotificationItem,
  Passenger,
  PaymentMethod,
  RideCategoryId,
  ToastMessage,
  Transaction,
  Vehicle,
} from '../types/gride';
import {
  calculateRouteMetrics,
  DEFAULT_SETTINGS,
  GAMBIA_LOCATIONS,
  INITIAL_BOOKINGS,
  INITIAL_DRIVERS,
  INITIAL_NOTIFICATIONS,
  INITIAL_PASSENGERS,
  INITIAL_TRANSACTIONS,
  INITIAL_VEHICLES,
} from '../data/mockData';

const STORAGE_KEY = 'gride_gambia_demo_state_v1';

interface PersistedState {
  passengers: Passenger[];
  drivers: Driver[];
  vehicles: Vehicle[];
  bookings: Booking[];
  transactions: Transaction[];
  notifications: NotificationItem[];
  settings: DemoSettings;
  activeBookingId: string | null;
  activeRidePhase: ActiveRidePhase;
  driverOnline: boolean;
  driverTripPhase: DriverTripPhase;
  selectedPaymentMethod: PaymentMethod;
  draftPickupId: string;
  draftDestinationId: string;
  draftCategory: RideCategoryId;
}

const DEFAULT_STATE: PersistedState = {
  passengers: INITIAL_PASSENGERS,
  drivers: INITIAL_DRIVERS,
  vehicles: INITIAL_VEHICLES,
  bookings: INITIAL_BOOKINGS,
  transactions: INITIAL_TRANSACTIONS,
  notifications: INITIAL_NOTIFICATIONS,
  settings: DEFAULT_SETTINGS,
  activeBookingId: null,
  activeRidePhase: 'idle',
  driverOnline: true,
  driverTripPhase: 'idle',
  selectedPaymentMethod: 'Mobile Money',
  draftPickupId: 'loc-kanifing',
  draftDestinationId: 'loc-kololi',
  draftCategory: 'standard',
};

interface DemoContextValue extends PersistedState {
  toasts: ToastMessage[];
  addToast: (title: string, description?: string, variant?: ToastMessage['variant']) => void;
  dismissToast: (id: string) => void;
  setDraftRoute: (pickupId: string, destinationId: string, category?: RideCategoryId) => void;
  setSelectedPaymentMethod: (method: PaymentMethod) => void;
  createBooking: (params?: {
    pickup?: GambiaLocation;
    destination?: GambiaLocation;
    category?: RideCategoryId;
    paymentMethod?: PaymentMethod;
  }) => Booking;
  advanceActiveRidePhase: (phase?: ActiveRidePhase) => void;
  cancelActiveBooking: () => void;
  setDriverOnline: (online: boolean) => void;
  triggerIncomingRequest: () => void;
  acceptDriverRequest: () => void;
  declineDriverRequest: () => void;
  advanceDriverTripPhase: () => void;
  addDriver: (driver: Omit<Driver, 'id' | 'avatarInitials' | 'lat' | 'lng'>) => void;
  toggleDriverAvailability: (driverId: string) => void;
  updateDriverStatus: (driverId: string, status: Driver['status']) => void;
  addPassenger: (passenger: Omit<Passenger, 'id' | 'avatarInitials' | 'totalTrips' | 'totalSpending' | 'registrationDate'>) => void;
  addVehicle: (vehicle: Omit<Vehicle, 'id'>) => void;
  updateVehicle: (vehicle: Vehicle) => void;
  markNotificationRead: (id: string) => void;
  markAllNotificationsRead: () => void;
  updateSettings: (partial: Partial<DemoSettings>) => void;
  resetDemoData: () => void;
}

const DemoContext = createContext<DemoContextValue | undefined>(undefined);

function loadInitialState(): PersistedState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_STATE;
    const parsed = JSON.parse(raw) as Partial<PersistedState>;
    return { ...DEFAULT_STATE, ...parsed };
  } catch {
    return DEFAULT_STATE;
  }
}

export const DemoProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [state, setState] = useState<PersistedState>(loadInitialState);
  const [toasts, setToasts] = useState<ToastMessage[]>([]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Ignore storage quota errors
    }
  }, [state]);

  const dismissToast = useCallback((id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  const addToast = useCallback(
    (title: string, description?: string, variant: ToastMessage['variant'] = 'default') => {
      const id = `toast-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
      setToasts((prev) => [...prev.slice(-3), { id, title, description, variant }]);
      setTimeout(() => {
        dismissToast(id);
      }, 3600);
    },
    [dismissToast]
  );

  const setDraftRoute = useCallback(
    (pickupId: string, destinationId: string, category?: RideCategoryId) => {
      setState((prev) => ({
        ...prev,
        draftPickupId: pickupId,
        draftDestinationId: destinationId,
        draftCategory: category ?? prev.draftCategory,
      }));
    },
    []
  );

  const setSelectedPaymentMethod = useCallback((method: PaymentMethod) => {
    setState((prev) => ({ ...prev, selectedPaymentMethod: method }));
  }, []);

  const createBooking = useCallback(
    (params?: {
      pickup?: GambiaLocation;
      destination?: GambiaLocation;
      category?: RideCategoryId;
      paymentMethod?: PaymentMethod;
    }): Booking => {
      const pickup =
        params?.pickup ||
        GAMBIA_LOCATIONS.find((l) => l.id === state.draftPickupId) ||
        GAMBIA_LOCATIONS[6];
      const destination =
        params?.destination ||
        GAMBIA_LOCATIONS.find((l) => l.id === state.draftDestinationId) ||
        GAMBIA_LOCATIONS[4];
      const category = params?.category || state.draftCategory;
      const paymentMethod = params?.paymentMethod || state.selectedPaymentMethod;
      const { distanceKm, durationMin, fare } = calculateRouteMetrics(pickup, destination, category);

      const demoDriver = state.drivers.find((d) => d.id === 'DRV-001') || state.drivers[0];
      const newId = `BK-${1031 + state.bookings.length}`;
      const nowStr = new Date().toISOString().slice(0, 16).replace('T', ' ');

      const newBooking: Booking = {
        id: newId,
        passengerId: 'PAS-001',
        passengerName: 'Alex Morgan',
        driverId: demoDriver.id,
        driverName: demoDriver.name,
        pickup: pickup.name,
        destination: destination.name,
        pickupCoords: [pickup.lat, pickup.lng],
        destinationCoords: [destination.lat, destination.lng],
        category,
        distanceKm,
        durationMin,
        fare,
        paymentMethod,
        paymentStatus: 'Pending',
        status: 'Pending',
        createdAt: nowStr,
        vehicleLabel: demoDriver.vehicleLabel,
        plateNumber: demoDriver.plateNumber,
      };

      const newNotification: NotificationItem = {
        id: `NTF-${Date.now()}`,
        title: 'New booking received',
        message: `${newId}: Alex Morgan requested a ride from ${pickup.name} to ${destination.name}.`,
        type: 'booking',
        timestamp: 'Just now',
        read: false,
      };

      setState((prev) => ({
        ...prev,
        bookings: [newBooking, ...prev.bookings],
        notifications: [newNotification, ...prev.notifications],
        activeBookingId: newId,
        activeRidePhase: 'matching',
        driverTripPhase: prev.driverOnline ? 'request_received' : prev.driverTripPhase,
      }));

      return newBooking;
    },
    [state.draftPickupId, state.draftDestinationId, state.draftCategory, state.selectedPaymentMethod, state.drivers, state.bookings.length]
  );

  // Automatic 2s matching simulation when activeRidePhase === 'matching'
  useEffect(() => {
    if (state.activeRidePhase !== 'matching') return;
    const timer = setTimeout(() => {
      setState((prev) => {
        if (prev.activeRidePhase !== 'matching') return prev;
        return {
          ...prev,
          activeRidePhase: 'driver_assigned',
          bookings: prev.bookings.map((b) =>
            b.id === prev.activeBookingId ? { ...b, status: 'Accepted' } : b
          ),
        };
      });
      addToast('Driver matched', 'Michael Johnson is on the way in a Silver Toyota Corolla.', 'success');
    }, state.settings.autoMatchSeconds * 1000);
    return () => clearTimeout(timer);
  }, [state.activeRidePhase, state.settings.autoMatchSeconds, addToast]);

  const advanceActiveRidePhase = useCallback(
    (targetPhase?: ActiveRidePhase) => {
      const order: ActiveRidePhase[] = [
        'driver_assigned',
        'driver_arriving',
        'driver_arrived',
        'in_progress',
        'arriving_destination',
        'completed',
      ];
      setState((prev) => {
        const currentIdx = order.indexOf(prev.activeRidePhase);
        const nextPhase =
          targetPhase || (currentIdx >= 0 && currentIdx < order.length - 1 ? order[currentIdx + 1] : 'completed');

        const activeBooking = prev.bookings.find((b) => b.id === prev.activeBookingId);
        let updatedBookings = prev.bookings;
        let updatedTransactions = prev.transactions;
        let updatedDrivers = prev.drivers;
        let updatedNotifications = prev.notifications;

        if (activeBooking) {
          const bookingStatus =
            nextPhase === 'completed'
              ? 'Completed'
              : nextPhase === 'in_progress' || nextPhase === 'arriving_destination'
              ? 'In Progress'
              : 'Accepted';

          updatedBookings = prev.bookings.map((b) =>
            b.id === activeBooking.id
              ? {
                  ...b,
                  status: bookingStatus,
                  paymentStatus: nextPhase === 'completed' ? 'Paid' : b.paymentStatus,
                }
              : b
          );

          if (nextPhase === 'completed') {
            const exists = prev.transactions.some((t) => t.bookingId === activeBooking.id);
            if (!exists) {
              const txn: Transaction = {
                id: `TXN-${9031 + prev.transactions.length}`,
                bookingId: activeBooking.id,
                passengerName: activeBooking.passengerName,
                method: activeBooking.paymentMethod,
                amount: activeBooking.fare,
                date: new Date().toISOString().slice(0, 16).replace('T', ' '),
                status: 'Successful',
              };
              updatedTransactions = [txn, ...prev.transactions];
            }
            updatedDrivers = prev.drivers.map((d) =>
              d.id === activeBooking.driverId
                ? {
                    ...d,
                    completedTrips: d.completedTrips + 1,
                    earnings: d.earnings + Math.round(activeBooking.fare * 0.8),
                    availability: 'Online',
                  }
                : d
            );
            updatedNotifications = [
              {
                id: `NTF-${Date.now()}`,
                title: 'Ride completed & payment recorded',
                message: `${activeBooking.id} completed. GMD ${activeBooking.fare} via ${activeBooking.paymentMethod}.`,
                type: 'payment',
                timestamp: 'Just now',
                read: false,
              },
              ...prev.notifications,
            ];
          }
        }

        return {
          ...prev,
          activeRidePhase: nextPhase,
          bookings: updatedBookings,
          transactions: updatedTransactions,
          drivers: updatedDrivers,
          notifications: updatedNotifications,
          driverTripPhase: nextPhase === 'completed' ? 'trip_completed' : prev.driverTripPhase,
        };
      });
    },
    []
  );

  const cancelActiveBooking = useCallback(() => {
    setState((prev) => ({
      ...prev,
      activeRidePhase: 'idle',
      driverTripPhase: 'idle',
      bookings: prev.bookings.map((b) =>
        b.id === prev.activeBookingId ? { ...b, status: 'Cancelled', paymentStatus: 'Failed' } : b
      ),
      activeBookingId: null,
    }));
    addToast('Ride cancelled', 'Your demo booking has been cancelled.', 'warning');
  }, [addToast]);

  const setDriverOnline = useCallback(
    (online: boolean) => {
      setState((prev) => ({
        ...prev,
        driverOnline: online,
        driverTripPhase: online ? prev.driverTripPhase : 'idle',
        drivers: prev.drivers.map((d) =>
          d.id === 'DRV-001' ? { ...d, availability: online ? 'Online' : 'Offline' } : d
        ),
      }));
      addToast(
        online ? 'You are now online' : 'You are now offline',
        online ? 'Ready to receive Greater Banjul trip requests.' : 'You will not receive new requests.'
      );
    },
    [addToast]
  );

  const triggerIncomingRequest = useCallback(() => {
    setState((prev) => {
      if (!prev.driverOnline) return prev;
      const existingPending = prev.bookings.find(
        (b) => b.id === prev.activeBookingId && b.status !== 'Completed' && b.status !== 'Cancelled'
      );
      if (existingPending) {
        return { ...prev, driverTripPhase: 'request_received' };
      }
      const pickup = GAMBIA_LOCATIONS[6];
      const dest = GAMBIA_LOCATIONS[4];
      const { distanceKm, durationMin, fare } = calculateRouteMetrics(pickup, dest, 'standard');
      const newId = `BK-${1031 + prev.bookings.length}`;
      const newBooking: Booking = {
        id: newId,
        passengerId: 'PAS-001',
        passengerName: 'Alex Morgan',
        driverId: 'DRV-001',
        driverName: 'Michael Johnson',
        pickup: pickup.name,
        destination: dest.name,
        pickupCoords: [pickup.lat, pickup.lng],
        destinationCoords: [dest.lat, dest.lng],
        category: 'standard',
        distanceKm,
        durationMin,
        fare,
        paymentMethod: 'Mobile Money',
        paymentStatus: 'Pending',
        status: 'Pending',
        createdAt: new Date().toISOString().slice(0, 16).replace('T', ' '),
        vehicleLabel: 'Toyota Corolla 2022',
        plateNumber: 'BJL 4821 A',
      };
      return {
        ...prev,
        bookings: [newBooking, ...prev.bookings],
        activeBookingId: newId,
        driverTripPhase: 'request_received',
      };
    });
  }, []);

  const acceptDriverRequest = useCallback(() => {
    setState((prev) => ({
      ...prev,
      driverTripPhase: 'heading_to_pickup',
      activeRidePhase: prev.activeBookingId ? 'driver_arriving' : prev.activeRidePhase,
      bookings: prev.bookings.map((b) =>
        b.id === prev.activeBookingId ? { ...b, status: 'Accepted', driverId: 'DRV-001', driverName: 'Michael Johnson' } : b
      ),
      drivers: prev.drivers.map((d) => (d.id === 'DRV-001' ? { ...d, availability: 'On Trip' } : d)),
    }));
    addToast('Ride accepted', 'Navigate to pickup location.', 'success');
  }, [addToast]);

  const declineDriverRequest = useCallback(() => {
    setState((prev) => ({
      ...prev,
      driverTripPhase: 'idle',
    }));
    addToast('Request declined', 'You remain online for other nearby trips.');
  }, [addToast]);

  const advanceDriverTripPhase = useCallback(() => {
    const order: DriverTripPhase[] = [
      'heading_to_pickup',
      'arrived_at_pickup',
      'passenger_onboard',
      'trip_in_progress',
      'trip_completed',
    ];
    setState((prev) => {
      const idx = order.indexOf(prev.driverTripPhase);
      if (idx === -1) return prev;
      const next = idx < order.length - 1 ? order[idx + 1] : 'idle';

      let nextPassengerPhase = prev.activeRidePhase;
      if (next === 'arrived_at_pickup') nextPassengerPhase = 'driver_arrived';
      if (next === 'passenger_onboard' || next === 'trip_in_progress') nextPassengerPhase = 'in_progress';
      if (next === 'trip_completed') nextPassengerPhase = 'completed';

      const activeBooking = prev.bookings.find((b) => b.id === prev.activeBookingId);
      let updatedBookings = prev.bookings;
      let updatedTransactions = prev.transactions;
      let updatedDrivers = prev.drivers;

      if (activeBooking) {
        updatedBookings = prev.bookings.map((b) =>
          b.id === activeBooking.id
            ? {
                ...b,
                status:
                  next === 'trip_completed'
                    ? 'Completed'
                    : next === 'passenger_onboard' || next === 'trip_in_progress'
                    ? 'In Progress'
                    : 'Accepted',
                paymentStatus: next === 'trip_completed' ? 'Paid' : b.paymentStatus,
              }
            : b
        );

        if (next === 'trip_completed') {
          const exists = prev.transactions.some((t) => t.bookingId === activeBooking.id);
          if (!exists) {
            updatedTransactions = [
              {
                id: `TXN-${9031 + prev.transactions.length}`,
                bookingId: activeBooking.id,
                passengerName: activeBooking.passengerName,
                method: activeBooking.paymentMethod,
                amount: activeBooking.fare,
                date: new Date().toISOString().slice(0, 16).replace('T', ' '),
                status: 'Successful',
              },
              ...prev.transactions,
            ];
          }
          updatedDrivers = prev.drivers.map((d) =>
            d.id === 'DRV-001'
              ? {
                  ...d,
                  completedTrips: d.completedTrips + 1,
                  earnings: d.earnings + Math.round(activeBooking.fare * 0.8),
                  availability: 'Online',
                }
              : d
          );
        }
      }

      return {
        ...prev,
        driverTripPhase: next,
        activeRidePhase: nextPassengerPhase,
        bookings: updatedBookings,
        transactions: updatedTransactions,
        drivers: updatedDrivers,
      };
    });
  }, []);

  const addDriver = useCallback(
    (driver: Omit<Driver, 'id' | 'avatarInitials' | 'lat' | 'lng'>) => {
      const id = `DRV-${String(state.drivers.length + 1).padStart(3, '0')}`;
      const initials = driver.name
        .split(' ')
        .map((n) => n[0])
        .join('')
        .toUpperCase()
        .slice(0, 2);
      const newDriver: Driver = {
        ...driver,
        id,
        avatarInitials: initials,
        lat: 13.4496 + (Math.random() - 0.5) * 0.02,
        lng: -16.6725 + (Math.random() - 0.5) * 0.02,
      };
      setState((prev) => ({ ...prev, drivers: [newDriver, ...prev.drivers] }));
      addToast('Driver added', `${driver.name} has been added to the demo roster.`, 'success');
    },
    [state.drivers.length, addToast]
  );

  const toggleDriverAvailability = useCallback((driverId: string) => {
    setState((prev) => ({
      ...prev,
      drivers: prev.drivers.map((d) =>
        d.id === driverId
          ? { ...d, availability: d.availability === 'Online' ? 'Offline' : 'Online' }
          : d
      ),
    }));
  }, []);

  const updateDriverStatus = useCallback((driverId: string, status: Driver['status']) => {
    setState((prev) => ({
      ...prev,
      drivers: prev.drivers.map((d) => (d.id === driverId ? { ...d, status } : d)),
    }));
  }, []);

  const addPassenger = useCallback(
    (passenger: Omit<Passenger, 'id' | 'avatarInitials' | 'totalTrips' | 'totalSpending' | 'registrationDate'>) => {
      const id = `PAS-${String(state.passengers.length + 1).padStart(3, '0')}`;
      const initials = passenger.name
        .split(' ')
        .map((n) => n[0])
        .join('')
        .toUpperCase()
        .slice(0, 2);
      const newPassenger: Passenger = {
        ...passenger,
        id,
        avatarInitials: initials,
        totalTrips: 0,
        totalSpending: 0,
        registrationDate: new Date().toISOString().slice(0, 10),
      };
      setState((prev) => ({ ...prev, passengers: [newPassenger, ...prev.passengers] }));
      addToast('Passenger added', `${passenger.name} has been registered.`, 'success');
    },
    [state.passengers.length, addToast]
  );

  const addVehicle = useCallback(
    (vehicle: Omit<Vehicle, 'id'>) => {
      const id = `VEH-${String(state.vehicles.length + 1).padStart(3, '0')}`;
      setState((prev) => ({ ...prev, vehicles: [{ ...vehicle, id }, ...prev.vehicles] }));
      addToast('Vehicle added', `${vehicle.make} ${vehicle.model} added to fleet.`, 'success');
    },
    [state.vehicles.length, addToast]
  );

  const updateVehicle = useCallback(
    (vehicle: Vehicle) => {
      setState((prev) => ({
        ...prev,
        vehicles: prev.vehicles.map((v) => (v.id === vehicle.id ? vehicle : v)),
      }));
      addToast('Vehicle updated', `${vehicle.make} ${vehicle.model} saved.`, 'success');
    },
    [addToast]
  );

  const markNotificationRead = useCallback((id: string) => {
    setState((prev) => ({
      ...prev,
      notifications: prev.notifications.map((n) => (n.id === id ? { ...n, read: true } : n)),
    }));
  }, []);

  const markAllNotificationsRead = useCallback(() => {
    setState((prev) => ({
      ...prev,
      notifications: prev.notifications.map((n) => ({ ...n, read: true })),
    }));
  }, []);

  const updateSettings = useCallback(
    (partial: Partial<DemoSettings>) => {
      setState((prev) => ({
        ...prev,
        settings: { ...prev.settings, ...partial },
      }));
      addToast('Settings saved', 'Demo configuration updated.', 'success');
    },
    [addToast]
  );

  const resetDemoData = useCallback(() => {
    localStorage.removeItem(STORAGE_KEY);
    setState(DEFAULT_STATE);
    addToast('Demo data reset', 'All records restored to initial sample state.', 'success');
  }, [addToast]);

  return (
    <DemoContext.Provider
      value={{
        ...state,
        toasts,
        addToast,
        dismissToast,
        setDraftRoute,
        setSelectedPaymentMethod,
        createBooking,
        advanceActiveRidePhase,
        cancelActiveBooking,
        setDriverOnline,
        triggerIncomingRequest,
        acceptDriverRequest,
        declineDriverRequest,
        advanceDriverTripPhase,
        addDriver,
        toggleDriverAvailability,
        updateDriverStatus,
        addPassenger,
        addVehicle,
        updateVehicle,
        markNotificationRead,
        markAllNotificationsRead,
        updateSettings,
        resetDemoData,
      }}
    >
      {children}
    </DemoContext.Provider>
  );
};

export function useDemo() {
  const ctx = useContext(DemoContext);
  if (!ctx) throw new Error('useDemo must be used within DemoProvider');
  return ctx;
}
