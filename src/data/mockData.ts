import type {
  Booking,
  DemoSettings,
  Driver,
  GambiaLocation,
  NotificationItem,
  Passenger,
  RideCategory,
  Transaction,
  Vehicle,
} from '../types/gride';

export const GAMBIA_LOCATIONS: GambiaLocation[] = [
  { id: 'loc-banjul', name: 'Banjul', area: 'Banjul City Centre', lat: 13.4549, lng: -16.579, popular: true },
  { id: 'loc-serrekunda', name: 'Serrekunda', area: 'Westfield Junction', lat: 13.4383, lng: -16.6781, popular: true },
  { id: 'loc-bakau', name: 'Bakau', area: 'Cape Point & Kachikally', lat: 13.4781, lng: -16.6819, popular: true },
  { id: 'loc-fajara', name: 'Fajara', area: 'Atlantic Boulevard', lat: 13.4664, lng: -16.6952, popular: true },
  { id: 'loc-kololi', name: 'Kololi', area: 'Senegambia Strip', lat: 13.4437, lng: -16.7155, popular: true },
  { id: 'loc-kotu', name: 'Kotu', area: 'Kotu Beach Road', lat: 13.4555, lng: -16.7082, popular: true },
  { id: 'loc-kanifing', name: 'Kanifing', area: 'Kairaba Avenue', lat: 13.4496, lng: -16.6725, popular: true },
  { id: 'loc-brusubi', name: 'Brusubi', area: 'Brusubi Turntable', lat: 13.3958, lng: -16.7277, popular: true },
  { id: 'loc-bijilo', name: 'Bijilo', area: 'Bijilo Forest Park', lat: 13.4281, lng: -16.7244, popular: false },
  { id: 'loc-brikama', name: 'Brikama', area: 'Brikama Town', lat: 13.2714, lng: -16.6494, popular: false },
  { id: 'loc-senegambia', name: 'Senegambia', area: 'Tourism Development Area', lat: 13.4412, lng: -16.7186, popular: true },
];

export const RIDE_CATEGORIES: RideCategory[] = [
  {
    id: 'standard',
    name: 'G-RIDE Standard',
    description: 'Reliable everyday sedans for quick city trips across Greater Banjul.',
    capacity: 4,
    etaMinutes: 4,
    baseFare: 120,
    perKmRate: 35,
    multiplier: 1,
  },
  {
    id: 'comfort',
    name: 'G-RIDE Comfort',
    description: 'Newer air-conditioned vehicles with extra legroom and top-rated drivers.',
    capacity: 4,
    etaMinutes: 6,
    baseFare: 180,
    perKmRate: 48,
    multiplier: 1.35,
  },
  {
    id: 'xl',
    name: 'G-RIDE XL',
    description: 'Spacious SUVs and minivans for groups, luggage, or airport transfers.',
    capacity: 6,
    etaMinutes: 8,
    baseFare: 250,
    perKmRate: 62,
    multiplier: 1.75,
  },
];

