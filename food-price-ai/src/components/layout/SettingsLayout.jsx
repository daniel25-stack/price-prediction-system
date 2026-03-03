import { NavLink, useNavigate } from 'react-router-dom';
import { LogOut, Shield, User } from 'lucide-react';
import { useAuth } from '../../hooks/useAuth';

export default function SettingsLayout({ children }) {
  const { logout } = useAuth();
  const navigate = useNavigate();

  function handleLogout() {
    logout();
    navigate('/login');
  }

  return (
    <div className="flex flex-col gap-6 lg:flex-row">
      <aside className="w-full lg:w-[260px] lg:flex-shrink-0">
        <div className="rounded-xl border border-border-default bg-white p-5 shadow-sm">
          <div className="flex flex-col lg:min-h-[540px]">
            <div>
              <h2 className="text-lg font-semibold text-text-primary">Account Settings</h2>
              <p className="mt-1 text-xs text-text-secondary">University Project Dashboard</p>
            </div>

            <nav className="mt-4 flex flex-col gap-1.5">
              <NavLink
                to="/settings/profile"
                className={({ isActive }) =>
                  [
                    'flex items-center gap-3 rounded-lg px-4 py-2 text-sm font-medium transition-colors',
                    isActive ? 'bg-primary text-white' : 'text-text-secondary hover:bg-gray-50',
                  ]
                    .filter(Boolean)
                    .join(' ')
                }
              >
                <User size={16} />
                <span>Personal Info</span>
              </NavLink>

              <NavLink
                to="/settings/security"
                className={({ isActive }) =>
                  [
                    'flex items-center gap-3 rounded-lg px-4 py-2 text-sm font-medium transition-colors',
                    isActive ? 'bg-primary text-white' : 'text-text-secondary hover:bg-gray-50',
                  ]
                    .filter(Boolean)
                    .join(' ')
                }
              >
                <Shield size={16} />
                <span>Security</span>
              </NavLink>
            </nav>

            <div className="my-4 h-px bg-border-default" />

            <button
              type="button"
              onClick={handleLogout}
              className="flex items-center gap-3 rounded-lg px-4 py-2 text-sm font-medium text-danger transition-colors hover:bg-danger/5"
            >
              <LogOut size={16} />
              <span>Logout</span>
            </button>

            <div className="mt-auto rounded-lg border border-border-default bg-bg-page px-3 py-2.5">
              <p className="text-[10px] font-semibold uppercase tracking-wide text-text-muted">
                STATUS
              </p>
              <p className="mt-1 flex items-center gap-2 text-xs font-medium text-text-primary">
                <span className="h-2 w-2 rounded-full bg-success" />
                Model: Active (v2.4)
              </p>
            </div>
          </div>
        </div>
      </aside>

      <section className="min-w-0 flex-1 overflow-y-auto">{children}</section>
    </div>
  );
}
