import { NavLink, Outlet, Link } from 'react-router-dom';
import { LayoutDashboard, Inbox, LogOut, ExternalLink } from 'lucide-react';
import { cn } from '../../lib/utils';

const navItems = [
  { to: '/admin', icon: <LayoutDashboard size={18} />, label: 'Dashboard', end: true },
  { to: '/admin/dinosaurs', icon: <span className="text-base leading-none">🦖</span>, label: 'Dinosaurs' },
  { to: '/admin/inquiries', icon: <Inbox size={18} />, label: 'Inquiries' },
];

export function AdminLayout() {
  return (
    <div className="flex min-h-screen bg-bg-page">
      {/* Sidebar */}
      <aside className="w-60 flex-shrink-0 bg-white border-r border-gray-100 flex flex-col">
        <div className="p-5 border-b border-gray-100">
          <Link to="/" className="flex items-center gap-2">
            <span className="text-2xl">🦖</span>
            <span className="font-extrabold text-primary text-lg">DinoRental</span>
          </Link>
          <p className="text-xs text-gray-400 mt-0.5">Admin Panel</p>
        </div>

        <nav className="flex-1 p-4 space-y-1">
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.end}
              className={({ isActive }) =>
                cn(
                  'flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-colors',
                  isActive
                    ? 'bg-primary-light text-primary'
                    : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'
                )
              }
            >
              {item.icon}
              {item.label}
            </NavLink>
          ))}
        </nav>

        <div className="p-4 border-t border-gray-100 space-y-1">
          <Link
            to="/"
            className="flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium text-gray-600 hover:bg-gray-50 transition-colors"
          >
            <ExternalLink size={18} />
            View Site
          </Link>
          <Link
            to="/login"
            className="flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium text-red-500 hover:bg-red-50 transition-colors"
          >
            <LogOut size={18} />
            Sign Out
          </Link>
        </div>
      </aside>

      {/* Main */}
      <main className="flex-1 p-8 min-w-0 overflow-y-auto">
        <Outlet />
      </main>
    </div>
  );
}