export function calculateRouteMetrics(
  pickup: GambiaLocation,
  destination: GambiaLocation,
  categoryId: RideCategory['id'] = 'standard'
) {
  const R = 6371;
  const dLat = ((destination.lat - pickup.lat) * Math.PI) / 180;
  const dLng = ((destination.lng - pickup.lng) * Math.PI) / 180;
  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos((pickup.lat * Math.PI) / 180) *
      Math.cos((destination.lat * Math.PI) / 180) *
      Math.sin(dLng / 2) *
      Math.sin(dLng / 2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  const rawKm = Math.max(2.1, R * c * 1.28);
  const distanceKm = Number(rawKm.toFixed(1));
  const durationMin = Math.max(6, Math.round(distanceKm * 2.4 + 3));
  const category = RIDE_CATEGORIES.find((cat) => cat.id === categoryId) || RIDE_CATEGORIES[0];
  const fare = Math.round((category.baseFare + distanceKm * category.perKmRate) / 5) * 5;
  return { distanceKm, durationMin, fare };
}

export const INITIAL_PASSENGERS: Passenger[] = [
  { id: 'PAS-001', name: 'Alex Morgan', email: 'alex.morgan@demo.gride', phone: '+220 700 0101', totalTrips: 18, totalSpending: 6450, registrationDate: '2026-01-12', status: 'Active', avatarInitials: 'AM' },
  { id: 'PAS-002', name: 'Fatou Jallow', email: 'fatou.j@demo.gride', phone: '+220 700 0102', totalTrips: 24, totalSpending: 8920, registrationDate: '2026-01-15', status: 'Active', avatarInitials: 'FJ' },
  { id: 'PAS-003', name: 'Lamin Ceesay', email: 'lamin.c@demo.gride', phone: '+220 700 0103', totalTrips: 11, totalSpending: 3840, registrationDate: '2026-01-19', status: 'Active', avatarInitials: 'LC' },
  { id: 'PAS-004', name: 'Mariama Touray', email: 'mariama.t@demo.gride', phone: '+220 700 0104', totalTrips: 31, totalSpending: 11250, registrationDate: '2026-01-22', status: 'Active', avatarInitials: 'MT' },
  { id: 'PAS-005', name: 'Ousman Sowe', email: 'ousman.s@demo.gride', phone: '+220 700 0105', totalTrips: 9, totalSpending: 2950, registrationDate: '2026-02-01', status: 'Active', avatarInitials: 'OS' },
  { id: 'PAS-006', name: 'Isatou Njie', email: 'isatou.n@demo.gride', phone: '+220 700 0106', totalTrips: 19, totalSpending: 7100, registrationDate: '2026-02-04', status: 'Active', avatarInitials: 'IN' },
  { id: 'PAS-007', name: 'Modou Barrow', email: 'modou.b@demo.gride', phone: '+220 700 0107', totalTrips: 7, totalSpending: 2410, registrationDate: '2026-02-11', status: 'Active', avatarInitials: 'MB' },
  { id: 'PAS-008', name: 'Awa Camara', email: 'awa.c@demo.gride', phone: '+220 700 0108', totalTrips: 15, totalSpending: 5400, registrationDate: '2026-02-14', status: 'Active', avatarInitials: 'AC' },
  { id: 'PAS-009', name: 'Ebrima Bah', email: 'ebrima.b@demo.gride', phone: '+220 700 0109', totalTrips: 22, totalSpending: 7980, registrationDate: '2026-02-20', status: 'Active', avatarInitials: 'EB' },
  { id: 'PAS-010', name: 'Binta Jammeh', email: 'binta.j@demo.gride', phone: '+220 700 0110', totalTrips: 4, totalSpending: 1320, registrationDate: '2026-03-02', status: 'Inactive', avatarInitials: 'BJ' },
  { id: 'PAS-011', name: 'Sulayman Bojang', email: 'sulayman.b@demo.gride', phone: '+220 700 0111', totalTrips: 13, totalSpending: 4680, registrationDate: '2026-03-05', status: 'Active', avatarInitials: 'SB' },
  { id: 'PAS-012', name: 'Kaddy Faye', email: 'kaddy.f@demo.gride', phone: '+220 700 0112', totalTrips: 16, totalSpending: 5890, registrationDate: '2026-03-09', status: 'Active', avatarInitials: 'KF' },
  { id: 'PAS-013', name: 'Musa Darboe', email: 'musa.d@demo.gride', phone: '+220 700 0113', totalTrips: 8, totalSpending: 2740, registrationDate: '2026-03-14', status: 'Active', avatarInitials: 'MD' },
  { id: 'PAS-014', name: 'Rohey Mendy', email: 'rohey.m@demo.gride', phone: '+220 700 0114', totalTrips: 27, totalSpending: 9630, registrationDate: '2026-03-18', status: 'Active', avatarInitials: 'RM' },
  { id: 'PAS-015', name: 'Alieu Gomez', email: 'alieu.g@demo.gride', phone: '+220 700 0115', totalTrips: 6, totalSpending: 2150, registrationDate: '2026-03-25', status: 'Active', avatarInitials: 'AG' },
  { id: 'PAS-016', name: 'Ndey Sanneh', email: 'ndey.s@demo.gride', phone: '+220 700 0116', totalTrips: 14, totalSpending: 4920, registrationDate: '2026-04-02', status: 'Active', avatarInitials: 'NS' },
  { id: 'PAS-017', name: 'Baboucarr Joof', email: 'baboucarr.j@demo.gride', phone: '+220 700 0117', totalTrips: 10, totalSpending: 3560, registrationDate: '2026-04-08', status: 'Active', avatarInitials: 'BJ' },
  { id: 'PAS-018', name: 'Haddy Drammeh', email: 'haddy.d@demo.gride', phone: '+220 700 0118', totalTrips: 3, totalSpending: 980, registrationDate: '2026-04-12', status: 'Inactive', avatarInitials: 'HD' },
  { id: 'PAS-019', name: 'Pa Modou Gibba', email: 'pamodou.g@demo.gride', phone: '+220 700 0119', totalTrips: 20, totalSpending: 7340, registrationDate: '2026-04-19', status: 'Active', avatarInitials: 'PG' },
  { id: 'PAS-020', name: 'Sainabou Kujabi', email: 'sainabou.k@demo.gride', phone: '+220 700 0120', totalTrips: 12, totalSpending: 4210, registrationDate: '2026-04-25', status: 'Active', avatarInitials: 'SK' },
  { id: 'PAS-021', name: 'Tijan Conteh', email: 'tijan.c@demo.gride', phone: '+220 700 0121', totalTrips: 9, totalSpending: 3120, registrationDate: '2026-05-03', status: 'Active', avatarInitials: 'TC' },
  { id: 'PAS-022', name: 'Amie Suso', email: 'amie.s@demo.gride', phone: '+220 700 0122', totalTrips: 17, totalSpending: 6180, registrationDate: '2026-05-09', status: 'Active', avatarInitials: 'AS' },
  { id: 'PAS-023', name: 'Momodou Colley', email: 'momodou.c@demo.gride', phone: '+220 700 0123', totalTrips: 5, totalSpending: 1790, registrationDate: '2026-05-14', status: 'Active', avatarInitials: 'MC' },
  { id: 'PAS-024', name: 'Yassin Fatty', email: 'yassin.f@demo.gride', phone: '+220 700 0124', totalTrips: 21, totalSpending: 7650, registrationDate: '2026-05-20', status: 'Active', avatarInitials: 'YF' },
  { id: 'PAS-025', name: 'Dawda Sonko', email: 'dawda.s@demo.gride', phone: '+220 700 0125', totalTrips: 11, totalSpending: 3940, registrationDate: '2026-05-28', status: 'Active', avatarInitials: 'DS' },
];

export const INITIAL_DRIVERS: Driver[] = [
  { id: 'DRV-001', name: 'Michael Johnson', phone: '+220 710 0201', email: 'michael.j@demo.gride', rating: 4.9, completedTrips: 142, earnings: 48600, availability: 'Online', status: 'Active', vehicleId: 'VEH-001', vehicleLabel: 'Toyota Corolla 2022', plateNumber: 'BJL 4821 A', vehicleColor: 'Silver', lat: 13.4496, lng: -16.6725, avatarInitials: 'MJ' },
  { id: 'DRV-002', name: 'Bakary Manneh', phone: '+220 710 0202', email: 'bakary.m@demo.gride', rating: 4.8, completedTrips: 118, earnings: 41200, availability: 'Online', status: 'Active', vehicleId: 'VEH-002', vehicleLabel: 'Hyundai Elantra 2021', plateNumber: 'KM 2194 B', vehicleColor: 'White', lat: 13.4437, lng: -16.7155, avatarInitials: 'BM' },
  { id: 'DRV-003', name: 'Sheriff Tamba', phone: '+220 710 0203', email: 'sheriff.t@demo.gride', rating: 4.9, completedTrips: 164, earnings: 56400, availability: 'On Trip', status: 'Active', vehicleId: 'VEH-003', vehicleLabel: 'Toyota RAV4 2022', plateNumber: 'BJL 7730 C', vehicleColor: 'Forest Green', lat: 13.4664, lng: -16.6952, avatarInitials: 'ST' },
  { id: 'DRV-004', name: 'Lamin Kanyi', phone: '+220 710 0204', email: 'lamin.k@demo.gride', rating: 4.7, completedTrips: 89, earnings: 31400, availability: 'Online', status: 'Active', vehicleId: 'VEH-004', vehicleLabel: 'Kia Cerato 2020', plateNumber: 'KM 5512 D', vehicleColor: 'Charcoal', lat: 13.4383, lng: -16.6781, avatarInitials: 'LK' },
  { id: 'DRV-005', name: 'Omar Cham', phone: '+220 710 0205', email: 'omar.c@demo.gride', rating: 4.8, completedTrips: 105, earnings: 36900, availability: 'On Trip', status: 'Active', vehicleId: 'VEH-005', vehicleLabel: 'Toyota Camry 2021', plateNumber: 'BJL 9043 E', vehicleColor: 'Pearl White', lat: 13.4549, lng: -16.579, avatarInitials: 'OC' },
  { id: 'DRV-006', name: 'Salifu Jaiteh', phone: '+220 710 0206', email: 'salifu.j@demo.gride', rating: 4.6, completedTrips: 74, earnings: 25800, availability: 'Offline', status: 'Active', vehicleId: 'VEH-006', vehicleLabel: 'Nissan Sentra 2020', plateNumber: 'KM 3381 F', vehicleColor: 'Grey', lat: 13.3958, lng: -16.7277, avatarInitials: 'SJ' },
  { id: 'DRV-007', name: 'Abdoulie Njie', phone: '+220 710 0207', email: 'abdoulie.n@demo.gride', rating: 4.9, completedTrips: 131, earnings: 45100, availability: 'Online', status: 'Active', vehicleId: 'VEH-007', vehicleLabel: 'Honda Civic 2022', plateNumber: 'BJL 6120 G', vehicleColor: 'Midnight Blue', lat: 13.4781, lng: -16.6819, avatarInitials: 'AN' },
  { id: 'DRV-008', name: 'Yusupha Sanyang', phone: '+220 710 0208', email: 'yusupha.s@demo.gride', rating: 4.7, completedTrips: 92, earnings: 32600, availability: 'Online', status: 'Active', vehicleId: 'VEH-008', vehicleLabel: 'Toyota Highlander 2021', plateNumber: 'KM 8824 H', vehicleColor: 'Silver', lat: 13.4555, lng: -16.7082, avatarInitials: 'YS' },
  { id: 'DRV-009', name: 'Yankuba Fatty', phone: '+220 710 0209', email: 'yankuba.f@demo.gride', rating: 4.5, completedTrips: 58, earnings: 19800, availability: 'Offline', status: 'Pending Review', vehicleId: 'VEH-009', vehicleLabel: 'Hyundai Tucson 2020', plateNumber: 'KM 1409 J', vehicleColor: 'Sand', lat: 13.4281, lng: -16.7244, avatarInitials: 'YF' },
  { id: 'DRV-010', name: 'Kebba Demba', phone: '+220 710 0210', email: 'kebba.d@demo.gride', rating: 4.8, completedTrips: 110, earnings: 38700, availability: 'Online', status: 'Active', vehicleId: 'VEH-010', vehicleLabel: 'Toyota Corolla 2023', plateNumber: 'BJL 3095 K', vehicleColor: 'White', lat: 13.4412, lng: -16.7186, avatarInitials: 'KD' },
  { id: 'DRV-011', name: 'Ansumana Leigh', phone: '+220 710 0211', email: 'ansumana.l@demo.gride', rating: 4.7, completedTrips: 83, earnings: 28900, availability: 'Offline', status: 'Active', vehicleId: 'VEH-011', vehicleLabel: 'Kia Sportage 2021', plateNumber: 'KM 7412 L', vehicleColor: 'Dark Grey', lat: 13.2714, lng: -16.6494, avatarInitials: 'AL' },
  { id: 'DRV-012', name: 'Foday Kinteh', phone: '+220 710 0212', email: 'foday.k@demo.gride', rating: 4.9, completedTrips: 151, earnings: 52300, availability: 'Online', status: 'Active', vehicleId: 'VEH-012', vehicleLabel: 'Toyota Camry 2022', plateNumber: 'BJL 9918 M', vehicleColor: 'Black', lat: 13.451, lng: -16.665, avatarInitials: 'FK' },
];

export const INITIAL_VEHICLES: Vehicle[] = [
  { id: 'VEH-001', make: 'Toyota', model: 'Corolla', year: 2022, registration: 'BJL 4821 A', color: 'Silver', category: 'standard', driverId: 'DRV-001', driverName: 'Michael Johnson', availability: 'Available', maintenanceStatus: 'Good' },
  { id: 'VEH-002', make: 'Hyundai', model: 'Elantra', year: 2021, registration: 'KM 2194 B', color: 'White', category: 'standard', driverId: 'DRV-002', driverName: 'Bakary Manneh', availability: 'Available', maintenanceStatus: 'Good' },
  { id: 'VEH-003', make: 'Toyota', model: 'RAV4', year: 2022, registration: 'BJL 7730 C', color: 'Forest Green', category: 'xl', driverId: 'DRV-003', driverName: 'Sheriff Tamba', availability: 'In Use', maintenanceStatus: 'Good' },
  { id: 'VEH-004', make: 'Kia', model: 'Cerato', year: 2020, registration: 'KM 5512 D', color: 'Charcoal', category: 'standard', driverId: 'DRV-004', driverName: 'Lamin Kanyi', availability: 'Available', maintenanceStatus: 'Good' },
  { id: 'VEH-005', make: 'Toyota', model: 'Camry', year: 2021, registration: 'BJL 9043 E', color: 'Pearl White', category: 'comfort', driverId: 'DRV-005', driverName: 'Omar Cham', availability: 'In Use', maintenanceStatus: 'Good' },
  { id: 'VEH-006', make: 'Nissan', model: 'Sentra', year: 2020, registration: 'KM 3381 F', color: 'Grey', category: 'standard', driverId: 'DRV-006', driverName: 'Salifu Jaiteh', availability: 'Available', maintenanceStatus: 'Due Soon' },
  { id: 'VEH-007', make: 'Honda', model: 'Civic', year: 2022, registration: 'BJL 6120 G', color: 'Midnight Blue', category: 'comfort', driverId: 'DRV-007', driverName: 'Abdoulie Njie', availability: 'Available', maintenanceStatus: 'Good' },
  { id: 'VEH-008', make: 'Toyota', model: 'Highlander', year: 2021, registration: 'KM 8824 H', color: 'Silver', category: 'xl', driverId: 'DRV-008', driverName: 'Yusupha Sanyang', availability: 'Available', maintenanceStatus: 'Good' },
  { id: 'VEH-009', make: 'Hyundai', model: 'Tucson', year: 2020, registration: 'KM 1409 J', color: 'Sand', category: 'xl', driverId: 'DRV-009', driverName: 'Yankuba Fatty', availability: 'Maintenance', maintenanceStatus: 'In Service' },
  { id: 'VEH-010', make: 'Toyota', model: 'Corolla', year: 2023, registration: 'BJL 3095 K', color: 'White', category: 'standard', driverId: 'DRV-010', driverName: 'Kebba Demba', availability: 'Available', maintenanceStatus: 'Good' },
  { id: 'VEH-011', make: 'Kia', model: 'Sportage', year: 2021, registration: 'KM 7412 L', color: 'Dark Grey', category: 'xl', driverId: 'DRV-011', driverName: 'Ansumana Leigh', availability: 'Available', maintenanceStatus: 'Good' },
  { id: 'VEH-012', make: 'Toyota', model: 'Camry', year: 2022, registration: 'BJL 9918 M', color: 'Black', category: 'comfort', driverId: 'DRV-012', driverName: 'Foday Kinteh', availability: 'Available', maintenanceStatus: 'Good' },
  { id: 'VEH-013', make: 'Mazda', model: '6', year: 2021, registration: 'BJL 2241 N', color: 'Silver', category: 'comfort', driverId: null, driverName: 'Unassigned', availability: 'Available', maintenanceStatus: 'Good' },
  { id: 'VEH-014', make: 'Toyota', model: 'Prado', year: 2022, registration: 'BJL 8011 P', color: 'White', category: 'xl', driverId: null, driverName: 'Unassigned', availability: 'Available', maintenanceStatus: 'Good' },
  { id: 'VEH-015', make: 'Hyundai', model: 'Accent', year: 2020, registration: 'KM 6650 Q', color: 'Grey', category: 'standard', driverId: null, driverName: 'Unassigned', availability: 'Maintenance', maintenanceStatus: 'In Service' },
];

const pickLoc = (idx: number) => GAMBIA_LOCATIONS[idx % GAMBIA_LOCATIONS.length];

export const INITIAL_BOOKINGS: Booking[] = Array.from({ length: 30 }, (_, i) => {
  const passenger = INITIAL_PASSENGERS[i % INITIAL_PASSENGERS.length];
  const driver = INITIAL_DRIVERS[i % INITIAL_DRIVERS.length];
  const pickup = pickLoc(i);
  const dest = pickLoc(i + 3);
  const categories: RideCategory['id'][] = ['standard', 'comfort', 'xl'];
  const category = categories[i % 3];
  const { distanceKm, durationMin, fare } = calculateRouteMetrics(pickup, dest, category);
  const methods: Transaction['method'][] = ['Mobile Money', 'Cash', 'Card'];
  const paymentMethod = methods[i % 3];

  let status: Booking['status'] = 'Completed';
  let paymentStatus: Booking['paymentStatus'] = 'Paid';

  if (i === 0) {
    status = 'In Progress';
    paymentStatus = 'Pending';
  } else if (i === 1) {
    status = 'Accepted';
    paymentStatus = 'Pending';
  } else if (i === 2) {
    status = 'Pending';
    paymentStatus = 'Pending';
  } else if (i === 7 || i === 19) {
    status = 'Cancelled';
    paymentStatus = 'Failed';
  }

  const day = String(Math.max(1, 20 - Math.floor(i / 2))).padStart(2, '0');
  const hour = String(8 + (i % 11)).padStart(2, '0');
  const min = String((i * 13) % 60).padStart(2, '0');

  return {
    id: `BK-${String(1030 - i).padStart(4, '0')}`,
    passengerId: passenger.id,
    passengerName: passenger.name,
    driverId: status === 'Pending' ? null : driver.id,
    driverName: status === 'Pending' ? 'Awaiting Driver' : driver.name,
    pickup: pickup.name,
    destination: dest.name,
    pickupCoords: [pickup.lat, pickup.lng],
    destinationCoords: [dest.lat, dest.lng],
    category,
    distanceKm,
    durationMin,
    fare,
    paymentMethod,
    paymentStatus,
    status,
    createdAt: `2026-12-${day} ${hour}:${min}`,
    vehicleLabel: driver.vehicleLabel,
    plateNumber: driver.plateNumber,
  };
});

export const INITIAL_TRANSACTIONS: Transaction[] = INITIAL_BOOKINGS.map((bk, i) => ({
  id: `TXN-${String(9030 - i).padStart(4, '0')}`,
  bookingId: bk.id,
  passengerName: bk.passengerName,
  method: bk.paymentMethod,
  amount: bk.fare,
  date: bk.createdAt,
  status:
    bk.paymentStatus === 'Paid'
      ? 'Successful'
      : bk.paymentStatus === 'Pending'
      ? 'Pending'
      : 'Failed',
}));

export const DRIVER_WEEKLY_EARNINGS = [
  { day: 'Mon', earnings: 1450, trips: 5 },
  { day: 'Tue', earnings: 1890, trips: 6 },
  { day: 'Wed', earnings: 1620, trips: 5 },
  { day: 'Thu', earnings: 2340, trips: 8 },
  { day: 'Fri', earnings: 2780, trips: 9 },
  { day: 'Sat', earnings: 3120, trips: 10 },
  { day: 'Sun', earnings: 2150, trips: 7 },
];

export const MONTHLY_REVENUE_DATA = [
  { month: 'Jan', revenue: 184000, bookings: 520 },
  { month: 'Feb', revenue: 212000, bookings: 610 },
  { month: 'Mar', revenue: 248000, bookings: 695 },
  { month: 'Apr', revenue: 275000, bookings: 780 },
  { month: 'May', revenue: 310000, bookings: 865 },
  { month: 'Jun', revenue: 342000, bookings: 940 },
  { month: 'Jul', revenue: 368000, bookings: 1015 },
  { month: 'Aug', revenue: 395000, bookings: 1090 },
  { month: 'Sep', revenue: 421000, bookings: 1160 },
  { month: 'Oct', revenue: 458000, bookings: 1245 },
  { month: 'Nov', revenue: 492000, bookings: 1330 },
  { month: 'Dec', revenue: 534000, bookings: 1420 },
];

export const INITIAL_NOTIFICATIONS: NotificationItem[] = [
  { id: 'NTF-01', title: 'New booking received', message: 'BK-1030 requested from Banjul to Fajara.', type: 'booking', timestamp: '2 mins ago', read: false },
  { id: 'NTF-02', title: 'Driver accepted ride', message: 'Bakary Manneh accepted BK-1029 in Serrekunda.', type: 'driver', timestamp: '8 mins ago', read: false },
  { id: 'NTF-03', title: 'Payment recorded', message: 'GMD 345 via Mobile Money for BK-1027.', type: 'payment', timestamp: '19 mins ago', read: false },
  { id: 'NTF-04', title: 'Driver availability changed', message: 'Abdoulie Njie went online in Bakau.', type: 'driver', timestamp: '35 mins ago', read: true },
  { id: 'NTF-05', title: 'Ride completed', message: 'Omar Cham completed BK-1026 in Kololi.', type: 'booking', timestamp: '1 hour ago', read: true },
  { id: 'NTF-06', title: 'Fleet maintenance alert', message: 'Hyundai Tucson (KM 1409 J) marked In Service.', type: 'system', timestamp: '2 hours ago', read: true },
  { id: 'NTF-07', title: 'Payment recorded', message: 'GMD 420 via Card for BK-1025.', type: 'payment', timestamp: '3 hours ago', read: true },
  { id: 'NTF-08', title: 'New passenger registered', message: 'Dawda Sonko joined G-RIDE GAMBIA.', type: 'system', timestamp: '5 hours ago', read: true },
  { id: 'NTF-09', title: 'Ride completed', message: 'Michael Johnson completed BK-1024 in Kanifing.', type: 'booking', timestamp: '6 hours ago', read: true },
  { id: 'NTF-10', title: 'Daily summary ready', message: 'Greater Banjul operations report is available.', type: 'system', timestamp: 'Yesterday', read: true },
];

export const DEFAULT_SETTINGS: DemoSettings = {
  companyName: 'G-RIDE GAMBIA',
  serviceRegion: 'Greater Banjul Area, The Gambia',
  currency: 'GMD',
  baseFareStandard: 120,
  baseFareComfort: 180,
  baseFareXl: 250,
  autoMatchSeconds: 2,
  emailNotifications: true,
  smsAlerts: true,
};
