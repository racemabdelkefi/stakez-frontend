import { useState } from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { LogOut, Menu, X, MapPin, Home } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { NAV } from '../../lib/nav';
import { ROLE_META, ASSET } from '../../lib/constants';
import type { ReactNode } from 'react';

export function PortalLayout({ children }: { children: ReactNode }) {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [open, setOpen] = useState(false);
  if (!user) return null;

  const items = NAV[user.role];
  const meta = ROLE_META[user.role];

  function doLogout() {
    logout();
    navigate('/');
  }

  const sidebar = (
    <div className="flex h-full flex-col">
      <div className="flex items-center gap-2.5 px-6 py-5">
        <img src={ASSET.logo} alt="" className="h-8 w-8" />
        <span className="font-display text-xl font-extrabold text-cream-50">
          Steak<span className="text-steak-500">z</span>
        </span>
      </div>

      <nav className="flex-1 space-y-1 px-3 py-4">
        {items.map((item) => (
          <NavLink
            key={item.to}
            to={item.to}
            end={item.end}
            onClick={() => setOpen(false)}
            className={({ isActive }) =>
              `flex items-center gap-3 rounded-xl px-3.5 py-2.5 text-sm font-medium transition-colors ${
                isActive
                  ? 'bg-steak-600 text-white shadow-lg shadow-steak-600/25'
                  : 'text-cream-100/70 hover:bg-char-800 hover:text-cream-50'
              }`
            }
          >
            <item.icon size={18} />
            {item.label}
          </NavLink>
        ))}
      </nav>

      <div className="border-t border-char-800 p-3">
        <NavLink
          to="/"
          className="flex items-center gap-3 rounded-xl px-3.5 py-2.5 text-sm font-medium text-cream-100/70 transition-colors hover:bg-char-800 hover:text-cream-50"
        >
          <Home size={18} /> Back to site
        </NavLink>
        <button
          onClick={doLogout}
          className="flex w-full items-center gap-3 rounded-xl px-3.5 py-2.5 text-sm font-medium text-cream-100/70 transition-colors hover:bg-steak-600/20 hover:text-steak-400"
        >
          <LogOut size={18} /> Log out
        </button>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-cream-100">
      {/* Desktop sidebar */}
      <aside className="fixed inset-y-0 left-0 hidden w-64 bg-char-900 lg:block">{sidebar}</aside>

      {/* Mobile drawer */}
      {open && (
        <>
          <div className="fixed inset-0 z-40 bg-char-950/50 lg:hidden" onClick={() => setOpen(false)} />
          <aside className="fixed inset-y-0 left-0 z-50 w-64 bg-char-900 lg:hidden">{sidebar}</aside>
        </>
      )}

      <div className="lg:pl-64">
        {/* Topbar */}
        <header className="sticky top-0 z-30 flex items-center justify-between border-b border-char-900/8 bg-cream-50/90 px-5 py-3.5 backdrop-blur-lg">
          <div className="flex items-center gap-3">
            <button className="lg:hidden" onClick={() => setOpen(true)} aria-label="Open menu">
              {open ? <X /> : <Menu />}
            </button>
            <div>
              <p className="font-display text-lg font-semibold leading-tight text-char-900">{user.name}</p>
              <p className="text-xs text-char-500">{meta.label}</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            {user.branchId !== null ? (
              <span className="inline-flex items-center gap-1.5 rounded-full bg-gold-500/15 px-3 py-1.5 text-xs font-semibold text-gold-700">
                <MapPin size={13} /> Branch #{user.branchId}
              </span>
            ) : (
              <span className="inline-flex items-center gap-1.5 rounded-full bg-char-900/8 px-3 py-1.5 text-xs font-semibold text-char-700">
                Chain-wide
              </span>
            )}
          </div>
        </header>

        <main className="mx-auto max-w-6xl p-5 sm:p-8">{children}</main>
      </div>
    </div>
  );
}
