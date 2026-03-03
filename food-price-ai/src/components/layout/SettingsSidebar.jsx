import { createElement } from 'react';
import { NavLink } from 'react-router-dom';
import { User, Shield } from 'lucide-react';

const settingsLinks = [
  { to: '/settings/profile', label: 'Profile', icon: User },
  { to: '/settings/security', label: 'Security', icon: Shield },
];

export default function SettingsSidebar() {
  return (
    <aside className="w-56 flex-shrink-0">
      <nav className="flex flex-col gap-1">
        {settingsLinks.map(({ to, label, icon }) => (
          <NavLink
            key={to}
            to={to}
            className={({ isActive }) =>
              `flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                isActive ? 'bg-primary-light text-primary-dark' : 'text-text-secondary hover:bg-gray-100'
              }`
            }
          >
            {createElement(icon, { size: 16 })}
            {label}
          </NavLink>
        ))}
      </nav>
    </aside>
  );
}
