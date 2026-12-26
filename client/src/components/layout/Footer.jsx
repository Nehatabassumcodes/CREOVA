import { Link } from 'react-router-dom';
import { CreovaLogo } from '../brand/CreovaLogo';

export function Footer() {
  return (
    <footer className="mt-16 border-t border-creova-border bg-white/50 backdrop-blur-md">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
        <div className="space-y-3">
          <CreovaLogo showTagline />
          <p className="text-xs text-creova-muted leading-relaxed">
            Create. Express. Stand Out. Digital identity & profile card studio built for Workora Virtual.
          </p>
        </div>
        <div>
          <h4 className="text-sm font-bold text-creova-ink mb-3">Product</h4>
          <ul className="space-y-2 text-xs text-creova-muted">
            <li><a href="/#features" className="hover:text-creova-purple">Features</a></li>
            <li><a href="/#templates" className="hover:text-creova-purple">Templates</a></li>
            <li><Link to="/explore" className="hover:text-creova-purple">Explore Profiles</Link></li>
          </ul>
        </div>
        <div>
          <h4 className="text-sm font-bold text-creova-ink mb-3">Studio</h4>
          <ul className="space-y-2 text-xs text-creova-muted">
            <li><Link to="/create" className="hover:text-creova-purple">Create Profile</Link></li>
            <li><Link to="/dashboard" className="hover:text-creova-purple">Dashboard</Link></li>
            <li><Link to="/settings" className="hover:text-creova-purple">Account Settings</Link></li>
          </ul>
        </div>
        <div>
          <h4 className="text-sm font-bold text-creova-ink mb-3">Account</h4>
          <ul className="space-y-2 text-xs text-creova-muted">
            <li><Link to="/login" className="hover:text-creova-purple">Login</Link></li>
            <li><Link to="/signup" className="hover:text-creova-purple">Get Started</Link></li>
            <li><Link to="/forgot-password" className="hover:text-creova-purple">Forgot Password</Link></li>
          </ul>
        </div>
      </div>
      <div className="border-t border-creova-border py-5 text-center text-xs font-medium text-creova-muted">
        © {new Date().getFullYear()} CREOVA · Workora Virtual Internship Project
      </div>
    </footer>
  );
}
