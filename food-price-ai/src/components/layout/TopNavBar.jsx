import { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { TrendingUp, Bell, Settings, Menu, X } from 'lucide-react';
import ProfileDropdown from './ProfileDropdown';

const NAV_LINKS = [
  { to: '/dashboard',         label: 'Dashboard' },
  { to: '/predictions',       label: 'Predictions' },
  { to: '/model-performance', label: 'Model Performance' },
  { to: '/data-insights',     label: 'Data Insights' },
  { to: '/about',             label: 'About' },
];

export default function TopNavBar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 w-full bg-white border-b border-border-default">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-6">

        {/* ── Logo ──────────────────────────────────────────────────────────── */}
        <Link to="/dashboard" className="flex items-center gap-2.5 flex-shrink-0">
          <div className="w-9 h-9 rounded-xl bg-primary flex items-center justify-center shadow-sm">
            <TrendingUp size={18} className="text-white" strokeWidth={2.5} />
          </div>
          <div className="flex flex-col leading-none">
            <span className="text-lg font-bold text-text-primary tracking-tight">
              Food Price AI
            </span>
            <span className="text-[10px] font-semibold text-primary uppercase tracking-wider mt-0.5">
              University ML Project
            </span>
          </div>
        </Link>

        {/* ── Center: Nav links (desktop) ────────────────────────────────────── */}
        <nav className="hidden md:flex items-center gap-8">
          {NAV_LINKS.map(({ to, label }) => (
            <NavLink
              key={to}
              to={to}
              className={({ isActive }) =>
                isActive
                  ? 'text-primary font-semibold border-b-2 border-primary pb-1 text-sm transition-colors duration-150'
                  : 'text-text-secondary hover:text-text-primary text-sm transition-colors duration-150 pb-1'
              }
            >
              {label}
            </NavLink>
          ))}
        </nav>

        {/* ── Right: Actions + User ─────────────────────────────────────────── */}
        <div className="flex items-center gap-3 flex-shrink-0">

          {/* Bell */}
          <button
            type="button"
            className="relative w-9 h-9 flex items-center justify-center rounded-lg text-text-secondary hover:bg-gray-100 hover:text-text-primary transition-colors duration-150"
            aria-label="Notifications"
          >
            <Bell size={18} />
            <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-danger border-2 border-white" />
          </button>

          {/* Settings (desktop only) */}
          <Link
            to="/settings/profile"
            className="hidden sm:flex w-9 h-9 items-center justify-center rounded-lg text-text-secondary hover:bg-gray-100 hover:text-text-primary transition-colors duration-150"
            aria-label="Settings"
          >
            <Settings size={18} />
          </Link>

          {/* Divider (desktop) */}
          <div className="hidden sm:block w-px h-6 bg-border-default" />

          {/* User info (desktop) */}
          <div className="hidden lg:flex flex-col items-end leading-none">
            <span className="text-sm font-semibold text-text-primary">Final Year Student</span>
            <span className="text-xs text-text-secondary mt-0.5">Computer Science Dept.</span>
          </div>

          {/* Profile dropdown (desktop) */}
          <div className="hidden sm:block">
            <ProfileDropdown />
          </div>

          {/* Hamburger (mobile only) */}
          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            className="md:hidden w-9 h-9 flex items-center justify-center rounded-lg text-text-secondary hover:bg-gray-100 transition-colors duration-150"
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
          >
            {mobileOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      {/* ── Mobile nav panel ──────────────────────────────────────────────────── */}
      <div
        className={`md:hidden absolute top-full left-0 right-0 bg-white border-b border-border-default shadow-lg z-50 transition-all duration-200 ${
          mobileOpen
            ? 'opacity-100 translate-y-0 pointer-events-auto'
            : 'opacity-0 -translate-y-2 pointer-events-none'
        }`}
      >
        <nav className="px-4 py-3 flex flex-col gap-1">
          {NAV_LINKS.map(({ to, label }) => (
            <NavLink
              key={to}
              to={to}
              onClick={() => setMobileOpen(false)}
              className={({ isActive }) =>
                `px-3 py-2.5 rounded-lg text-sm font-medium transition-colors duration-150 ${
                  isActive
                    ? 'bg-primary-light text-primary font-semibold'
                    : 'text-text-secondary hover:bg-gray-50 hover:text-text-primary'
                }`
              }
            >
              {label}
            </NavLink>
          ))}
          <div className="mt-1 border-t border-border-default pt-2">
            <Link
              to="/settings/profile"
              onClick={() => setMobileOpen(false)}
              className="flex items-center gap-2 px-3 py-2.5 rounded-lg text-sm text-text-secondary hover:bg-gray-50 hover:text-text-primary transition-colors duration-150"
            >
              <Settings size={15} />
              Settings
            </Link>
          </div>
        </nav>
      </div>

      {/* Backdrop (closes menu on outside click) */}
      {mobileOpen && (
        <div
          className="fixed inset-0 z-30 md:hidden"
          onClick={() => setMobileOpen(false)}
        />
      )}
    </header>
  );
}
