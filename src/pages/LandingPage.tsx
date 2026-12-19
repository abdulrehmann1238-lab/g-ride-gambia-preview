import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  ArrowRight,
  Car,
  CheckCircle2,
  Clock,
  CreditCard,
  MapPin,
  Menu,
  Navigation,
  ShieldCheck,
  Smartphone,
  Sparkles,
  Users,
  X,
} from 'lucide-react';
import { BrandLogo } from '../components/BrandLogo';
import { InteractiveMap } from '../components/InteractiveMap';
import { useDemo } from '../context/DemoContext';
import { calculateRouteMetrics, GAMBIA_LOCATIONS, RIDE_CATEGORIES } from '../data/mockData';
import type { RideCategoryId } from '../types/gride';

export const LandingPage: React.FC = () => {
  const navigate = useNavigate();
  const { setDraftRoute, addToast } = useDemo();

  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const [pickupId, setPickupId] = useState('loc-kanifing');
  const [destId, setDestId] = useState('loc-kololi');
  const [category, setCategory] = useState<RideCategoryId>('standard');

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const pickupLoc = GAMBIA_LOCATIONS.find((l) => l.id === pickupId) || GAMBIA_LOCATIONS[6];
  const destLoc = GAMBIA_LOCATIONS.find((l) => l.id === destId) || GAMBIA_LOCATIONS[4];
  const { distanceKm, durationMin, fare } = calculateRouteMetrics(pickupLoc, destLoc, category);

  const handleFindRide = (e: React.FormEvent) => {
    e.preventDefault();
    if (pickupId === destId) {
      addToast('Select different locations', 'Pickup and destination must be different.', 'warning');
      return;
    }
    setDraftRoute(pickupId, destId, category);
    navigate('/passenger');
  };

  const navLinks = [
    { label: 'Home', href: '#home' },
    { label: 'How It Works', href: '#how-it-works' },
    { label: 'Services', href: '#services' },
    { label: 'Drive With Us', href: '#drive-with-us' },
    { label: 'About', href: '#why-gride' },
  ];

  return (
    <div className="min-h-screen bg-[#FAF9F5] text-[#292E2B]">
      {/* Navigation */}
      <header
        className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
          scrolled
            ? 'bg-[#FAF9F5]/95 backdrop-blur-md border-b border-[#E9E9E2] shadow-xs'
            : 'bg-transparent'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-18 flex items-center justify-between">
          <a href="#home" className="focus:outline-none">
            <BrandLogo variant={scrolled ? 'dark' : 'light'} size="md" />
          </a>

          <nav className="hidden md:flex items-center gap-7">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className={`text-sm font-medium transition-colors ${
                  scrolled
                    ? 'text-[#292E2B] hover:text-[#244D3B]'
                    : 'text-[#FAF9F5]/90 hover:text-white'
                }`}
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="hidden md:flex items-center gap-3">
            <button
              onClick={() => navigate('/admin')}
              className={`px-3.5 py-2 rounded-[10px] text-sm font-medium transition-colors ${
                scrolled
                  ? 'text-[#292E2B] hover:bg-[#E7EEE7]'
                  : 'text-[#FAF9F5] hover:bg-white/10'
              }`}
            >
              Operations Demo
            </button>
            <button
              onClick={() => navigate('/passenger')}
              className="px-4 py-2.5 rounded-[10px] bg-[#244D3B] hover:bg-[#19392D] text-white text-sm font-semibold transition-colors"
            >
              Explore Demo
            </button>
          </div>

          <button
            onClick={() => setMobileMenuOpen(true)}
            className={`md:hidden p-2 rounded-[10px] ${
              scrolled ? 'text-[#292E2B]' : 'text-white'
            }`}
            aria-label="Open menu"
          >
            <Menu className="w-6 h-6" />
          </button>
        </div>

        {/* Mobile Drawer */}
        {mobileMenuOpen && (
          <div className="fixed inset-0 z-50 bg-[#19392D] text-[#FAF9F5] flex flex-col p-6 md:hidden">
            <div className="flex items-center justify-between">
              <BrandLogo variant="light" size="md" />
              <button
                onClick={() => setMobileMenuOpen(false)}
                className="p-2 rounded-[10px] hover:bg-white/10"
                aria-label="Close menu"
              >
                <X className="w-6 h-6" />
              </button>
            </div>
            <div className="mt-10 flex flex-col gap-5">
              {navLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="text-xl font-heading font-semibold text-[#FAF9F5]"
                >
                  {link.label}
                </a>
              ))}
            </div>
            <div className="mt-auto flex flex-col gap-3">
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  navigate('/passenger');
                }}
                className="w-full py-3 rounded-[10px] bg-[#FAF9F5] text-[#19392D] font-semibold"
              >
                Explore Passenger Demo
              </button>
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  navigate('/admin');
                }}
                className="w-full py-3 rounded-[10px] border border-white/25 text-white font-semibold"
              >
                Operations Dashboard
              </button>
            </div>
          </div>
        )}
      </header>

      {/* Hero Section */}
      <section
        id="home"
        className="relative min-h-[92vh] flex items-center pt-24 pb-16 overflow-hidden bg-[#19392D]"
      >
        {/* Background image with subtle dark overlay */}
        <div
          className="absolute inset-0 bg-cover bg-center opacity-35"
          style={{
            backgroundImage:
              "url('https://images.unsplash.com/photo-1449965408869-eaa3f722e40d?auto=format&fit=crop&w=1800&q=80')",
          }}
        />
        <div className="absolute inset-0 bg-[#19392D]/75" />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
          <div className="grid lg:grid-cols-12 gap-10 items-center">
            {/* Left Editorial Copy */}
            <div className="lg:col-span-7 text-[#FAF9F5] space-y-6">
              <p className="text-xs font-semibold tracking-[0.2em] uppercase text-[#EDE5D8]">
                INTRODUCING G-RIDE GAMBIA
              </p>
              <h1 className="font-heading text-4xl sm:text-5xl lg:text-[56px] font-extrabold leading-[1.08] tracking-tight">
                Your City. Your Journey. Your Ride.
              </h1>
              <p className="text-base sm:text-lg text-[#E7EEE7]/90 max-w-xl leading-relaxed">
                Discover a smarter way to move around The Gambia. Convenient rides, reliable
                drivers, and a smoother journey from pickup to destination.
              </p>

              <div className="flex flex-wrap items-center gap-3.5 pt-2">
                <button
                  onClick={() => navigate('/passenger')}
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-[12px] bg-[#FAF9F5] hover:bg-[#EDE5D8] text-[#19392D] font-semibold text-sm transition-all active:scale-[0.98]"
                >
                  Book Your Ride
                  <ArrowRight className="w-4 h-4" />
                </button>
                <button
                  onClick={() => navigate('/driver')}
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-[12px] border border-[#FAF9F5]/35 hover:bg-white/10 text-[#FAF9F5] font-semibold text-sm transition-all"
                >
                  Become a Driver
                </button>
              </div>

              <p className="text-xs text-[#E7EEE7]/75 flex items-center gap-2 pt-1">
                <span className="w-2 h-2 rounded-full bg-[#B97960]" />
                Designed for everyday journeys across Greater Banjul.
              </p>
            </div>

            {/* Right Interactive Booking Widget */}
            <div className="lg:col-span-5">
              <form
                onSubmit={handleFindRide}
                className="rounded-[18px] bg-white border border-[#E9E9E2] p-6 shadow-sm space-y-4"
              >
                <div className="flex items-center justify-between">
                  <div>
                    <h2 className="font-heading text-lg font-bold text-[#292E2B]">
                      Estimate Your Ride
                    </h2>
                    <p className="text-xs text-[#858B86]">
                      Demonstration locations across Greater Banjul
                    </p>
                  </div>
                  <span className="px-2.5 py-1 rounded-[8px] bg-[#E7EEE7] text-[#244D3B] text-[11px] font-semibold">
                    Demo Fare
                  </span>
                </div>

                <div className="space-y-3">
                  <div>
                    <label className="block text-xs font-medium text-[#858B86] mb-1">
                      Pickup location
                    </label>
                    <div className="relative">
                      <MapPin className="w-4 h-4 text-[#244D3B] absolute left-3 top-1/2 -translate-y-1/2" />
                      <select
                        value={pickupId}
                        onChange={(e) => setPickupId(e.target.value)}
                        className="w-full pl-9 pr-3 py-2.5 rounded-[10px] border border-[#E9E9E2] bg-[#FAF9F5] text-sm text-[#292E2B] focus:outline-none focus:border-[#244D3B]"
                      >
                        {GAMBIA_LOCATIONS.map((loc) => (
                          <option key={loc.id} value={loc.id}>
                            {loc.name} — {loc.area}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-[#858B86] mb-1">
                      Destination
                    </label>
                    <div className="relative">
                      <Navigation className="w-4 h-4 text-[#B97960] absolute left-3 top-1/2 -translate-y-1/2" />
                      <select
                        value={destId}
                        onChange={(e) => setDestId(e.target.value)}
                        className="w-full pl-9 pr-3 py-2.5 rounded-[10px] border border-[#E9E9E2] bg-[#FAF9F5] text-sm text-[#292E2B] focus:outline-none focus:border-[#244D3B]"
                      >
                        {GAMBIA_LOCATIONS.map((loc) => (
                          <option key={loc.id} value={loc.id}>
                            {loc.name} — {loc.area}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-[#858B86] mb-1">
                      Ride category
                    </label>
                    <div className="grid grid-cols-3 gap-2">
                      {RIDE_CATEGORIES.map((cat) => (
                        <button
                          key={cat.id}
                          type="button"
                          onClick={() => setCategory(cat.id)}
                          className={`py-2 px-2 rounded-[10px] border text-xs font-semibold transition-all ${
                            category === cat.id
                              ? 'border-[#244D3B] bg-[#E7EEE7] text-[#19392D]'
                              : 'border-[#E9E9E2] bg-white text-[#858B86] hover:border-[#244D3B]/40'
                          }`}
                        >
                          {cat.name.replace('G-RIDE ', '')}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Simulated Summary */}
                <div className="rounded-[12px] bg-[#FAF9F5] border border-[#E9E9E2] p-3.5 flex items-center justify-between">
                  <div className="space-y-0.5">
                    <p className="text-xs text-[#858B86]">Estimated trip</p>
                    <p className="text-sm font-semibold text-[#292E2B] tabular-nums">
                      {distanceKm} km • ~{durationMin} min
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="text-xs text-[#858B86]">Estimated fare</p>
                    <p className="text-lg font-bold text-[#244D3B] tabular-nums">
                      GMD {fare}
                    </p>
                  </div>
                </div>

                <button
                  type="submit"
                  className="w-full py-3 rounded-[10px] bg-[#244D3B] hover:bg-[#19392D] text-white font-semibold text-sm transition-all active:scale-[0.99] flex items-center justify-center gap-2"
                >
                  Find My Ride
                  <ArrowRight className="w-4 h-4" />
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section id="how-it-works" className="py-20 bg-[#FAF9F5]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-12">
            <p className="text-xs font-semibold tracking-[0.18em] uppercase text-[#244D3B] mb-2">
              HOW IT WORKS
            </p>
            <h2 className="font-heading text-3xl sm:text-4xl font-bold text-[#292E2B]">
              Three simple steps from pickup to destination.
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {[
              {
                num: '01',
                title: 'Set Your Destination',
                desc: 'Enter your pickup point and destination across Greater Banjul.',
                icon: MapPin,
              },
              {
                num: '02',
                title: 'Get Matched',
                desc: 'Connect with an available driver and view vehicle details upfront.',
                icon: Car,
              },
              {
                num: '03',
                title: 'Enjoy Your Ride',
                desc: 'Follow your journey on the map and reach your destination smoothly.',
                icon: CheckCircle2,
              },
            ].map((step) => {
              const Icon = step.icon;
              return (
                <div
                  key={step.num}
                  className="rounded-[16px] bg-white border border-[#E9E9E2] p-7 hover:border-[#244D3B]/40 transition-all hover:-translate-y-0.5"
                >
                  <div className="flex items-center justify-between mb-6">
                    <span className="text-xs font-bold tracking-widest text-[#B97960] tabular-nums">
                      {step.num}
                    </span>
                    <div className="w-10 h-10 rounded-[10px] bg-[#E7EEE7] text-[#244D3B] flex items-center justify-center">
                      <Icon className="w-5 h-5" />
                    </div>
                  </div>
                  <h3 className="font-heading text-lg font-bold text-[#292E2B] mb-2">
                    {step.title}
                  </h3>
                  <p className="text-sm text-[#858B86] leading-relaxed">{step.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-20 bg-[#EDE5D8]/45 border-y border-[#E9E9E2]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold tracking-[0.18em] uppercase text-[#244D3B] mb-2">
                PROPOSED SERVICES
              </p>
              <h2 className="font-heading text-3xl sm:text-4xl font-bold text-[#292E2B]">
                Mobility options tailored for everyday life.
              </h2>
            </div>
            <p className="text-xs text-[#858B86]">
              * Demonstration service categories
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {[
              {
                title: 'Everyday Rides',
                desc: 'Quick, reliable point-to-point rides for daily errands and commutes.',
                cta: 'Book Standard',
                icon: Car,
                action: () => navigate('/passenger'),
              },
              {
                title: 'Convenient City Travel',
                desc: 'Seamless movement between Banjul, Serrekunda, Bakau, and Kololi.',
                cta: 'Explore Routes',
                icon: Navigation,
                action: () => navigate('/passenger'),
              },
              {
                title: 'Business & Professional',
                desc: 'Comfortable air-conditioned vehicles for meetings and airport transfers.',
                cta: 'Try Comfort',
                icon: Sparkles,
                action: () => navigate('/passenger'),
              },
              {
                title: 'Driver Opportunities',
                desc: 'Flexible earning opportunities with transparent trip management.',
                cta: 'Driver Demo',
                icon: Users,
                action: () => navigate('/driver'),
              },
            ].map((srv) => {
              const Icon = srv.icon;
              return (
                <div
                  key={srv.title}
                  className="rounded-[16px] bg-white border border-[#E9E9E2] p-6 flex flex-col justify-between hover:-translate-y-0.5 hover:border-[#244D3B]/40 transition-all"
                >
                  <div>
                    <div className="w-11 h-11 rounded-[12px] bg-[#E7EEE7] text-[#244D3B] flex items-center justify-center mb-5">
                      <Icon className="w-5 h-5" />
                    </div>
                    <h3 className="font-heading text-lg font-bold text-[#292E2B] mb-2">
                      {srv.title}
                    </h3>
                    <p className="text-sm text-[#858B86] leading-relaxed mb-6">{srv.desc}</p>
                  </div>
                  <button
                    onClick={srv.action}
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#244D3B] hover:text-[#19392D]"
                  >
                    {srv.cta}
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Why G-RIDE */}
      <section id="why-gride" className="py-20 bg-[#FAF9F5]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-12">
            <p className="text-xs font-semibold tracking-[0.18em] uppercase text-[#244D3B] mb-2">
              THE PLATFORM
            </p>
            <h2 className="font-heading text-3xl sm:text-4xl font-bold text-[#292E2B]">
              One connected ecosystem for passengers, drivers, and operations.
            </h2>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              { title: 'Convenient Booking', desc: 'Request a ride in seconds with clear pickup and drop-off selection.', icon: Smartphone },
              { title: 'Transparent Fare Estimates', desc: 'See estimated distance, duration, and fare before confirming.', icon: CreditCard },
              { title: 'Driver & Passenger Apps', desc: 'Purpose-built interfaces for riders and drivers.', icon: Users },
              { title: 'Trip Visibility', desc: 'Follow active rides from driver dispatch through arrival.', icon: MapPin },
              { title: 'Digital Payment Management', desc: 'Support for Cash, Mobile Money, and Card tracking.', icon: ShieldCheck },
              { title: 'Centralized Operations', desc: 'Real-time fleet, booking, and financial oversight.', icon: Clock },
            ].map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="rounded-[16px] bg-white border border-[#E9E9E2] p-6 flex items-start gap-4"
                >
                  <div className="w-10 h-10 rounded-[10px] bg-[#E7EEE7] text-[#244D3B] flex items-center justify-center shrink-0">
                    <Icon className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="font-heading text-base font-bold text-[#292E2B] mb-1">
                      {item.title}
                    </h3>
                    <p className="text-sm text-[#858B86] leading-relaxed">{item.desc}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Driver Recruitment Split */}
      <section id="drive-with-us" className="py-20 bg-[#E7EEE7]/55 border-y border-[#E9E9E2]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-10 items-center">
            <div className="rounded-[18px] overflow-hidden border border-[#E9E9E2] bg-white aspect-[4/3]">
              <img
                src="https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?auto=format&fit=crop&w=1200&q=80"
                alt="Professional driver beside a modern vehicle"
                className="w-full h-full object-cover"
                loading="lazy"
              />
            </div>
            <div className="space-y-5">
              <p className="text-xs font-semibold tracking-[0.18em] uppercase text-[#244D3B]">
                DRIVE WITH G-RIDE
              </p>
              <h2 className="font-heading text-3xl sm:text-4xl font-bold text-[#292E2B] leading-tight">
                Your Vehicle. Your Time. Your Opportunity.
              </h2>
              <p className="text-base text-[#858B86] leading-relaxed">
                Join the G-RIDE driver community and explore a more flexible way to earn through
                transportation. Go online when you want, accept nearby requests, and track your
                earnings clearly.
              </p>
              <button
                onClick={() => navigate('/driver')}
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-[12px] bg-[#244D3B] hover:bg-[#19392D] text-white font-semibold text-sm transition-all"
              >
                Explore Driver Experience
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Coverage Section */}
      <section className="py-20 bg-[#FAF9F5]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-5 space-y-4">
              <p className="text-xs font-semibold tracking-[0.18em] uppercase text-[#244D3B]">
                SERVICE COVERAGE
              </p>
              <h2 className="font-heading text-3xl font-bold text-[#292E2B]">
                Built for Greater Banjul, designed to scale.
              </h2>
              <p className="text-sm text-[#858B86] leading-relaxed">
                Initial demonstration coverage spans key commercial, residential, and coastal
                corridors across Greater Banjul.
              </p>
              <div className="flex flex-wrap gap-2 pt-2">
                {['Banjul', 'Serrekunda', 'Bakau', 'Fajara', 'Kololi', 'Kotu', 'Kanifing', 'Brusubi'].map(
                  (area) => (
                    <span
                      key={area}
                      className="px-3 py-1.5 rounded-[10px] bg-white border border-[#E9E9E2] text-xs font-medium text-[#292E2B]"
                    >
                      {area}
                    </span>
                  )
                )}
              </div>
              <p className="text-[11px] text-[#858B86] pt-1">
                * Operational coverage shown is illustrative for demonstration purposes.
              </p>
            </div>
            <div className="lg:col-span-7">
              <InteractiveMap showCoveragePins heightClass="h-[380px]" />
            </div>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-20 bg-[#19392D] text-[#FAF9F5]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-6">
          <h2 className="font-heading text-3xl sm:text-4xl font-bold">
            Wherever You&apos;re Going, G-RIDE Gets You Moving.
          </h2>
          <p className="text-base text-[#E7EEE7]/85">
            Explore a smarter mobility experience across passenger, driver, and operations.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4 pt-2">
            <button
              onClick={() => navigate('/passenger')}
              className="px-6 py-3.5 rounded-[12px] bg-[#FAF9F5] hover:bg-[#EDE5D8] text-[#19392D] font-semibold text-sm transition-colors"
            >
              Book a Ride
            </button>
            <button
              onClick={() => navigate('/driver')}
              className="px-6 py-3.5 rounded-[12px] border border-[#FAF9F5]/35 hover:bg-white/10 text-[#FAF9F5] font-semibold text-sm transition-colors"
            >
              Drive With G-RIDE
            </button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-[#FAF9F5] border-t border-[#E9E9E2] py-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8 pb-10 border-b border-[#E9E9E2]">
            <div className="space-y-3">
              <BrandLogo variant="dark" size="md" />
              <p className="text-sm text-[#858B86] leading-relaxed">
                Moving people forward through convenient, technology-driven transportation.
              </p>
            </div>
            <div>
              <h4 className="font-heading text-sm font-bold text-[#292E2B] mb-3">Explore</h4>
              <ul className="space-y-2 text-sm text-[#858B86]">
                <li><a href="#home" className="hover:text-[#244D3B]">Home</a></li>
                <li><a href="#how-it-works" className="hover:text-[#244D3B]">How It Works</a></li>
                <li><a href="#services" className="hover:text-[#244D3B]">Services</a></li>
                <li><a href="#why-gride" className="hover:text-[#244D3B]">About</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-heading text-sm font-bold text-[#292E2B] mb-3">For Drivers</h4>
              <ul className="space-y-2 text-sm text-[#858B86]">
                <li><button onClick={() => navigate('/driver')} className="hover:text-[#244D3B]">Drive With Us</button></li>
                <li><button onClick={() => navigate('/driver')} className="hover:text-[#244D3B]">Driver Experience</button></li>
                <li><button onClick={() => navigate('/admin')} className="hover:text-[#244D3B]">Operations Dashboard</button></li>
              </ul>
            </div>
            <div>
              <h4 className="font-heading text-sm font-bold text-[#292E2B] mb-3">Contact</h4>
              <ul className="space-y-2 text-sm text-[#858B86]">
                <li>contact@gride-gambia.demo</li>
                <li>+220 000 0000 (Demo)</li>
                <li>Greater Banjul, The Gambia</li>
              </ul>
            </div>
          </div>
          <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#858B86]">
            <p>© 2026 G-RIDE GAMBIA. All rights reserved.</p>
            <div className="flex items-center gap-5">
              <span>Privacy Policy</span>
              <span>Terms of Service</span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};
