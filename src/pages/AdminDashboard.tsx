import React, { useMemo, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import {
  Bell,
  Calendar,
  Car,
  CreditCard,
  Download,
  FileText,
  LayoutDashboard,
  MapPin,
  Menu,
  Plus,
  Search,
  Settings,
  Truck,
  Users,
  X,
} from 'lucide-react';
import { BrandLogo } from '../components/BrandLogo';
import { InteractiveMap } from '../components/InteractiveMap';
import { useDemo } from '../context/DemoContext';
import { MONTHLY_REVENUE_DATA } from '../data/mockData';
import type { Booking, Driver, Transaction } from '../types/gride';

export const AdminDashboard: React.FC = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const {
    bookings,
    drivers,
    passengers,
    vehicles,
    transactions,
    notifications,
    settings,
    addDriver,
    toggleDriverAvailability,
    addPassenger,
    addVehicle,
    markNotificationRead,
    markAllNotificationsRead,
    updateSettings,
    addToast,
  } = useDemo();

  const [mobileOpen, setMobileOpen] = useState(false);
  const [globalSearch, setGlobalSearch] = useState('');
  const [bookingFilter, setBookingFilter] = useState<string>('All');
  const [selectedBooking, setSelectedBooking] = useState<Booking | null>(null);
  const [trackingFilter, setTrackingFilter] = useState<'all' | 'On Trip' | 'Online' | 'Offline'>('all');
  const [selectedDriver, setSelectedDriver] = useState<Driver | null>(null);
  const [txnFilter, setTxnFilter] = useState<'All' | 'Successful' | 'Pending' | 'Failed'>('All');
  const [selectedTxn, setSelectedTxn] = useState<Transaction | null>(null);

  // Modals
  const [showAddDriver, setShowAddDriver] = useState(false);
  const [newDriverName, setNewDriverName] = useState('');
  const [newDriverPhone, setNewDriverPhone] = useState('');
  const [newDriverVehicle, setNewDriverVehicle] = useState('');
  const [newDriverPlate, setNewDriverPlate] = useState('');

  const [showAddPassenger, setShowAddPassenger] = useState(false);
  const [newPasName, setNewPasName] = useState('');
  const [newPasEmail, setNewPasEmail] = useState('');
  const [newPasPhone, setNewPasPhone] = useState('');

  const [showAddVehicle, setShowAddVehicle] = useState(false);
  const [newVehMake, setNewVehMake] = useState('');
  const [newVehModel, setNewVehModel] = useState('');
  const [newVehReg, setNewVehReg] = useState('');

  const currentSection = useMemo(() => {
    const parts = location.pathname.split('/').filter(Boolean);
    return parts[1] || 'overview';
  }, [location.pathname]);

  const unreadCount = notifications.filter((n) => !n.read).length;

  const totalRevenue = useMemo(
    () =>
      transactions
        .filter((t) => t.status === 'Successful')
        .reduce((sum, t) => sum + t.amount, 0),
    [transactions]
  );

  const filteredBookings = useMemo(() => {
    return bookings.filter((b) => {
      const matchesStatus = bookingFilter === 'All' || b.status === bookingFilter;
      const q = globalSearch.toLowerCase();
      const matchesQuery =
        !q ||
        b.id.toLowerCase().includes(q) ||
        b.passengerName.toLowerCase().includes(q) ||
        b.driverName.toLowerCase().includes(q) ||
        b.pickup.toLowerCase().includes(q) ||
        b.destination.toLowerCase().includes(q);
      return matchesStatus && matchesQuery;
    });
  }, [bookings, bookingFilter, globalSearch]);

  const filteredDrivers = useMemo(() => {
    const q = globalSearch.toLowerCase();
    return drivers.filter(
      (d) =>
        !q ||
        d.name.toLowerCase().includes(q) ||
        d.id.toLowerCase().includes(q) ||
        d.plateNumber.toLowerCase().includes(q)
    );
  }, [drivers, globalSearch]);

  const filteredPassengers = useMemo(() => {
    const q = globalSearch.toLowerCase();
    return passengers.filter(
      (p) =>
        !q ||
        p.name.toLowerCase().includes(q) ||
        p.id.toLowerCase().includes(q) ||
        p.email.toLowerCase().includes(q)
    );
  }, [passengers, globalSearch]);

  const filteredTransactions = useMemo(() => {
    return transactions.filter((t) => txnFilter === 'All' || t.status === txnFilter);
  }, [transactions, txnFilter]);

  const handleExportCSV = () => {
    const headers = ['Month,Revenue (GMD),Bookings'];
    const rows = MONTHLY_REVENUE_DATA.map((r) => `${r.month},${r.revenue},${r.bookings}`);
    const blob = new Blob([headers.concat(rows).join('\n')], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'gride-gambia-demo-financial-report.csv';
    a.click();
    URL.revokeObjectURL(url);
    addToast('CSV exported', 'Demo financial report downloaded.', 'success');
  };

  const navGroups = [
    {
      title: 'OVERVIEW',
      items: [{ id: 'overview', label: 'Dashboard', path: '/admin', icon: LayoutDashboard }],
    },
    {
      title: 'OPERATIONS',
      items: [
        { id: 'bookings', label: 'Bookings', path: '/admin/bookings', icon: Calendar },
        { id: 'tracking', label: 'Live Tracking', path: '/admin/tracking', icon: MapPin },
        { id: 'drivers', label: 'Drivers', path: '/admin/drivers', icon: Car },
        { id: 'passengers', label: 'Passengers', path: '/admin/passengers', icon: Users },
        { id: 'fleet', label: 'Fleet Management', path: '/admin/fleet', icon: Truck },
      ],
    },
    {
      title: 'FINANCE',
      items: [
        { id: 'payments', label: 'Payments', path: '/admin/payments', icon: CreditCard },
        { id: 'reports', label: 'Financial Reports', path: '/admin/reports', icon: FileText },
      ],
    },
    {
      title: 'SYSTEM',
      items: [
        { id: 'notifications', label: 'Notifications', path: '/admin/notifications', icon: Bell },
        { id: 'settings', label: 'Settings', path: '/admin/settings', icon: Settings },
      ],
    },
  ];

  const SidebarContent = () => (
    <div className="flex flex-col h-full p-5 bg-white border-r border-[#E9E9E2]">
      <div className="mb-6">
        <BrandLogo variant="dark" size="md" />
        <span className="mt-2 inline-block text-[11px] font-semibold uppercase tracking-wider text-[#244D3B] bg-[#E7EEE7] px-2.5 py-0.5 rounded-[8px]">
          Operations Admin
        </span>
      </div>

      <nav className="flex-1 space-y-6 overflow-y-auto pr-1">
        {navGroups.map((group) => (
          <div key={group.title}>
            <p className="text-[10px] font-bold tracking-[0.16em] text-[#858B86] mb-2 px-3">
              {group.title}
            </p>
            <div className="space-y-1">
              {group.items.map((item) => {
                const Icon = item.icon;
                const active = currentSection === item.id;
                return (
                  <button
                    key={item.id}
                    onClick={() => {
                      navigate(item.path);
                      setMobileOpen(false);
                    }}
                    className={`w-full flex items-center justify-between px-3 py-2 rounded-[10px] text-sm font-medium transition-colors ${
                      active
                        ? 'bg-[#244D3B] text-white'
                        : 'text-[#292E2B] hover:bg-[#E7EEE7]/60'
                    }`}
                  >
                    <span className="flex items-center gap-2.5">
                      <Icon className="w-4 h-4" />
                      {item.label}
                    </span>
                    {item.id === 'notifications' && unreadCount > 0 && (
                      <span className="px-1.5 py-0.5 rounded-full text-[10px] font-bold bg-[#B97960] text-white">
                        {unreadCount}
                      </span>
                    )}
                  </button>
                );
              })}
            </div>
          </div>
        ))}
      </nav>
    </div>
  );

  return (
    <div className="min-h-screen bg-[#FAF9F5] text-[#292E2B] flex">
      {/* Desktop Sidebar */}
      <aside className="hidden lg:block lg:w-64 lg:fixed lg:inset-y-0 z-30">
        <SidebarContent />
      </aside>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex">
          <div className="w-64 h-full">
            <SidebarContent />
          </div>
          <div
            className="flex-1 bg-black/40"
            onClick={() => setMobileOpen(false)}
          />
        </div>
      )}

      {/* Main */}
      <div className="flex-1 lg:pl-64 flex flex-col min-w-0">
        {/* Top Bar */}
        <header className="sticky top-0 z-20 bg-white/95 backdrop-blur-sm border-b border-[#E9E9E2] px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3 flex-1 max-w-md">
            <button
              onClick={() => setMobileOpen(true)}
              className="lg:hidden p-2 rounded-[10px] border border-[#E9E9E2]"
              aria-label="Open sidebar"
            >
              <Menu className="w-5 h-5" />
            </button>
            <div className="relative flex-1">
              <Search className="w-4 h-4 text-[#858B86] absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={globalSearch}
                onChange={(e) => setGlobalSearch(e.target.value)}
                placeholder="Search bookings, drivers, passengers..."
                className="w-full pl-9 pr-3 py-2 rounded-[10px] border border-[#E9E9E2] bg-[#FAF9F5] text-sm focus:outline-none focus:border-[#244D3B]"
              />
            </div>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={() => navigate('/admin/notifications')}
              className="p-2 rounded-[10px] border border-[#E9E9E2] bg-[#FAF9F5] relative"
              aria-label="Notifications"
            >
              <Bell className="w-4 h-4" />
              {unreadCount > 0 && (
                <span className="w-2 h-2 rounded-full bg-[#B97960] absolute top-1.5 right-1.5" />
              )}
            </button>
            <div className="hidden sm:flex items-center gap-2.5 pl-2 border-l border-[#E9E9E2]">
              <div className="w-8 h-8 rounded-full bg-[#19392D] text-white text-xs font-bold flex items-center justify-center">
                OM
              </div>
              <div className="text-xs">
                <p className="font-semibold">Operations Manager</p>
                <p className="text-[#858B86]">Demo Admin</p>
              </div>
            </div>
          </div>
        </header>

        <main className="p-4 sm:p-6 lg:p-8 space-y-6 max-w-7xl w-full mx-auto">
          {/* OVERVIEW */}
          {currentSection === 'overview' && (
            <>
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                <div>
                  <h1 className="font-heading text-2xl sm:text-3xl font-bold">
                    Operations Overview
                  </h1>
                  <p className="text-sm text-[#858B86]">
                    Here&apos;s what&apos;s happening across your G-RIDE network.
                  </p>
                </div>
                <span className="self-start px-3 py-1 rounded-[8px] bg-[#E7EEE7] text-[#244D3B] text-xs font-semibold">
                  Illustrative Demo Data
                </span>
              </div>

              <div className="grid grid-cols-2 lg:grid-cols-3 gap-4">
                {[
                  { label: 'Total Bookings', value: bookings.length, delta: '+12.4%' },
                  {
                    label: 'Active Rides',
                    value: bookings.filter((b) => b.status === 'In Progress' || b.status === 'Accepted').length,
                    delta: 'Live',
                  },
                  {
                    label: 'Available Drivers',
                    value: drivers.filter((d) => d.availability === 'Online').length,
                    delta: `${drivers.length} total`,
                  },
                  { label: 'Registered Passengers', value: passengers.length, delta: '+8.1%' },
                  { label: 'Total Revenue', value: `GMD ${totalRevenue.toLocaleString()}`, delta: '+15.2%' },
                  {
                    label: 'Completed Trips',
                    value: bookings.filter((b) => b.status === 'Completed').length,
                    delta: '94% rate',
                  },
                ].map((kpi) => (
                  <div
                    key={kpi.label}
                    className="rounded-[16px] bg-white border border-[#E9E9E2] p-5"
                  >
                    <p className="text-xs text-[#858B86]">{kpi.label}</p>
                    <div className="flex items-baseline justify-between mt-2">
                      <p className="text-2xl font-bold text-[#292E2B] tabular-nums">
                        {kpi.value}
                      </p>
                      <span className="text-[11px] font-semibold text-[#244D3B] bg-[#E7EEE7] px-2 py-0.5 rounded-[6px]">
                        {kpi.delta}
                      </span>
                    </div>
                  </div>
                ))}
              </div>

              <div className="grid lg:grid-cols-12 gap-6">
                <div className="lg:col-span-8 rounded-[16px] bg-white border border-[#E9E9E2] p-5">
                  <h2 className="font-heading font-bold text-base mb-4">
                    Revenue & Booking Trends (12-Month Sample)
                  </h2>
                  <div className="h-72">
                    <ResponsiveContainer width="100%" height="100%">
                      <AreaChart data={MONTHLY_REVENUE_DATA}>
                        <XAxis dataKey="month" stroke="#858B86" fontSize={12} />
                        <YAxis stroke="#858B86" fontSize={12} />
                        <Tooltip />
                        <Area
                          type="monotone"
                          dataKey="revenue"
                          stroke="#244D3B"
                          fill="#E7EEE7"
                          strokeWidth={2}
                        />
                      </AreaChart>
                    </ResponsiveContainer>
                  </div>
                </div>

                <div className="lg:col-span-4 rounded-[16px] bg-white border border-[#E9E9E2] p-5 space-y-4">
                  <h2 className="font-heading font-bold text-base">
                    Top Service Areas
                  </h2>
                  <div className="space-y-3">
                    {[
                      { area: 'Kanifing / Kairaba Ave', pct: 32 },
                      { area: 'Kololi / Senegambia', pct: 26 },
                      { area: 'Serrekunda', pct: 19 },
                      { area: 'Banjul Centre', pct: 14 },
                      { area: 'Bakau & Fajara', pct: 9 },
                    ].map((item) => (
                      <div key={item.area} className="space-y-1">
                        <div className="flex justify-between text-xs font-medium">
                          <span>{item.area}</span>
                          <span className="tabular-nums text-[#858B86]">{item.pct}%</span>
                        </div>
                        <div className="h-2 rounded-full bg-[#FAF9F5] overflow-hidden">
                          <div
                            className="h-full bg-[#244D3B] rounded-full"
                            style={{ width: `${item.pct}%` }}
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </>
          )}

          {/* LIVE TRACKING */}
          {currentSection === 'tracking' && (
            <div className="space-y-5">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div>
                  <h1 className="font-heading text-2xl font-bold">Live Ride Tracking</h1>
                  <p className="text-sm text-[#858B86]">
                    Simulated Greater Banjul fleet positions. Click any vehicle marker.
                  </p>
                </div>
                <div className="flex flex-wrap gap-2">
                  {(['all', 'On Trip', 'Online', 'Offline'] as const).map((f) => (
                    <button
                      key={f}
                      onClick={() => setTrackingFilter(f)}
                      className={`px-3 py-1.5 rounded-[10px] text-xs font-semibold border ${
                        trackingFilter === f
                          ? 'bg-[#244D3B] text-white border-[#244D3B]'
                          : 'bg-white text-[#292E2B] border-[#E9E9E2]'
                      }`}
                    >
                      {f === 'all' ? 'All Vehicles' : f}
                    </button>
                  ))}
                </div>
              </div>

              <div className="grid lg:grid-cols-12 gap-6">
                <div className="lg:col-span-8">
                  <InteractiveMap
                    vehicles={drivers
                      .filter((d) => trackingFilter === 'all' || d.availability === trackingFilter)
                      .map((d) => ({
                        id: d.id,
                        label: `${d.name} • ${d.plateNumber}`,
                        lat: d.lat,
                        lng: d.lng,
                        status: d.availability,
                        onClick: () => setSelectedDriver(d),
                      }))}
                    heightClass="h-[480px]"
                  />
                </div>
                <div className="lg:col-span-4 rounded-[16px] bg-white border border-[#E9E9E2] p-5 space-y-4">
                  <h2 className="font-heading font-bold text-base">Vehicle Details</h2>
                  {selectedDriver ? (
                    <div className="space-y-3 text-sm">
                      <div className="flex items-center justify-between">
                        <span className="font-bold text-base">{selectedDriver.name}</span>
                        <span className="px-2 py-0.5 rounded-[6px] bg-[#E7EEE7] text-[#244D3B] text-xs font-semibold">
                          {selectedDriver.availability}
                        </span>
                      </div>
                      <p className="text-[#858B86]">{selectedDriver.vehicleLabel} ({selectedDriver.plateNumber})</p>
                      <p className="text-[#858B86]">Rating: {selectedDriver.rating} ★ • {selectedDriver.completedTrips} trips</p>
                    </div>
                  ) : (
                    <p className="text-sm text-[#858B86]">
                      Select a vehicle marker on the map to inspect driver and trip status.
                    </p>
                  )}
                </div>
              </div>
            </div>
          )}

          {/* BOOKINGS */}
          {currentSection === 'bookings' && (
            <div className="space-y-5">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <h1 className="font-heading text-2xl font-bold">Bookings Management</h1>
                <div className="flex flex-wrap gap-2">
                  {['All', 'Pending', 'Accepted', 'In Progress', 'Completed', 'Cancelled'].map((f) => (
                    <button
                      key={f}
                      onClick={() => setBookingFilter(f)}
                      className={`px-3 py-1.5 rounded-[10px] text-xs font-semibold border ${
                        bookingFilter === f
                          ? 'bg-[#244D3B] text-white border-[#244D3B]'
                          : 'bg-white text-[#292E2B] border-[#E9E9E2]'
                      }`}
                    >
                      {f}
                    </button>
                  ))}
                </div>
              </div>

              <div className="rounded-[16px] bg-white border border-[#E9E9E2] overflow-x-auto">
                <table className="w-full text-left text-sm">
                  <thead className="bg-[#FAF9F5] border-b border-[#E9E9E2] text-xs text-[#858B86]">
                    <tr>
                      <th className="px-4 py-3">Booking ID</th>
                      <th className="px-4 py-3">Passenger</th>
                      <th className="px-4 py-3">Driver</th>
                      <th className="px-4 py-3">Route</th>
                      <th className="px-4 py-3">Fare</th>
                      <th className="px-4 py-3">Status</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#E9E9E2]">
                    {filteredBookings.slice(0, 15).map((b) => (
                      <tr
                        key={b.id}
                        onClick={() => setSelectedBooking(b)}
                        className="hover:bg-[#FAF9F5] cursor-pointer"
                      >
                        <td className="px-4 py-3 font-semibold text-[#244D3B]">{b.id}</td>
                        <td className="px-4 py-3">{b.passengerName}</td>
                        <td className="px-4 py-3 text-[#858B86]">{b.driverName}</td>
                        <td className="px-4 py-3">{b.pickup} → {b.destination}</td>
                        <td className="px-4 py-3 font-semibold tabular-nums">GMD {b.fare}</td>
                        <td className="px-4 py-3">
                          <span className="px-2.5 py-0.5 rounded-[8px] text-xs font-semibold bg-[#E7EEE7] text-[#244D3B]">
                            {b.status}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* DRIVERS */}
          {currentSection === 'drivers' && (
            <div className="space-y-5">
              <div className="flex items-center justify-between">
                <h1 className="font-heading text-2xl font-bold">Driver Management</h1>
                <button
                  onClick={() => setShowAddDriver(true)}
                  className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-[10px] bg-[#244D3B] text-white text-sm font-semibold"
                >
                  <Plus className="w-4 h-4" /> Add Driver
                </button>
              </div>
              <div className="rounded-[16px] bg-white border border-[#E9E9E2] overflow-x-auto">
                <table className="w-full text-left text-sm">
                  <thead className="bg-[#FAF9F5] border-b border-[#E9E9E2] text-xs text-[#858B86]">
                    <tr>
                      <th className="px-4 py-3">Driver</th>
                      <th className="px-4 py-3">Vehicle</th>
                      <th className="px-4 py-3">Rating</th>
                      <th className="px-4 py-3">Trips</th>
                      <th className="px-4 py-3">Earnings</th>
                      <th className="px-4 py-3">Availability</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#E9E9E2]">
                    {filteredDrivers.map((d) => (
                      <tr key={d.id} className="hover:bg-[#FAF9F5]">
                        <td className="px-4 py-3 font-semibold">{d.name}</td>
                        <td className="px-4 py-3 text-[#858B86]">{d.vehicleLabel} ({d.plateNumber})</td>
                        <td className="px-4 py-3 tabular-nums">{d.rating} ★</td>
                        <td className="px-4 py-3 tabular-nums">{d.completedTrips}</td>
                        <td className="px-4 py-3 tabular-nums font-semibold">GMD {d.earnings.toLocaleString()}</td>
                        <td className="px-4 py-3">
                          <button
                            onClick={() => toggleDriverAvailability(d.id)}
                            className={`px-2.5 py-1 rounded-[8px] text-xs font-semibold ${
                              d.availability === 'Online'
                                ? 'bg-[#E7EEE7] text-[#244D3B]'
                                : 'bg-[#EDE5D8] text-[#292E2B]'
                            }`}
                          >
                            {d.availability}
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* PASSENGERS */}
          {currentSection === 'passengers' && (
            <div className="space-y-5">
              <div className="flex items-center justify-between">
                <h1 className="font-heading text-2xl font-bold">Passenger Management</h1>
                <button
                  onClick={() => setShowAddPassenger(true)}
                  className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-[10px] bg-[#244D3B] text-white text-sm font-semibold"
                >
                  <Plus className="w-4 h-4" /> Add Passenger
                </button>
              </div>
              <div className="rounded-[16px] bg-white border border-[#E9E9E2] overflow-x-auto">
                <table className="w-full text-left text-sm">
                  <thead className="bg-[#FAF9F5] border-b border-[#E9E9E2] text-xs text-[#858B86]">
                    <tr>
                      <th className="px-4 py-3">ID</th>
                      <th className="px-4 py-3">Name</th>
                      <th className="px-4 py-3">Email</th>
                      <th className="px-4 py-3">Trips</th>
                      <th className="px-4 py-3">Spending</th>
                      <th className="px-4 py-3">Status</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#E9E9E2]">
                    {filteredPassengers.slice(0, 15).map((p) => (
                      <tr key={p.id} className="hover:bg-[#FAF9F5]">
                        <td className="px-4 py-3 font-semibold text-[#244D3B]">{p.id}</td>
                        <td className="px-4 py-3 font-medium">{p.name}</td>
                        <td className="px-4 py-3 text-[#858B86]">{p.email}</td>
                        <td className="px-4 py-3 tabular-nums">{p.totalTrips}</td>
                        <td className="px-4 py-3 tabular-nums font-semibold">GMD {p.totalSpending.toLocaleString()}</td>
                        <td className="px-4 py-3">
                          <span className="px-2.5 py-0.5 rounded-[8px] text-xs font-semibold bg-[#E7EEE7] text-[#244D3B]">
                            {p.status}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* FLEET */}
          {currentSection === 'fleet' && (
            <div className="space-y-5">
              <div className="flex items-center justify-between">
                <h1 className="font-heading text-2xl font-bold">Fleet Management</h1>
                <button
                  onClick={() => setShowAddVehicle(true)}
                  className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-[10px] bg-[#244D3B] text-white text-sm font-semibold"
                >
                  <Plus className="w-4 h-4" /> Add Vehicle
                </button>
              </div>
              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {vehicles.map((v) => (
                  <div key={v.id} className="rounded-[16px] bg-white border border-[#E9E9E2] p-5 space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-bold text-[#244D3B]">{v.id}</span>
                      <span className="px-2 py-0.5 rounded-[6px] bg-[#E7EEE7] text-[#244D3B] text-[11px] font-semibold">
                        {v.availability}
                      </span>
                    </div>
                    <p className="font-heading font-bold text-base">
                      {v.make} {v.model} ({v.year})
                    </p>
                    <p className="text-xs text-[#858B86]">
                      Reg: {v.registration} • {v.color}
                    </p>
                    <p className="text-xs text-[#292E2B]">Driver: {v.driverName}</p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* PAYMENTS */}
          {currentSection === 'payments' && (
            <div className="space-y-5">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <h1 className="font-heading text-2xl font-bold">Payments & Transactions</h1>
                <div className="flex gap-2">
                  {(['All', 'Successful', 'Pending', 'Failed'] as const).map((f) => (
                    <button
                      key={f}
                      onClick={() => setTxnFilter(f)}
                      className={`px-3 py-1.5 rounded-[10px] text-xs font-semibold border ${
                        txnFilter === f
                          ? 'bg-[#244D3B] text-white border-[#244D3B]'
                          : 'bg-white text-[#292E2B] border-[#E9E9E2]'
                      }`}
                    >
                      {f}
                    </button>
                  ))}
                </div>
              </div>
              <div className="rounded-[16px] bg-white border border-[#E9E9E2] overflow-x-auto">
                <table className="w-full text-left text-sm">
                  <thead className="bg-[#FAF9F5] border-b border-[#E9E9E2] text-xs text-[#858B86]">
                    <tr>
                      <th className="px-4 py-3">Transaction ID</th>
                      <th className="px-4 py-3">Booking</th>
                      <th className="px-4 py-3">Passenger</th>
                      <th className="px-4 py-3">Method</th>
                      <th className="px-4 py-3">Amount</th>
                      <th className="px-4 py-3">Status</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#E9E9E2]">
                    {filteredTransactions.slice(0, 15).map((t) => (
                      <tr
                        key={t.id}
                        onClick={() => setSelectedTxn(t)}
                        className="hover:bg-[#FAF9F5] cursor-pointer"
                      >
                        <td className="px-4 py-3 font-semibold text-[#244D3B]">{t.id}</td>
                        <td className="px-4 py-3">{t.bookingId}</td>
                        <td className="px-4 py-3">{t.passengerName}</td>
                        <td className="px-4 py-3 text-[#858B86]">{t.method}</td>
                        <td className="px-4 py-3 font-semibold tabular-nums">GMD {t.amount}</td>
                        <td className="px-4 py-3">{t.status}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* REPORTS */}
          {currentSection === 'reports' && (
            <div className="space-y-6">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div>
                  <h1 className="font-heading text-2xl font-bold">Financial Reports</h1>
                  <p className="text-sm text-[#858B86]">All figures are sample demonstration data.</p>
                </div>
                <div className="flex gap-2">
                  <button
                    onClick={handleExportCSV}
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-[10px] bg-[#244D3B] text-white text-sm font-semibold"
                  >
                    <Download className="w-4 h-4" /> Export CSV
                  </button>
                  <button
                    onClick={() => window.print()}
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-[10px] border border-[#E9E9E2] bg-white text-sm font-semibold"
                  >
                    Print / PDF
                  </button>
                </div>
              </div>

              <div className="rounded-[16px] bg-white border border-[#E9E9E2] p-5">
                <h2 className="font-heading font-bold text-base mb-4">Monthly Revenue (GMD)</h2>
                <div className="h-72">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={MONTHLY_REVENUE_DATA}>
                      <XAxis dataKey="month" stroke="#858B86" fontSize={12} />
                      <YAxis stroke="#858B86" fontSize={12} />
                      <Tooltip />
                      <Bar dataKey="revenue" fill="#244D3B" radius={[6, 6, 0, 0]} />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </div>
            </div>
          )}

          {/* NOTIFICATIONS */}
          {currentSection === 'notifications' && (
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <h1 className="font-heading text-2xl font-bold">Notifications</h1>
                <button
                  onClick={markAllNotificationsRead}
                  className="text-xs font-semibold text-[#244D3B] hover:underline"
                >
                  Mark all as read
                </button>
              </div>
              <div className="rounded-[16px] bg-white border border-[#E9E9E2] divide-y divide-[#E9E9E2]">
                {notifications.map((n) => (
                  <div
                    key={n.id}
                    onClick={() => markNotificationRead(n.id)}
                    className={`p-4 flex items-start justify-between gap-4 cursor-pointer ${
                      n.read ? 'bg-white' : 'bg-[#E7EEE7]/35'
                    }`}
                  >
                    <div>
                      <p className="text-sm font-semibold">{n.title}</p>
                      <p className="text-xs text-[#858B86] mt-0.5">{n.message}</p>
                    </div>
                    <span className="text-[11px] text-[#858B86] shrink-0">{n.timestamp}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* SETTINGS */}
          {currentSection === 'settings' && (
            <div className="max-w-xl rounded-[16px] bg-white border border-[#E9E9E2] p-6 space-y-4">
              <h1 className="font-heading text-2xl font-bold">Platform Settings (Demo)</h1>
              <div className="space-y-3 text-sm">
                <div>
                  <label className="block text-xs text-[#858B86] mb-1">Company Name</label>
                  <input
                    type="text"
                    value={settings.companyName}
                    onChange={(e) => updateSettings({ companyName: e.target.value })}
                    className="w-full px-3 py-2 rounded-[10px] border border-[#E9E9E2]"
                  />
                </div>
                <div>
                  <label className="block text-xs text-[#858B86] mb-1">Service Region</label>
                  <input
                    type="text"
                    value={settings.serviceRegion}
                    onChange={(e) => updateSettings({ serviceRegion: e.target.value })}
                    className="w-full px-3 py-2 rounded-[10px] border border-[#E9E9E2]"
                  />
                </div>
              </div>
            </div>
          )}
        </main>
      </div>

      {/* Booking Detail Modal */}
      {selectedBooking && (
        <div className="fixed inset-0 z-50 bg-black/40 flex items-center justify-center p-4">
          <div className="bg-white rounded-[18px] border border-[#E9E9E2] max-w-md w-full p-6 space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="font-heading text-lg font-bold">Booking {selectedBooking.id}</h3>
              <button onClick={() => setSelectedBooking(null)}>
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="space-y-2 text-sm">
              <p><span className="text-[#858B86]">Passenger:</span> {selectedBooking.passengerName}</p>
              <p><span className="text-[#858B86]">Driver:</span> {selectedBooking.driverName}</p>
              <p><span className="text-[#858B86]">Route:</span> {selectedBooking.pickup} → {selectedBooking.destination}</p>
              <p><span className="text-[#858B86]">Fare:</span> GMD {selectedBooking.fare} ({selectedBooking.paymentMethod})</p>
              <p><span className="text-[#858B86]">Status:</span> {selectedBooking.status}</p>
            </div>
          </div>
        </div>
      )}

      {/* Transaction Detail Modal */}
      {selectedTxn && (
        <div className="fixed inset-0 z-50 bg-black/40 flex items-center justify-center p-4">
          <div className="bg-white rounded-[18px] border border-[#E9E9E2] max-w-md w-full p-6 space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="font-heading text-lg font-bold">Transaction {selectedTxn.id}</h3>
              <button onClick={() => setSelectedTxn(null)}>
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="space-y-2 text-sm">
              <p><span className="text-[#858B86]">Booking:</span> {selectedTxn.bookingId}</p>
              <p><span className="text-[#858B86]">Passenger:</span> {selectedTxn.passengerName}</p>
              <p><span className="text-[#858B86]">Method:</span> {selectedTxn.method}</p>
              <p><span className="text-[#858B86]">Amount:</span> GMD {selectedTxn.amount}</p>
              <p><span className="text-[#858B86]">Status:</span> {selectedTxn.status}</p>
            </div>
          </div>
        </div>
      )}

      {/* Add Driver Modal */}
      {showAddDriver && (
        <div className="fixed inset-0 z-50 bg-black/40 flex items-center justify-center p-4">
          <form
            onSubmit={(e) => {
              e.preventDefault();
              if (!newDriverName) return;
              addDriver({
                name: newDriverName,
                phone: newDriverPhone || '+220 710 0000',
                email: 'driver@demo.gride',
                rating: 5.0,
                completedTrips: 0,
                earnings: 0,
                availability: 'Online',
                status: 'Active',
                vehicleId: 'VEH-NEW',
                vehicleLabel: newDriverVehicle || 'Toyota Corolla 2022',
                plateNumber: newDriverPlate || 'BJL 1000 X',
                vehicleColor: 'White',
              });
              setNewDriverName('');
              setShowAddDriver(false);
            }}
            className="bg-white rounded-[18px] border border-[#E9E9E2] max-w-md w-full p-6 space-y-4"
          >
            <div className="flex items-center justify-between">
              <h3 className="font-heading text-lg font-bold">Add Demo Driver</h3>
              <button type="button" onClick={() => setShowAddDriver(false)}>
                <X className="w-5 h-5" />
              </button>
            </div>
            <input
              required
              placeholder="Driver Full Name"
              value={newDriverName}
              onChange={(e) => setNewDriverName(e.target.value)}
              className="w-full px-3 py-2 rounded-[10px] border border-[#E9E9E2] text-sm"
            />
            <input
              placeholder="Phone (+220 ...)"
              value={newDriverPhone}
              onChange={(e) => setNewDriverPhone(e.target.value)}
              className="w-full px-3 py-2 rounded-[10px] border border-[#E9E9E2] text-sm"
            />
            <input
              placeholder="Vehicle (e.g. Toyota Corolla 2022)"
              value={newDriverVehicle}
              onChange={(e) => setNewDriverVehicle(e.target.value)}
              className="w-full px-3 py-2 rounded-[10px] border border-[#E9E9E2] text-sm"
            />
            <input
              placeholder="Plate Number (e.g. BJL 1234 A)"
              value={newDriverPlate}
              onChange={(e) => setNewDriverPlate(e.target.value)}
              className="w-full px-3 py-2 rounded-[10px] border border-[#E9E9E2] text-sm"
            />
            <button
              type="submit"
              className="w-full py-2.5 rounded-[10px] bg-[#244D3B] text-white font-semibold text-sm"
            >
              Save Driver
            </button>
          </form>
        </div>
      )}

      {/* Add Passenger Modal */}
      {showAddPassenger && (
        <div className="fixed inset-0 z-50 bg-black/40 flex items-center justify-center p-4">
          <form
            onSubmit={(e) => {
              e.preventDefault();
              if (!newPasName) return;
              addPassenger({
                name: newPasName,
                email: newPasEmail || 'passenger@demo.gride',
                phone: newPasPhone || '+220 700 0000',
                status: 'Active',
              });
              setNewPasName('');
              setShowAddPassenger(false);
            }}
            className="bg-white rounded-[18px] border border-[#E9E9E2] max-w-md w-full p-6 space-y-4"
          >
            <div className="flex items-center justify-between">
              <h3 className="font-heading text-lg font-bold">Add Demo Passenger</h3>
              <button type="button" onClick={() => setShowAddPassenger(false)}>
                <X className="w-5 h-5" />
              </button>
            </div>
            <input
              required
              placeholder="Full Name"
              value={newPasName}
              onChange={(e) => setNewPasName(e.target.value)}
              className="w-full px-3 py-2 rounded-[10px] border border-[#E9E9E2] text-sm"
            />
            <input
              placeholder="Email"
              value={newPasEmail}
              onChange={(e) => setNewPasEmail(e.target.value)}
              className="w-full px-3 py-2 rounded-[10px] border border-[#E9E9E2] text-sm"
            />
            <input
              placeholder="Phone"
              value={newPasPhone}
              onChange={(e) => setNewPasPhone(e.target.value)}
              className="w-full px-3 py-2 rounded-[10px] border border-[#E9E9E2] text-sm"
            />
            <button
              type="submit"
              className="w-full py-2.5 rounded-[10px] bg-[#244D3B] text-white font-semibold text-sm"
            >
              Save Passenger
            </button>
          </form>
        </div>
      )}

      {/* Add Vehicle Modal */}
      {showAddVehicle && (
        <div className="fixed inset-0 z-50 bg-black/40 flex items-center justify-center p-4">
          <form
            onSubmit={(e) => {
              e.preventDefault();
              if (!newVehMake) return;
              addVehicle({
                make: newVehMake,
                model: newVehModel || 'Sedan',
                year: 2022,
                registration: newVehReg || 'BJL 9999 Z',
                color: 'Silver',
                category: 'standard',
                driverId: null,
                driverName: 'Unassigned',
                availability: 'Available',
                maintenanceStatus: 'Good',
              });
              setNewVehMake('');
              setShowAddVehicle(false);
            }}
            className="bg-white rounded-[18px] border border-[#E9E9E2] max-w-md w-full p-6 space-y-4"
          >
            <div className="flex items-center justify-between">
              <h3 className="font-heading text-lg font-bold">Add Demo Vehicle</h3>
              <button type="button" onClick={() => setShowAddVehicle(false)}>
                <X className="w-5 h-5" />
              </button>
            </div>
            <input
              required
              placeholder="Make (e.g. Toyota)"
              value={newVehMake}
              onChange={(e) => setNewVehMake(e.target.value)}
              className="w-full px-3 py-2 rounded-[10px] border border-[#E9E9E2] text-sm"
            />
            <input
              placeholder="Model (e.g. Corolla)"
              value={newVehModel}
              onChange={(e) => setNewVehModel(e.target.value)}
              className="w-full px-3 py-2 rounded-[10px] border border-[#E9E9E2] text-sm"
            />
            <input
              placeholder="Registration (e.g. BJL 4421 A)"
              value={newVehReg}
              onChange={(e) => setNewVehReg(e.target.value)}
              className="w-full px-3 py-2 rounded-[10px] border border-[#E9E9E2] text-sm"
            />
            <button
              type="submit"
              className="w-full py-2.5 rounded-[10px] bg-[#244D3B] text-white font-semibold text-sm"
            >
              Save Vehicle
            </button>
          </form>
        </div>
      )}
    </div>
  );
};
