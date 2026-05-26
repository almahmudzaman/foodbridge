import { useApp } from '../context/AppContext';
import { Button, LogoIcon } from './UI';

const navItems = {
  admin: [
    { id: 'dashboard', label: 'Dashboard',   icon: '🏠' },
    { id: 'donations', label: 'All Donations', icon: '📦' },
    { id: 'employees', label: 'Employees',   icon: '👥' },
    { id: 'restaurants', label: 'Restaurants', icon: '🏪' },
  ],
  restaurant: [
    { id: 'dashboard', label: 'Dashboard',        icon: '🏠' },
    { id: 'donations', label: 'My Donations',     icon: '📦' },
    { id: 'new-donation', label: 'New Donation',  icon: '➕' },
  ],
  employee: [
    { id: 'dashboard',  label: 'Dashboard',        icon: '🏠' },
    { id: 'tasks',      label: 'My Tasks',         icon: '✅' },
    { id: 'completed',  label: 'Completed',        icon: '🎉' },
  ],
};

export default function Sidebar({ activePage, onNavigate, isOpen, onClose }) {
  const { currentUser, logout } = useApp();
  const items = navItems[currentUser?.role] ?? [];

  const initials = currentUser?.name
    ?.split(' ')
    .map(w => w[0])
    .join('')
    .toUpperCase()
    .slice(0, 2) ?? 'U';

  return (
    <>
      {/* Mobile overlay */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-40 md:hidden"
          onClick={onClose}
        />
      )}

      {/* Sidebar */}
      <aside
        className={`
          fixed left-0 top-0 h-screen w-64 bg-slate-900/95 border-r border-slate-700/50
          backdrop-blur-xl flex flex-col z-50 transition-transform duration-300
          ${isOpen ? 'translate-x-0' : '-translate-x-full md:translate-x-0'}
        `}
      >
        {/* Brand */}
        <div className="p-6 border-b border-slate-700/50">
          <div className="flex items-center gap-3">
            <LogoIcon />
            <span className="font-bold text-lg">FoodBridge</span>
          </div>
        </div>

        {/* Nav */}
        <nav className="flex-1 p-4 space-y-1 overflow-y-auto">
          {items.map(item => (
            <button
              key={item.id}
              onClick={() => { onNavigate(item.id); onClose(); }}
              className={`
                w-full flex items-center gap-2.5 px-4 py-3 rounded-[10px] font-medium
                transition-all duration-200 text-left text-sm
                ${activePage === item.id
                  ? 'bg-[rgba(16,185,129,0.1)] text-[var(--accent)]'
                  : 'text-[var(--fg-muted)] hover:bg-[var(--card)] hover:text-[var(--fg)]'}
              `}
            >
              <span>{item.icon}</span>
              {item.label}
            </button>
          ))}
        </nav>

        {/* User footer */}
        <div className="p-4 border-t border-slate-700/50">
          <div className="flex items-center gap-3 mb-4 px-2">
            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-slate-600 to-slate-700 flex items-center justify-center text-sm font-semibold flex-shrink-0">
              {initials}
            </div>
            <div className="flex-1 min-w-0">
              <p className="font-medium text-sm truncate">{currentUser?.name}</p>
              <p className="text-xs text-slate-400 capitalize">{currentUser?.role}</p>
            </div>
          </div>
          <Button variant="secondary" className="w-full text-sm" onClick={logout}>
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
            </svg>
            Sign Out
          </Button>
        </div>
      </aside>
    </>
  );
}
