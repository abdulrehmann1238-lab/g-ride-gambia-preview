import React, { useEffect, useMemo, useState } from 'react';
import {
  ArrowLeftRight,
  Bell,
  Car,
  CheckCircle2,
  CreditCard,
  HelpCircle,
  History,
  Home,
  MapPin,
  MessageSquare,
  Navigation,
  Phone,
  Share2,
  Shield,
  Star,
  User,
  Users,
  X,
} from 'lucide-react';
import { BrandLogo } from '../components/BrandLogo';
import { InteractiveMap } from '../components/InteractiveMap';
import { useDemo } from '../context/DemoContext';
import { calculateRouteMetrics, GAMBIA_LOCATIONS, RIDE_CATEGORIES } from '../data/mockData';
import type { Booking, PaymentMethod } from '../types/gride';

type PassengerTab = 'book' | 'trips' | 'payments' | 'profile' | 'help';

export const PassengerApp: React.FC = () => {
  const {
    bookings,
    drivers,
    transactions,
    draftPickupId,
    draftDestinationId,
    draftCategory,
    selectedPaymentMethod,
    activeBookingId,
    activeRidePhase,
    setDraftRoute,
    setSelectedPaymentMethod,
    createBooking,
    advanceActiveRidePhase,
    cancelActiveBooking,
    addToast,
  } = useDemo();

  const [activeTab, setActiveTab] = useState<PassengerTab>('book');
  const [tripFilter, setTripFilter] = useState<'All' | 'Completed' | 'Cancelled'>('All');
  const [selectedReceipt, setSelectedReceipt] = useState<Booking | null>(null);
  const [vehicleProgress, setVehicleProgress] = useState(0.2);

  const pickupLoc =
    GAMBIA_LOCATIONS.find((l) => l.id === draftPickupId) || GAMBIA_LOCATIONS[6];
  const destLoc =
    GAMBIA_LOCATIONS.find((l) => l.id === draftDestinationId) || GAMBIA_LOCATIONS[4];
  const { distanceKm, durationMin, fare } = calculateRouteMetrics(
    pickupLoc,
    destLoc,
    draftCategory
  );

  const activeBooking = useMemo(
    () => bookings.find((b) => b.id === activeBookingId) || null,
    [bookings, activeBookingId]
  );

  // Smooth simulated vehicle movement along route
  useEffect(() => {
    if (
      activeRidePhase !== 'driver_arriving' &&
      activeRidePhase !== 'in_progress' &&
      activeRidePhase !== 'arriving_destination'
    ) {
      return;
    }
    const interval = setInterval(() => {
      setVehicleProgress((p) => (p >= 0.95 ? 0.15 : p + 0.08));
    }, 1000);
    return () => clearInterval(interval);
  }, [activeRidePhase]);

  const activeVehicleCoords: [number, number] | undefined = useMemo(() => {
    if (!activeBooking || activeRidePhase === 'idle' || activeRidePhase === 'matching') {
      return undefined;
    }
    const [pLat, pLng] = activeBooking.pickupCoords;
    const [dLat, dLng] = activeBooking.destinationCoords;
    return [
      pLat + (dLat - pLat) * vehicleProgress,
      pLng + (dLng - pLng) * vehicleProgress,
    ];
  }, [activeBooking, activeRidePhase, vehicleProgress]);

  const passengerTrips = useMemo(() => {
    const mine = bookings.filter((b) => b.passengerId === 'PAS-001');
    if (tripFilter === 'All') return mine;
    return mine.filter((b) => b.status === tripFilter);
  }, [bookings, tripFilter]);

  const handleSwap = () => {
    setDraftRoute(draftDestinationId, draftPickupId, draftCategory);
  };

  const handleConfirmRide = () => {
    if (draftPickupId === draftDestinationId) {
      addToast('Invalid route', 'Pickup and destination cannot be the same.', 'warning');
      return;
    }
    createBooking({
      pickup: pickupLoc,
      destination: destLoc,
      category: draftCategory,
      paymentMethod: selectedPaymentMethod,
    });
    addToast('Booking requested', 'Searching for nearby G-RIDE drivers...');
  };

  const phaseLabels: Record<string, string> = {
    driver_assigned: 'Driver assigned — preparing to depart',
    driver_arriving: 'Driver arriving in ~4 mins',
    driver_arrived: 'Driver has arrived at pickup',
    in_progress: 'Ride in progress to destination',
    arriving_destination: 'Arriving at destination',
    completed: 'Trip completed',
  };

  const navItems: { id: PassengerTab; label: string; icon: React.ElementType }[] = [
    { id: 'book', label: 'Book a Ride', icon: Home },
    { id: 'trips', label: 'My Trips', icon: History },
    { id: 'payments', label: 'Payments', icon: CreditCard },
    { id: 'profile', label: 'Profile', icon: User },
    { id: 'help', label: 'Help', icon: HelpCircle },
  ];

  return (
    <div className="min-h-screen bg-[#FAF9F5] text-[#292E2B] flex flex-col lg:flex-row pb-20 lg:pb-0">
      {/* Desktop Sidebar */}
      <aside className="hidden lg:flex lg:w-64 lg:flex-col lg:fixed lg:inset-y-0 bg-white border-r border-[#E9E9E2] p-5">
        <div className="mb-8">
          <BrandLogo variant="dark" size="md" />
          <span className="mt-2 inline-block text-[11px] font-semibold uppercase tracking-wider text-[#244D3B] bg-[#E7EEE7] px-2.5 py-0.5 rounded-[8px]">
            Passenger App
          </span>
        </div>

        <nav className="space-y-1.5 flex-1">
          {navItems.map((item) => {
            const Icon = item.icon;
            const active = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id)}
                className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-[10px] text-sm font-medium transition-colors ${
                  active
                    ? 'bg-[#244D3B] text-white'
                    : 'text-[#292E2B] hover:bg-[#E7EEE7]/60'
                }`}
              >
                <Icon className="w-4 h-4" />
                {item.label}
              </button>
            );
          })}
        </nav>

        <div className="pt-4 border-t border-[#E9E9E2] flex items-center gap-3">
          <div className="w-9 h-9 rounded-full bg-[#244D3B] text-white text-xs font-bold flex items-center justify-center">
            AM
          </div>
          <div className="min-w-0">
            <p className="text-sm font-semibold truncate">Alex Morgan</p>
            <p className="text-xs text-[#858B86]">Demo Passenger</p>
          </div>
        </div>
      </aside>

      {/* Mobile Header */}
      <header className="lg:hidden sticky top-0 z-30 bg-white/95 backdrop-blur-sm border-b border-[#E9E9E2] px-4 py-3 flex items-center justify-between">
        <BrandLogo variant="dark" size="sm" />
        <div className="flex items-center gap-2">
          <button
            onClick={() => addToast('Notifications', 'No new passenger alerts.')}
            className="p-2 rounded-[10px] bg-[#FAF9F5] border border-[#E9E9E2] relative"
            aria-label="Notifications"
          >
            <Bell className="w-4 h-4 text-[#292E2B]" />
            <span className="w-2 h-2 rounded-full bg-[#B97960] absolute top-1.5 right-1.5" />
          </button>
          <div className="w-8 h-8 rounded-full bg-[#244D3B] text-white text-xs font-bold flex items-center justify-center">
            AM
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 lg:pl-64">
        <div className="max-w-6xl mx-auto p-4 sm:p-6 lg:p-8 space-y-6">
          {activeTab === 'book' && (
            <>
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                <div>
                  <h1 className="font-heading text-2xl sm:text-3xl font-bold text-[#292E2B]">
                    Good morning, Alex.
                  </h1>
                  <p className="text-sm text-[#858B86]">
                    Where would you like to go today?
                  </p>
                </div>
                <span className="self-start sm:self-auto px-3 py-1 rounded-[10px] bg-[#E7EEE7] text-[#244D3B] text-xs font-semibold">
                  Greater Banjul • Demo Mode
                </span>
              </div>

              <div className="grid lg:grid-cols-12 gap-6 items-start">
                {/* Left Column: Booking or Active Ride */}
                <div className="lg:col-span-5 space-y-4">
                  {activeRidePhase === 'idle' && (
                    <div className="rounded-[18px] bg-white border border-[#E9E9E2] p-5 space-y-4">
                      <div className="space-y-3">
                        <div className="relative">
                          <label className="block text-xs font-medium text-[#858B86] mb-1">
                            Pickup location
                          </label>
                          <div className="relative">
                            <MapPin className="w-4 h-4 text-[#244D3B] absolute left-3 top-1/2 -translate-y-1/2" />
                            <select
                              value={draftPickupId}
                              onChange={(e) =>
                                setDraftRoute(e.target.value, draftDestinationId, draftCategory)
                              }
                              className="w-full pl-9 pr-3 py-2.5 rounded-[10px] border border-[#E9E9E2] bg-[#FAF9F5] text-sm focus:outline-none focus:border-[#244D3B]"
                            >
                              {GAMBIA_LOCATIONS.map((loc) => (
                                <option key={loc.id} value={loc.id}>
                                  {loc.name} — {loc.area}
                                </option>
                              ))}
                            </select>
                          </div>
                        </div>

                        <div className="flex justify-end -my-1">
                          <button
                            type="button"
                            onClick={handleSwap}
                            className="inline-flex items-center gap-1 text-xs font-medium text-[#244D3B] hover:underline"
                          >
                            <ArrowLeftRight className="w-3.5 h-3.5" />
                            Swap
                          </button>
                        </div>

                        <div>
                          <label className="block text-xs font-medium text-[#858B86] mb-1">
                            Destination
                          </label>
                          <div className="relative">
                            <Navigation className="w-4 h-4 text-[#B97960] absolute left-3 top-1/2 -translate-y-1/2" />
                            <select
                              value={draftDestinationId}
                              onChange={(e) =>
                                setDraftRoute(draftPickupId, e.target.value, draftCategory)
                              }
                              className="w-full pl-9 pr-3 py-2.5 rounded-[10px] border border-[#E9E9E2] bg-[#FAF9F5] text-sm focus:outline-none focus:border-[#244D3B]"
                            >
                              {GAMBIA_LOCATIONS.map((loc) => (
                                <option key={loc.id} value={loc.id}>
                                  {loc.name} — {loc.area}
                                </option>
                              ))}
                            </select>
                          </div>
                        </div>
                      </div>

                      {/* Ride Categories */}
                      <div className="space-y-2 pt-1">
                        <p className="text-xs font-semibold text-[#858B86] uppercase tracking-wider">
                          Select ride category
                        </p>
                        {RIDE_CATEGORIES.map((cat) => {
                          const catMetrics = calculateRouteMetrics(pickupLoc, destLoc, cat.id);
                          const selected = draftCategory === cat.id;
                          return (
                            <button
                              key={cat.id}
                              type="button"
                              onClick={() =>
                                setDraftRoute(draftPickupId, draftDestinationId, cat.id)
                              }
                              className={`w-full text-left p-3.5 rounded-[14px] border transition-all flex items-center justify-between gap-3 ${
                                selected
                                  ? 'border-[#244D3B] bg-[#E7EEE7]/55'
                                  : 'border-[#E9E9E2] bg-white hover:border-[#244D3B]/40'
                              }`}
                            >
                              <div className="flex items-center gap-3">
                                <div className="w-10 h-10 rounded-[10px] bg-[#FAF9F5] border border-[#E9E9E2] flex items-center justify-center text-[#244D3B]">
                                  <Car className="w-5 h-5" />
                                </div>
                                <div>
                                  <div className="flex items-center gap-2">
                                    <span className="text-sm font-bold text-[#292E2B]">
                                      {cat.name}
                                    </span>
                                    <span className="inline-flex items-center gap-0.5 text-[11px] text-[#858B86]">
                                      <Users className="w-3 h-3" /> {cat.capacity}
                                    </span>
                                  </div>
                                  <p className="text-xs text-[#858B86]">
                                    {cat.etaMinutes} min away • {catMetrics.distanceKm} km
                                  </p>
                                </div>
                              </div>
                              <span className="text-sm font-bold text-[#244D3B] tabular-nums">
                                GMD {catMetrics.fare}
                              </span>
                            </button>
                          );
                        })}
                      </div>

                      {/* Payment Method */}
                      <div className="pt-1">
                        <p className="text-xs font-semibold text-[#858B86] uppercase tracking-wider mb-2">
                          Payment method
                        </p>
                        <div className="grid grid-cols-3 gap-2">
                          {(['Mobile Money', 'Cash', 'Card'] as PaymentMethod[]).map((m) => (
                            <button
                              key={m}
                              type="button"
                              onClick={() => setSelectedPaymentMethod(m)}
                              className={`py-2 px-2 rounded-[10px] border text-xs font-semibold transition-colors ${
                                selectedPaymentMethod === m
                                  ? 'border-[#244D3B] bg-[#244D3B] text-white'
                                  : 'border-[#E9E9E2] bg-[#FAF9F5] text-[#292E2B]'
                              }`}
                            >
                              {m}
                            </button>
                          ))}
                        </div>
                      </div>

                      {/* Summary & Confirm */}
                      <div className="rounded-[12px] bg-[#FAF9F5] border border-[#E9E9E2] p-3.5 flex items-center justify-between text-xs">
                        <span className="text-[#858B86]">
                          Est. {distanceKm} km • ~{durationMin} min
                        </span>
                        <span className="font-bold text-sm text-[#244D3B] tabular-nums">
                          Total: GMD {fare}
                        </span>
                      </div>

                      <button
                        onClick={handleConfirmRide}
                        className="w-full py-3.5 rounded-[12px] bg-[#244D3B] hover:bg-[#19392D] text-white font-semibold text-sm transition-all active:scale-[0.99]"
                      >
                        Confirm Ride
                      </button>
                    </div>
                  )}

                  {/* Matching State */}
                  {activeRidePhase === 'matching' && (
                    <div className="rounded-[18px] bg-white border border-[#E9E9E2] p-6 text-center space-y-5">
                      <div className="w-16 h-16 mx-auto rounded-full bg-[#E7EEE7] flex items-center justify-center relative">
                        <span className="absolute inset-0 rounded-full border-2 border-[#244D3B] animate-ping opacity-30" />
                        <Car className="w-7 h-7 text-[#244D3B]" />
                      </div>
                      <div className="space-y-1">
                        <h2 className="font-heading text-xl font-bold text-[#292E2B]">
                          Finding your ride...
                        </h2>
                        <p className="text-sm text-[#858B86]">
                          Connecting you with a nearby G-RIDE driver in {pickupLoc.name}.
                        </p>
                      </div>
                      <button
                        onClick={cancelActiveBooking}
                        className="px-5 py-2.5 rounded-[10px] border border-[#E9E9E2] text-sm font-medium text-[#292E2B] hover:bg-[#FAF9F5]"
                      >
                        Cancel Request
                      </button>
                    </div>
                  )}

                  {/* Active Ride Tracking Card */}
                  {activeRidePhase !== 'idle' &&
                    activeRidePhase !== 'matching' &&
                    activeBooking && (
                      <div className="rounded-[18px] bg-white border border-[#E9E9E2] p-5 space-y-4">
                        <div className="flex items-center justify-between">
                          <span className="px-2.5 py-1 rounded-[8px] bg-[#E7EEE7] text-[#244D3B] text-xs font-semibold">
                            {phaseLabels[activeRidePhase] || 'Active Ride'}
                          </span>
                          <span className="text-xs font-semibold text-[#858B86] tabular-nums">
                            {activeBooking.id}
                          </span>
                        </div>

                        {/* Driver Info */}
                        <div className="flex items-center justify-between p-3.5 rounded-[14px] bg-[#FAF9F5] border border-[#E9E9E2]">
                          <div className="flex items-center gap-3">
                            <div className="w-11 h-11 rounded-full bg-[#244D3B] text-white font-bold text-sm flex items-center justify-center">
                              MJ
                            </div>
                            <div>
                              <p className="text-sm font-bold text-[#292E2B]">
                                {activeBooking.driverName}
                              </p>
                              <p className="text-xs text-[#858B86]">
                                {activeBooking.vehicleLabel} • {activeBooking.plateNumber}
                              </p>
                            </div>
                          </div>
                          <div className="flex items-center gap-1 text-xs font-semibold text-[#292E2B]">
                            <Star className="w-3.5 h-3.5 fill-[#B97960] text-[#B97960]" />
                            4.9
                          </div>
                        </div>

                        {/* Route */}
                        <div className="space-y-2 text-sm">
                          <div className="flex items-center gap-2.5">
                            <span className="w-2.5 h-2.5 rounded-full bg-[#244D3B]" />
                            <span className="text-[#858B86]">Pickup:</span>
                            <span className="font-medium">{activeBooking.pickup}</span>
                          </div>
                          <div className="flex items-center gap-2.5">
                            <span className="w-2.5 h-2.5 rounded-full bg-[#B97960]" />
                            <span className="text-[#858B86]">Destination:</span>
                            <span className="font-medium">{activeBooking.destination}</span>
                          </div>
                        </div>

                        {/* Actions */}
                        <div className="grid grid-cols-3 gap-2">
                          <button
                            onClick={() =>
                              addToast('Calling driver', 'Simulated call to Michael Johnson.')
                            }
                            className="py-2 rounded-[10px] border border-[#E9E9E2] text-xs font-semibold flex items-center justify-center gap-1.5 hover:bg-[#FAF9F5]"
                          >
                            <Phone className="w-3.5 h-3.5 text-[#244D3B]" /> Call
                          </button>
                          <button
                            onClick={() =>
                              addToast('Message sent', 'Sent "I am at the pickup point" to driver.')
                            }
                            className="py-2 rounded-[10px] border border-[#E9E9E2] text-xs font-semibold flex items-center justify-center gap-1.5 hover:bg-[#FAF9F5]"
                          >
                            <MessageSquare className="w-3.5 h-3.5 text-[#244D3B]" /> Message
                          </button>
                          <button
                            onClick={() =>
                              addToast('Trip link copied', 'Demo trip tracking link copied.')
                            }
                            className="py-2 rounded-[10px] border border-[#E9E9E2] text-xs font-semibold flex items-center justify-center gap-1.5 hover:bg-[#FAF9F5]"
                          >
                            <Share2 className="w-3.5 h-3.5 text-[#244D3B]" /> Share
                          </button>
                        </div>

                        {/* Demo Controls */}
                        <div className="pt-2 border-t border-[#E9E9E2] flex flex-col gap-2">
                          {activeRidePhase !== 'completed' ? (
                            <button
                              onClick={() => advanceActiveRidePhase()}
                              className="w-full py-3 rounded-[10px] bg-[#244D3B] hover:bg-[#19392D] text-white text-sm font-semibold transition-colors"
                            >
                              Simulate Next Ride Step
                            </button>
                          ) : (
                            <div className="space-y-2">
                              <div className="p-3 rounded-[10px] bg-[#E7EEE7] text-[#19392D] text-xs font-medium flex items-center gap-2">
                                <CheckCircle2 className="w-4 h-4 shrink-0" />
                                Trip completed! Receipt saved to My Trips.
                              </div>
                              <button
                                onClick={() => cancelActiveBooking()}
                                className="w-full py-2.5 rounded-[10px] bg-[#244D3B] text-white text-sm font-semibold"
                              >
                                Book Another Ride
                              </button>
                            </div>
                          )}
                          {(activeRidePhase === 'driver_assigned' ||
                            activeRidePhase === 'driver_arriving') && (
                            <button
                              onClick={cancelActiveBooking}
                              className="w-full py-2 rounded-[10px] text-xs font-medium text-[#858B86] hover:text-[#292E2B]"
                            >
                              Cancel Ride
                            </button>
                          )}
                        </div>
                      </div>
                    )}
                </div>

                {/* Right Column: Interactive Map */}
                <div className="lg:col-span-7">
                  <InteractiveMap
                    pickupCoords={[pickupLoc.lat, pickupLoc.lng]}
                    destinationCoords={[destLoc.lat, destLoc.lng]}
                    pickupLabel={pickupLoc.name}
                    destinationLabel={destLoc.name}
                    activeVehicleCoords={activeVehicleCoords}
                    vehicles={drivers
                      .filter((d) => d.availability !== 'Offline')
                      .slice(0, 6)
                      .map((d) => ({
                        id: d.id,
                        label: `${d.name} • ${d.vehicleLabel}`,
                        lat: d.lat,
                        lng: d.lng,
                        status: d.availability,
                      }))}
                    heightClass="h-[440px] lg:h-[560px]"
                  />
                </div>
              </div>
            </>
          )}

          {/* My Trips */}
          {activeTab === 'trips' && (
            <div className="space-y-5">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div>
                  <h1 className="font-heading text-2xl font-bold">My Trips</h1>
                  <p className="text-sm text-[#858B86]">
                    Click any trip to view your simulated receipt.
                  </p>
                </div>
                <div className="flex items-center gap-2">
                  {(['All', 'Completed', 'Cancelled'] as const).map((f) => (
                    <button
                      key={f}
                      onClick={() => setTripFilter(f)}
                      className={`px-3.5 py-1.5 rounded-[10px] text-xs font-semibold border ${
                        tripFilter === f
                          ? 'bg-[#244D3B] text-white border-[#244D3B]'
                          : 'bg-white text-[#292E2B] border-[#E9E9E2]'
                      }`}
                    >
                      {f}
                    </button>
                  ))}
                </div>
              </div>

              <div className="grid gap-3">
                {passengerTrips.map((trip) => (
                  <button
                    key={trip.id}
                    onClick={() => setSelectedReceipt(trip)}
                    className="w-full text-left rounded-[16px] bg-white border border-[#E9E9E2] p-4 hover:border-[#244D3B]/40 transition-all flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                  >
                    <div className="space-y-1">
                      <div className="flex items-center gap-2">
                        <span className="text-xs font-bold text-[#244D3B]">{trip.id}</span>
                        <span className="text-xs text-[#858B86]">{trip.createdAt}</span>
                      </div>
                      <p className="text-sm font-semibold text-[#292E2B]">
                        {trip.pickup} → {trip.destination}
                      </p>
                      <p className="text-xs text-[#858B86]">
                        Driver: {trip.driverName} • {trip.paymentMethod}
                      </p>
                    </div>
                    <div className="flex sm:flex-col items-center sm:items-end justify-between gap-1">
                      <span className="text-base font-bold text-[#292E2B] tabular-nums">
                        GMD {trip.fare}
                      </span>
                      <span
                        className={`px-2.5 py-0.5 rounded-[8px] text-[11px] font-semibold ${
                          trip.status === 'Completed'
                            ? 'bg-[#E7EEE7] text-[#244D3B]'
                            : trip.status === 'Cancelled'
                            ? 'bg-[#B97960]/15 text-[#B97960]'
                            : 'bg-[#EDE5D8] text-[#292E2B]'
                        }`}
                      >
                        {trip.status}
                      </span>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Payments */}
          {activeTab === 'payments' && (
            <div className="space-y-6">
              <div>
                <h1 className="font-heading text-2xl font-bold">Payments</h1>
                <p className="text-sm text-[#858B86]">
                  All payment methods and transactions are simulated for demonstration.
                </p>
              </div>

              <div className="grid sm:grid-cols-3 gap-4">
                {(['Mobile Money', 'Cash', 'Card'] as PaymentMethod[]).map((method) => (
                  <button
                    key={method}
                    onClick={() => setSelectedPaymentMethod(method)}
                    className={`p-5 rounded-[16px] border text-left transition-all ${
                      selectedPaymentMethod === method
                        ? 'border-[#244D3B] bg-[#E7EEE7]/50'
                        : 'border-[#E9E9E2] bg-white'
                    }`}
                  >
                    <CreditCard className="w-5 h-5 text-[#244D3B] mb-3" />
                    <p className="font-heading font-bold text-sm">{method}</p>
                    <p className="text-xs text-[#858B86] mt-1">
                      {selectedPaymentMethod === method ? 'Default method' : 'Click to select'}
                    </p>
                  </button>
                ))}
              </div>

              <div className="rounded-[16px] bg-white border border-[#E9E9E2] overflow-hidden">
                <div className="px-5 py-4 border-b border-[#E9E9E2]">
                  <h2 className="font-heading font-bold text-base">Recent Simulated Activity</h2>
                </div>
                <div className="divide-y divide-[#E9E9E2]">
                  {transactions.slice(0, 6).map((t) => (
                    <div key={t.id} className="px-5 py-3.5 flex items-center justify-between text-sm">
                      <div>
                        <p className="font-semibold text-[#292E2B]">
                          {t.bookingId} • {t.method}
                        </p>
                        <p className="text-xs text-[#858B86]">{t.date}</p>
                      </div>
                      <div className="text-right">
                        <p className="font-bold tabular-nums">GMD {t.amount}</p>
                        <p className="text-xs text-[#244D3B]">{t.status}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* Profile */}
          {activeTab === 'profile' && (
            <div className="max-w-xl rounded-[18px] bg-white border border-[#E9E9E2] p-6 space-y-5">
              <div className="flex items-center gap-4">
                <div className="w-14 h-14 rounded-full bg-[#244D3B] text-white font-bold text-lg flex items-center justify-center">
                  AM
                </div>
                <div>
                  <h1 className="font-heading text-xl font-bold">Alex Morgan</h1>
                  <p className="text-sm text-[#858B86]">Demo Passenger Account</p>
                </div>
              </div>
              <div className="space-y-3 text-sm border-t border-[#E9E9E2] pt-4">
                <div className="flex justify-between">
                  <span className="text-[#858B86]">Email</span>
                  <span className="font-medium">alex.morgan@demo.gride</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#858B86]">Phone</span>
                  <span className="font-medium">+220 700 0101 (Demo)</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#858B86]">Saved Location</span>
                  <span className="font-medium">Kanifing, Kairaba Avenue</span>
                </div>
              </div>
            </div>
          )}

          {/* Help */}
          {activeTab === 'help' && (
            <div className="max-w-2xl rounded-[18px] bg-white border border-[#E9E9E2] p-6 space-y-4">
              <div className="flex items-center gap-3">
                <Shield className="w-6 h-6 text-[#244D3B]" />
                <h1 className="font-heading text-xl font-bold">Passenger Support (Demo)</h1>
              </div>
              <p className="text-sm text-[#858B86] leading-relaxed">
                This is an interactive frontend demonstration of the G-RIDE GAMBIA passenger
                application. You can book a ride, watch simulated driver matching, track the
                vehicle, and view receipts in My Trips.
              </p>
            </div>
          )}
        </div>
      </main>

      {/* Mobile Bottom Navigation */}
      <nav className="lg:hidden fixed bottom-0 inset-x-0 z-30 bg-white border-t border-[#E9E9E2] flex items-center justify-around py-2">
        {navItems.slice(0, 4).map((item) => {
          const Icon = item.icon;
          const active = activeTab === item.id;
          return (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={`flex flex-col items-center gap-0.5 px-3 py-1 text-[11px] font-medium ${
                active ? 'text-[#244D3B]' : 'text-[#858B86]'
              }`}
            >
              <Icon className="w-4 h-4" />
              {item.label.split(' ')[0]}
            </button>
          );
        })}
      </nav>

      {/* Receipt Modal */}
      {selectedReceipt && (
        <div className="fixed inset-0 z-50 bg-black/40 flex items-center justify-center p-4">
          <div className="bg-white rounded-[18px] border border-[#E9E9E2] max-w-md w-full p-6 space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="font-heading text-lg font-bold">Trip Receipt</h3>
              <button
                onClick={() => setSelectedReceipt(null)}
                className="p-1 rounded hover:bg-[#FAF9F5]"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="space-y-2 text-sm border-y border-[#E9E9E2] py-4">
              <div className="flex justify-between">
                <span className="text-[#858B86]">Booking ID</span>
                <span className="font-semibold">{selectedReceipt.id}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-[#858B86]">Route</span>
                <span className="font-semibold">
                  {selectedReceipt.pickup} → {selectedReceipt.destination}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-[#858B86]">Driver</span>
                <span className="font-semibold">{selectedReceipt.driverName}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-[#858B86]">Payment</span>
                <span className="font-semibold">{selectedReceipt.paymentMethod}</span>
              </div>
              <div className="flex justify-between pt-2 border-t border-[#E9E9E2]">
                <span className="font-bold">Total Fare</span>
                <span className="font-bold text-[#244D3B] tabular-nums">
                  GMD {selectedReceipt.fare}
                </span>
              </div>
            </div>
            <p className="text-xs text-[#858B86] text-center">
              Simulated receipt for G-RIDE GAMBIA demonstration.
            </p>
          </div>
        </div>
      )}
    </div>
  );
};
