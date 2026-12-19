import React, { useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { Compass, Car, LayoutDashboard, Globe, RotateCcw, ChevronUp, ChevronDown } from 'lucide-react';
import { useDemo } from '../context/DemoContext';

export const DemoSwitcher: React.FC = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { resetDemoData } = useDemo();
  const [collapsed, setCollapsed] = useState(false);

  const isPublic = location.pathname === '/';
  const isPassenger = location.pathname.startsWith('/passenger');
  const isDriver = location.pathname.startsWith('/driver');
  const isAdmin = location.pathname.startsWith('/admin');

  const items = [
    { label: 'Public Website', short: 'Website', path: '/', active: isPublic, icon: Globe },
    { label: 'Passenger App', short: 'Passenger', path: '/passenger', active: isPassenger, icon: Compass },
    { label: 'Driver App', short: 'Driver', path: '/driver', active: isDriver, icon: Car },
    { label: 'Admin Dashboard', short: 'Admin', path: '/admin', active: isAdmin, icon: LayoutDashboard },
  ];

  return (
    <div className="fixed bottom-4 left-4 z-[80] max-w-[calc(100vw-2rem)]">
      <div className="rounded-[14px] border border-[#E9E9E2] bg-white/95 backdrop-blur-sm shadow-sm overflow-hidden">
        <div className="flex items-center justify-between gap-2 px-3 py-1.5 bg-[#19392D] text-[#FAF9F5]">
          <span className="text-[11px] font-semibold tracking-wider uppercase flex items-center gap-1.5">
            <span className="w-1.5 h-1.5 rounded-full bg-[#B97960]" />
            Explore G-RIDE Demo
          </span>
          <div className="flex items-center gap-1">
            <button
              onClick={resetDemoData}
              title="Reset Demo Data"
              className="p-1 rounded hover:bg-white/10 text-[#E7EEE7] transition-colors"
              aria-label="Reset Demo Data"
            >
              <RotateCcw className="w-3 h-3" />
            </button>
            <button
              onClick={() => setCollapsed((c) => !c)}
              className="p-1 rounded hover:bg-white/10 text-[#E7EEE7] transition-colors"
              aria-label={collapsed ? 'Expand demo switcher' : 'Collapse demo switcher'}
            >
              {collapsed ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
            </button>
          </div>
        </div>

        {!collapsed && (
          <div className="p-1.5 flex flex-wrap items-center gap-1">
            {items.map((item) => {
              const Icon = item.icon;
              return (
                <button
                  key={item.path}
                  onClick={() => navigate(item.path)}
                  className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-[10px] text-xs font-medium transition-all ${
                    item.active
                      ? 'bg-[#244D3B] text-white'
                      : 'text-[#292E2B] hover:bg-[#E7EEE7]/70'
                  }`}
                >
                  <Icon className="w-3.5 h-3.5 shrink-0" />
                  <span className="hidden sm:inline">{item.label}</span>
                  <span className="sm:hidden">{item.short}</span>
                </button>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
};
