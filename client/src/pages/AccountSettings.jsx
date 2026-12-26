import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Save, Lock, Trash2 } from 'lucide-react';
import { api } from '../api/axios';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';
import { Card } from '../components/ui/Card';
import { Input } from '../components/ui/Input';
import { Button } from '../components/ui/Button';
import { PasswordInput } from '../components/auth/PasswordInput';

export default function AccountSettings() {
  const { user, checkSession, logout } = useAuth();
  const { notify } = useToast();
  const navigate = useNavigate();

  const [fullName, setFullName] = useState(user?.fullName || '');
  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [saving, setSaving] = useState(false);

  const handleUpdateAccount = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      await api.get('/auth/csrf');
      await api.put('/auth/account', { fullName });
      await checkSession();
      notify('Account details updated.');
    } catch (err) {
      notify(err.message, 'error');
    } finally {
      setSaving(false);
    }
  };

  const handleChangePassword = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      await api.get('/auth/csrf');
      const { data } = await api.put('/auth/password', { currentPassword, newPassword });
      setCurrentPassword('');
      setNewPassword('');
      notify(data.message);
    } catch (err) {
      notify(err.message, 'error');
    } finally {
      setSaving(false);
    }
  };

  const handleDeleteAccount = async () => {
    const confirmed = window.confirm('This permanently deletes your CREOVA account and all saved profiles. Continue?');
    if (!confirmed) return;
    try {
      await api.get('/auth/csrf');
      await api.delete('/auth/account');
      await logout();
      notify('Account deleted.');
      navigate('/');
    } catch (err) {
      notify(err.message, 'error');
    }
  };

  return (
    <div className="mx-auto max-w-3xl px-4 sm:px-6 py-10 space-y-6">
      <h1 className="text-3xl font-extrabold text-creova-ink">Account Settings</h1>

      <Card className="p-6 space-y-4">
        <h2 className="text-lg font-bold text-creova-ink">Profile Information</h2>
        <form onSubmit={handleUpdateAccount} className="space-y-4">
          <Input label="Full Name" value={fullName} onChange={(e) => setFullName(e.target.value)} required />
          <Input label="Email Address" value={user?.email || ''} disabled />
          <Button type="submit" disabled={saving}><Save className="h-4 w-4" /> Save Changes</Button>
        </form>
      </Card>

      <Card className="p-6 space-y-4">
        <h2 className="flex items-center gap-2 text-lg font-bold text-creova-ink">
          <Lock className="h-4 w-4 text-creova-purple" /> Change Password
        </h2>
        <form onSubmit={handleChangePassword} className="space-y-4">
          <PasswordInput label="Current Password" value={currentPassword} onChange={(e) => setCurrentPassword(e.target.value)} required />
          <PasswordInput label="New Password (8+ chars, 1 uppercase, 1 number)" value={newPassword} onChange={(e) => setNewPassword(e.target.value)} required />
          <Button type="submit" variant="secondary" disabled={saving}>Update Password</Button>
        </form>
      </Card>

      <Card className="p-6 space-y-3 border-rose-200 bg-rose-50/40">
        <h2 className="text-lg font-bold text-rose-700">Danger Zone</h2>
        <p className="text-xs text-rose-600">
          Deleting your account permanently removes your login credentials and every profile card stored under your account in MongoDB.
        </p>
        <Button variant="secondary" className="border-rose-300 text-rose-600 hover:bg-rose-100" onClick={handleDeleteAccount}>
          <Trash2 className="h-4 w-4" /> Delete Account
        </Button>
      </Card>
    </div>
  );
}
