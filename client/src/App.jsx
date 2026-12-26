import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';
import { Layers } from 'lucide-react';
import { AppLayout } from './components/layout/AppLayout';
import { ProtectedRoute } from './routes/ProtectedRoute';
import Home from './pages/Home';
import Login from './pages/Login';
import SignUp from './pages/SignUp';
import ForgotPassword from './pages/ForgotPassword';
import ResetPassword from './pages/ResetPassword';
import CreateProfile from './pages/CreateProfile';
import CustomizeProfile from './pages/CustomizeProfile';
import Dashboard from './pages/Dashboard';
import ExploreProfiles from './pages/ExploreProfiles';
import PublicProfile from './pages/PublicProfile';
import ShareProfile from './pages/ShareProfile';
import AccountSettings from './pages/AccountSettings';
import { EmptyState } from './components/ui/EmptyState';
import { Button } from './components/ui/Button';

function NotFound() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-16">
      <EmptyState
        icon={Layers}
        title="404 — Page Not Found"
        description="This corner of the CREOVA universe doesn’t exist."
        action={<Link to="/"><Button variant="secondary" size="sm">Back to Home</Button></Link>}
      />
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<AppLayout />}>
          <Route path="/" element={<Home />} />
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<SignUp />} />
          <Route path="/forgot-password" element={<ForgotPassword />} />
          <Route path="/reset-password/:token" element={<ResetPassword />} />

          <Route path="/explore" element={<ExploreProfiles />} />
          <Route path="/profile/:slug" element={<PublicProfile />} />
          <Route path="/u/:username" element={<PublicProfile />} />

          <Route path="/create" element={<ProtectedRoute><CreateProfile /></ProtectedRoute>} />
          <Route path="/dashboard" element={<ProtectedRoute><Dashboard /></ProtectedRoute>} />
          <Route path="/customize/:id" element={<ProtectedRoute><CustomizeProfile /></ProtectedRoute>} />
          <Route path="/share/:id" element={<ProtectedRoute><ShareProfile /></ProtectedRoute>} />
          <Route path="/settings" element={<ProtectedRoute><AccountSettings /></ProtectedRoute>} />

          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
