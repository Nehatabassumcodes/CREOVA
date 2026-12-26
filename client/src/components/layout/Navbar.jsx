import { useState } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { Menu, X, ArrowRight, LayoutDashboard, LogOut, User } from 'lucide-react';
import { CreovaLogo } from '../brand/CreovaLogo';
import { Button } from '../ui/Button';
import { useAuth } from '../../context/AuthContext';
import { useToast } from '../../context/ToastContext';

const navLinks = [
  { to: '/', label: 'Home' },
  { to: '/explore', label: 'Explore' },
  { to: '/#features', label: 'Features', isAnchor: true },
  { to: '/#templates', label: 'Templates', isAnchor: true },
  { to: '/#why-creova', label: 'About', isAnchor: true },
];

export function Navbar() {
  const [open, setOpen] = useState(false);
  const { user, logout } = useAuth();
  const { notify } = useToast();
  const navigate = useNavigate();

  const handleLogout = async () => {
    try {
      await logout();
      notify('Signed out of CREOVA.');
      setOpen(false);
      navigate('/');
    } catch (err) {
      notify(err.message, 'error');
    }
  };

  return (
    <header className="sticky top-0 z-40 glass-nav">
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <CreovaLogo showTagline />

        <nav className="hidden lg:flex items-center gap-7" aria-label="Primary">
          {navLinks.map((item) =>
            item.isAnchor ? (
              <a
                key={item.label}
                href={item.to}
                className="text-sm font-medium text-creova-muted hover:text-creova-purple transition-colors"
              >
                {item.label}
              </a>
            ) : (
              <NavLink
                key={item.label}
                to={item.to}
                end={item.to === '/'}
                className={({ isActive }) =>
                  `text-sm font-medium transition-colors ${
                    isActive
                      ? 'text-creova-purple font-semibold'
                      : 'text-creova-muted hover:text-creova-ink'
                  }`
                }
              >
                {item.label}
              </NavLink>
            )
          )}
        </nav>

        <div className="hidden lg:flex items-center gap-3">
          {user ? (
            <>
              <Link to="/dashboard">
                <Button variant="secondary" size="sm">
                  <LayoutDashboard className="h-4 w-4" />
                  Dashboard
                </Button>
              </Link>
              <Link to="/settings">
                <Button variant="ghost" size="sm" aria-label="Account Settings">
                  <User className="h-4 w-4" />
                  {user.fullName?.split(' ')[0] || 'Account'}
                </Button>
              </Link>
              <Button variant="ghost" size="sm" onClick={handleLogout}>
                <LogOut className="h-4 w-4" />
              </Button>
            </>
          ) : (
            <>
              <Link to="/login">
                <Button variant="ghost" size="sm">
                  Login
                </Button>
              </Link>
              <Link to="/signup">
                <Button size="sm">
                  Get Started
                  <ArrowRight className="h-3.5 w-3.5" />
                </Button>
              </Link>
            </>
          )}
        </div>

        <button
          type="button"
          className="lg:hidden inline-flex h-10 w-10 items-center justify-center rounded-xl bg-white/80 border border-creova-border text-creova-ink"
          onClick={() => setOpen((v) => !v)}
          aria-label={open ? 'Close menu' : 'Open menu'}
          aria-expanded={open}
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {open && (
        <div className="lg:hidden border-t border-creova-border bg-white/95 backdrop-blur-xl px-4 pb-6 pt-3 space-y-2 shadow-glass">
          {navLinks.map((item) =>
            item.isAnchor ? (
              <a
                key={item.label}
                href={item.to}
                onClick={() => setOpen(false)}
                className="block rounded-xl px-3 py-2.5 text-sm font-medium text-creova-muted hover:bg-creova-lavender-soft/60 hover:text-creova-purple"
              >
                {item.label}
              </a>
            ) : (
              <NavLink
                key={item.label}
                to={item.to}
                onClick={() => setOpen(false)}
                className="block rounded-xl px-3 py-2.5 text-sm font-medium text-creova-muted hover:bg-creova-lavender-soft/60 hover:text-creova-purple"
              >
                {item.label}
              </NavLink>
            )
          )}

          <div className="pt-3 border-t border-creova-border flex flex-col gap-2">
            {user ? (
              <>
                <Link to="/dashboard" onClick={() => setOpen(false)}>
                  <Button variant="secondary" className="w-full">
                    <LayoutDashboard className="h-4 w-4" />
                    Dashboard
                  </Button>
                </Link>
                <Button variant="ghost" className="w-full" onClick={handleLogout}>
                  <LogOut className="h-4 w-4" />
                  Log Out
                </Button>
              </>
            ) : (
              <>
                <Link to="/login" onClick={() => setOpen(false)}>
                  <Button variant="secondary" className="w-full">
                    Login
                  </Button>
                </Link>
                <Link to="/signup" onClick={() => setOpen(false)}>
                  <Button className="w-full">
                    Get Started
                    <ArrowRight className="h-4 w-4" />
                  </Button>
                </Link>
              </>
            )}
          </div>
        </div>
      )}
    </header>
  );
}
