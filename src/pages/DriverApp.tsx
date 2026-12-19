import React, { useEffect, useMemo, useState } from 'react';
import {
  Bar,
  BarChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import {
  Car,
  CheckCircle2,
  Clock,
  DollarSign,
  History,
  MapPin,
  Navigation,
  Power,
  Star,
  User,
} from 'lucide-react';
import { BrandLogo } from '../components/BrandLogo';
import { InteractiveMap } from '../components/InteractiveMap';
import { useDemo } from '../context/DemoContext';
import { DRIVER_WEEKLY_EARNINGS } from '../data/mockData';

type DriverTab = 'dashboard' | 'earnings' | 'history' | 'profile';

export const DriverApp: React.FC = () => {
  const {
    drivers,
    bookings,
    activeBookingId,
    driverOnline,
    driverTripPhase,
    setDriverOnline,
    triggerIncomingRequest,
    acceptDriverRequest,
    declineDriverRequest,
    advanceDriverTripPhase,
  } = useDemo();

  const [activeTab, setActiveTab] = useState<DriverTab>('dashboard');
  const [earningsPeriod, setEarningsPeriod] = useState<'daily' | 'weekly' | 'monthly'>('weekly');
  const [countdown, setCountdown] = useState(20);

  const driver = useMemo(
    () => drivers.find((d) => d.id === 'DRV-001') || drivers[0],
    [drivers]
  );

  const activeBooking = useMemo(
    () => bookings.find((b) => b.id === activeBookingId) || null,
    [bookings, activeBookingId]
  );

  const driverTrips = useMemo(
    () => bookings.filter((b) => b.driverId === 'DRV-001' && b.status === 'Completed'),
    [bookings]
  );

  useEffect(() => {
    if (driverTripPhase !== 'request_received') {
      setCountdown(20);
      return;
    }
    const timer = setInterval(() => {
      setCountdown((c) => (c > 1 ? c - 1 : 20));
    }, 1000);
    return () => clearInterval(timer);
  }, [driverTripPhase]);

  const nextActionLabel: Record<string, string> = {
    heading_to_pickup: "I've Arrived at Pickup",
    arrived_at_pickup: 'Passenger Onboard',
    passenger_onboard: 'Start Trip',
    trip_in_progress: 'Complete Trip',
    trip_completed: 'Finish & Return Online',
  };

  const navInstruction: Record<string, string> = {
    heading_to_pickup: 'Continue towards Kairaba Avenue (1.2 km to pickup)',
    arrived_at_pickup: 'Waiting at pickup point for Alex Morgan',
    passenger_onboard: 'Confirm destination: Kololi / Senegambia Strip',
    trip_in_progress: 'Turn right towards Senegambia Highway (3.4 km remaining)',
    trip_completed: 'Arrived at destination. Earnings added.',
  };

  return (
    <div className="min-h-screen bg-[#FAF9F5] text-[#292E2B] pb-20 lg:pb-8">
      {/* Top Bar */}
      <header className="sticky top-0 z-30 bg-white border-b border-[#E9E9E2]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <BrandLogo variant="dark" size="sm" />
            <span className="px-2.5 py-0.5 rounded-[8px] bg-[#E7EEE7] text-[#244D3B] text-xs font-semibold">
              Driver App
            </span>
          </div>

          <div className="hidden sm:flex items-center gap-2">
            {(
              [
                { id: 'dashboard', label: 'Drive' },
                { id: 'earnings', label: 'Earnings' },
                { id: 'history', label: 'Trip History' },
                { id: 'profile', label: 'Profile & Vehicle' },
              ] as { id: DriverTab; label: string }[]
            ).map((t) => (
              <button
                key={t.id}
                onClick={() => setActiveTab(t.id)}
                className={`px-3.5 py-2 rounded-[10px] text-sm font-medium transition-colors ${
                  activeTab === t.id
                    ? 'bg-[#244D3B] text-white'
                    : 'text-[#292E2B] hover:bg-[#E7EEE7]/60'
                }`}
              >
                {t.label}
              </button>
            ))}
          </div>

          <button
            onClick={() => setDriverOnline(!driverOnline)}
            className={`inline-flex items-center gap-2 px-4 py-2 rounded-[10px] text-sm font-semibold transition-all ${
              driverOnline
                ? 'bg-[#244D3B] text-white'
                : 'bg-[#EDE5D8] text-[#292E2B]'
            }`}
          >
            <Power className="w-4 h-4" />
            {driverOnline ? 'Online' : 'Offline'}
          </button>
        </div>
      </header>

      <main className="max-w-6xl mx-auto p-4 sm:p-6 space-y-6">
        {activeTab === 'dashboard' && (
          <>
            {/* Greeting + Quick Metrics */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <h1 className="font-heading text-2xl sm:text-3xl font-bold">
                  Welcome back, Michael.
                </h1>
                <p className="text-sm text-[#858B86]">
                  {driverOnline
                    ? "You're online and ready for trips across Greater Banjul."
                    : "You're currently offline. Go online to receive requests."}
                </p>
              </div>
              {driverOnline && driverTripPhase === 'idle' && (
                <button
                  onClick={triggerIncomingRequest}
                  className="px-4 py-2.5 rounded-[10px] bg-[#19392D] hover:bg-[#244D3B] text-white text-sm font-semibold transition-colors"
                >
                  Simulate Incoming Request
                </button>
              )}
            </div>

            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
              {[
                { label: "Today's Earnings", value: 'GMD 2,150', icon: DollarSign },
                { label: 'Completed Rides', value: String(driver.completedTrips), icon: CheckCircle2 },
                { label: 'Driving Time', value: '5h 40m', icon: Clock },
                { label: 'Driver Rating', value: `${driver.rating} ★`, icon: Star },
              ].map((stat) => {
                const Icon = stat.icon;
                return (
                  <div
                    key={stat.label}
                    className="rounded-[16px] bg-white border border-[#E9E9E2] p-4 flex items-center justify-between"
                  >
                    <div>
                      <p className="text-xs text-[#858B86]">{stat.label}</p>
                      <p className="text-xl font-bold text-[#292E2B] tabular-nums mt-1">
                        {stat.value}
                      </p>
                    </div>
                    <div className="w-10 h-10 rounded-[10px] bg-[#E7EEE7] text-[#244D3B] flex items-center justify-center">
                      <Icon className="w-5 h-5" />
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="grid lg:grid-cols-12 gap-6 items-start">
              {/* Left: Trip / Request Panel */}
              <div className="lg:col-span-5 space-y-4">
                {!driverOnline && (
                  <div className="rounded-[18px] bg-white border border-[#E9E9E2] p-6 text-center space-y-4">
                    <div className="w-14 h-14 mx-auto rounded-full bg-[#EDE5D8] flex items-center justify-center text-[#292E2B]">
                      <Power className="w-6 h-6" />
                    </div>
                    <h2 className="font-heading text-xl font-bold">You&apos;re currently offline</h2>
                    <p className="text-sm text-[#858B86]">
                      Switch online to view nearby demand and accept ride requests.
                    </p>
                    <button
                      onClick={() => setDriverOnline(true)}
                      className="w-full py-3.5 rounded-[12px] bg-[#244D3B] text-white font-semibold text-sm"
                    >
                      Go Online Now
                    </button>
                  </div>
                )}

                {driverOnline && driverTripPhase === 'idle' && (
                  <div className="rounded-[18px] bg-white border border-[#E9E9E2] p-6 space-y-4">
                    <div className="flex items-center gap-3">
                      <span className="w-3 h-3 rounded-full bg-[#244D3B] animate-pulse" />
                      <h2 className="font-heading text-lg font-bold">
                        Scanning for nearby requests...
                      </h2>
                    </div>
                    <p className="text-sm text-[#858B86]">
                      High demand around Kairaba Avenue, Westfield, and Senegambia Strip.
                    </p>
                    <button
                      onClick={triggerIncomingRequest}
                      className="w-full py-3.5 rounded-[12px] bg-[#244D3B] hover:bg-[#19392D] text-white font-semibold text-sm"
                    >
                      Simulate Incoming Ride Request
                    </button>
                  </div>
                )}

                {driverOnline && driverTripPhase === 'request_received' && activeBooking && (
                  <div className="rounded-[18px] bg-white border-2 border-[#244D3B] p-6 space-y-5">
                    <div className="flex items-center justify-between">
                      <span className="px-2.5 py-1 rounded-[8px] bg-[#E7EEE7] text-[#244D3B] text-xs font-bold">
                        New Ride Request
                      </span>
                      <span className="text-xs font-bold text-[#B97960] tabular-nums">
                        {countdown}s
                      </span>
                    </div>

                    <div className="space-y-2">
                      <p className="text-xs text-[#858B86]">Passenger</p>
                      <p className="text-base font-bold">{activeBooking.passengerName}</p>
                    </div>

                    <div className="rounded-[14px] bg-[#FAF9F5] border border-[#E9E9E2] p-4 space-y-2.5 text-sm">
                      <div className="flex items-center gap-2">
                        <MapPin className="w-4 h-4 text-[#244D3B]" />
                        <span className="font-medium">{activeBooking.pickup}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Navigation className="w-4 h-4 text-[#B97960]" />
                        <span className="font-medium">{activeBooking.destination}</span>
                      </div>
                    </div>

                    <div className="flex items-center justify-between text-sm">
                      <span className="text-[#858B86] tabular-nums">
                        {activeBooking.distanceKm} km • ~{activeBooking.durationMin} min
                      </span>
                      <span className="text-lg font-bold text-[#244D3B] tabular-nums">
                        GMD {activeBooking.fare}
                      </span>
                    </div>

                    <div className="grid grid-cols-2 gap-3">
                      <button
                        onClick={declineDriverRequest}
                        className="py-3.5 rounded-[12px] border border-[#E9E9E2] font-semibold text-sm hover:bg-[#FAF9F5]"
                      >
                        Decline
                      </button>
                      <button
                        onClick={acceptDriverRequest}
                        className="py-3.5 rounded-[12px] bg-[#244D3B] hover:bg-[#19392D] text-white font-semibold text-sm"
                      >
                        Accept Ride
                      </button>
                    </div>
                  </div>
                )}

                {driverOnline &&
                  driverTripPhase !== 'idle' &&
                  driverTripPhase !== 'request_received' &&
                  activeBooking && (
                    <div className="rounded-[18px] bg-white border border-[#E9E9E2] p-6 space-y-5">
                      <div className="flex items-center justify-between">
                        <span className="px-2.5 py-1 rounded-[8px] bg-[#E7EEE7] text-[#244D3B] text-xs font-semibold uppercase">
                          {driverTripPhase.replace(/_/g, ' ')}
                        </span>
                        <span className="text-xs font-semibold text-[#858B86]">
                          {activeBooking.id}
                        </span>
                      </div>

                      <div className="rounded-[12px] bg-[#19392D] text-[#FAF9F5] p-4 flex items-start gap-3">
                        <Navigation className="w-5 h-5 text-[#EDE5D8] shrink-0 mt-0.5" />
                        <div>
                          <p className="text-[11px] uppercase tracking-wider text-[#E7EEE7]/75">
                            Simulated Navigation
                          </p>
                          <p className="text-sm font-semibold mt-0.5">
                            {navInstruction[driverTripPhase]}
                          </p>
                        </div>
                      </div>

                      <div className="space-y-1 text-sm">
                        <p className="text-[#858B86]">
                          Passenger: <span className="font-semibold text-[#292E2B]">{activeBooking.passengerName}</span>
                        </p>
                        <p className="text-[#858B86]">
                          Route: <span className="font-semibold text-[#292E2B]">{activeBooking.pickup} → {activeBooking.destination}</span>
                        </p>
                        <p className="text-[#858B86]">
                          Fare: <span className="font-bold text-[#244D3B] tabular-nums">GMD {activeBooking.fare}</span> ({activeBooking.paymentMethod})
                        </p>
                      </div>

                      <button
                        onClick={advanceDriverTripPhase}
                        className="w-full py-4 rounded-[12px] bg-[#244D3B] hover:bg-[#19392D] text-white font-bold text-base transition-all active:scale-[0.99]"
                      >
                        {nextActionLabel[driverTripPhase] || 'Continue'}
                      </button>
                    </div>
                  )}
              </div>

              {/* Right: Driver Map */}
              <div className="lg:col-span-7">
                <InteractiveMap
                  pickupCoords={activeBooking?.pickupCoords}
                  destinationCoords={activeBooking?.destinationCoords}
                  pickupLabel={activeBooking?.pickup}
                  destinationLabel={activeBooking?.destination}
                  activeVehicleCoords={[driver.lat, driver.lng]}
                  heightClass="h-[420px] lg:h-[520px]"
                />
              </div>
            </div>
          </>
        )}

        {activeTab === 'earnings' && (
          <div className="space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div>
                <h1 className="font-heading text-2xl font-bold">Driver Earnings</h1>
                <p className="text-sm text-[#858B86]">Simulated weekly & monthly performance.</p>
              </div>
              <div className="flex gap-2">
                {(['daily', 'weekly', 'monthly'] as const).map((p) => (
                  <button
                    key={p}
                    onClick={() => setEarningsPeriod(p)}
                    className={`px-3.5 py-1.5 rounded-[10px] text-xs font-semibold capitalize border ${
                      earningsPeriod === p
                        ? 'bg-[#244D3B] text-white border-[#244D3B]'
                        : 'bg-white text-[#292E2B] border-[#E9E9E2]'
                    }`}
                  >
                    {p}
                  </button>
                ))}
              </div>
            </div>

            <div className="grid sm:grid-cols-3 gap-4">
              <div className="rounded-[16px] bg-white border border-[#E9E9E2] p-5">
                <p className="text-xs text-[#858B86]">
                  {earningsPeriod === 'daily'
                    ? "Today's Earnings"
                    : earningsPeriod === 'weekly'
                    ? 'Weekly Earnings'
                    : 'Monthly Earnings'}
                </p>
                <p className="text-2xl font-bold text-[#244D3B] tabular-nums mt-1">
                  {earningsPeriod === 'daily'
                    ? 'GMD 2,150'
                    : earningsPeriod === 'weekly'
                    ? 'GMD 15,350'
                    : `GMD ${driver.earnings.toLocaleString()}`}
                </p>
              </div>
              <div className="rounded-[16px] bg-white border border-[#E9E9E2] p-5">
                <p className="text-xs text-[#858B86]">Completed Trips</p>
                <p className="text-2xl font-bold text-[#292E2B] tabular-nums mt-1">
                  {driver.completedTrips}
                </p>
              </div>
              <div className="rounded-[16px] bg-white border border-[#E9E9E2] p-5">
                <p className="text-xs text-[#858B86]">Avg. per Trip</p>
                <p className="text-2xl font-bold text-[#292E2B] tabular-nums mt-1">
                  GMD {Math.round(driver.earnings / Math.max(1, driver.completedTrips))}
                </p>
              </div>
            </div>

            <div className="rounded-[16px] bg-white border border-[#E9E9E2] p-5">
              <h2 className="font-heading font-bold text-base mb-4">7-Day Earnings Overview (GMD)</h2>
              <div className="h-64">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={DRIVER_WEEKLY_EARNINGS}>
                    <XAxis dataKey="day" stroke="#858B86" fontSize={12} />
                    <YAxis stroke="#858B86" fontSize={12} />
                    <Tooltip />
                    <Bar dataKey="earnings" fill="#244D3B" radius={[6, 6, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'history' && (
          <div className="space-y-4">
            <h1 className="font-heading text-2xl font-bold">Completed Trips</h1>
            <div className="grid gap-3">
              {driverTrips.map((trip) => (
                <div
                  key={trip.id}
                  className="rounded-[16px] bg-white border border-[#E9E9E2] p-4 flex items-center justify-between"
                >
                  <div>
                    <p className="text-sm font-bold">
                      {trip.pickup} → {trip.destination}
                    </p>
                    <p className="text-xs text-[#858B86]">
                      {trip.id} • {trip.passengerName} • {trip.createdAt}
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="text-sm font-bold text-[#244D3B] tabular-nums">
                      +GMD {Math.round(trip.fare * 0.8)}
                    </p>
                    <p className="text-xs text-[#858B86] tabular-nums">{trip.distanceKm} km</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === 'profile' && (
          <div className="max-w-xl rounded-[18px] bg-white border border-[#E9E9E2] p-6 space-y-5">
            <div className="flex items-center gap-4">
              <div className="w-14 h-14 rounded-full bg-[#244D3B] text-white font-bold text-lg flex items-center justify-center">
                {driver.avatarInitials}
              </div>
              <div>
                <h1 className="font-heading text-xl font-bold">{driver.name}</h1>
                <p className="text-sm text-[#858B86]">
                  {driver.id} • Rating {driver.rating} ★
                </p>
              </div>
            </div>
            <div className="space-y-3 text-sm border-t border-[#E9E9E2] pt-4">
              <div className="flex justify-between">
                <span className="text-[#858B86]">Vehicle</span>
                <span className="font-medium">{driver.vehicleLabel}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-[#858B86]">Registration</span>
                <span className="font-medium">{driver.plateNumber}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-[#858B86]">Color</span>
                <span className="font-medium">{driver.vehicleColor}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-[#858B86]">Account Status</span>
                <span className="font-semibold text-[#244D3B]">{driver.status}</span>
              </div>
            </div>
          </div>
        )}
      </main>

      {/* Mobile Bottom Nav */}
      <nav className="sm:hidden fixed bottom-0 inset-x-0 z-30 bg-white border-t border-[#E9E9E2] flex items-center justify-around py-2">
        {(
          [
            { id: 'dashboard', label: 'Drive', icon: Car },
            { id: 'earnings', label: 'Earnings', icon: DollarSign },
            { id: 'history', label: 'History', icon: History },
            { id: 'profile', label: 'Profile', icon: User },
          ] as { id: DriverTab; label: string; icon: React.ElementType }[]
        ).map((item) => {
          const Icon = item.icon;
          return (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={`flex flex-col items-center gap-0.5 px-3 py-1 text-[11px] font-medium ${
                activeTab === item.id ? 'text-[#244D3B]' : 'text-[#858B86]'
              }`}
            >
              <Icon className="w-4 h-4" />
              {item.label}
            </button>
          );
        })}
      </nav>
    </div>
  );
};
