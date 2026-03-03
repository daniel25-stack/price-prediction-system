import { useEffect, useRef, useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { User, Shield, LogOut } from 'lucide-react';
import Avatar from '../ui/Avatar';
import { useAuth } from '../../hooks/useAuth';

export default function ProfileDropdown() {
  const [isOpen, setIsOpen] = useState(false);
  const ref = useRef(null);
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  // Close on outside click
  useEffect(() => {
    function onMouseDown(e) {
      if (ref.current && !ref.current.contains(e.target)) {
        setIsOpen(false);
      }
    }
    document.addEventListener('mousedown', onMouseDown);
    return () => document.removeEventListener('mousedown', onMouseDown);
  }, []);

  function handleLogout() {
    logout();
    setIsOpen(false);
    navigate('/login');
  }

  const initials = user?.name
    ? user.name.split(' ').map((w) => w[0]).slice(0, 2).join('').toUpperCase()
    : 'AU';

  return (
    // ref wraps BOTH trigger and panel so clicking the avatar doesn't
    // count as "outside" and cause an immediate re-open.
    <div ref={ref} className="relative">

      {/* Trigger */}
      <button
        type="button"
        onClick={() => setIsOpen((v) => !v)}
        className="focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 rounded-full"
        aria-label="Open profile menu"
        aria-expanded={isOpen}
        aria-haspopup="true"
      >
        <Avatar initials={initials} size="sm" bordered={isOpen} />
      </button>

      {/* Panel */}
      {isOpen && (
        <div className="absolute right-0 top-[calc(100%+10px)] min-w-[220px] bg-white rounded-xl shadow-lg border border-border-default z-50 overflow-hidden">

          {/* User header */}
          <div className="px-4 py-3.5">
            <p className="text-sm font-bold text-text-primary truncate">
              {user?.name ?? 'Anonymous User'}
            </p>
            <p className="text-xs text-text-secondary mt-0.5 truncate">
              {user?.email ?? ''}
            </p>
          </div>

          <div className="border-t border-border-default" />

          {/* Nav items */}
          <div className="py-1">
            <Link
              to="/settings/profile"
              onClick={() => setIsOpen(false)}
              className="flex items-center gap-3 px-4 py-2.5 text-sm text-text-primary hover:bg-gray-50 transition-colors"
            >
              <User size={15} className="text-text-muted flex-shrink-0" />
              My Profile
            </Link>
            <Link
              to="/settings/security"
              onClick={() => setIsOpen(false)}
              className="flex items-center gap-3 px-4 py-2.5 text-sm text-text-primary hover:bg-gray-50 transition-colors"
            >
              <Shield size={15} className="text-text-muted flex-shrink-0" />
              Security Settings
            </Link>
          </div>

          <div className="border-t border-border-default" />

          {/* Logout */}
          <div className="py-1">
            <button
              type="button"
              onClick={handleLogout}
              className="w-full flex items-center gap-3 px-4 py-2.5 text-sm text-danger hover:bg-danger/5 transition-colors"
            >
              <LogOut size={15} className="flex-shrink-0" />
              Logout
            </button>
          </div>

        </div>
      )}
    </div>
  );
}
