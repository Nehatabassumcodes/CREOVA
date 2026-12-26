import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { api } from '../api/axios';
import { AuthShell } from '../components/auth/AuthShell';
import { Input } from '../components/ui/Input';
import { Button } from '../components/ui/Button';
import { useToast } from '../context/ToastContext';

const forgotSchema = z.object({
  email: z.string().email('Enter a valid email address'),
});

export default function ForgotPassword() {
  const { notify } = useToast();
  const [sent, setSent] = useState(false);
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm({ resolver: zodResolver(forgotSchema) });

  const onSubmit = async (values) => {
    try {
      await api.get('/auth/csrf');
      const { data } = await api.post('/auth/forgot-password', values);
      setSent(true);
      notify(data.message);
    } catch (err) {
      notify(err.message, 'error');
    }
  };

  return (
    <AuthShell
      title="Forgot password?"
      subtitle="Enter your email and we’ll send you a secure reset link."
    >
      {sent ? (
        <div className="space-y-4 text-center py-4">
          <p className="text-sm text-creova-muted">
            If that email is registered, check your inbox (or server console in development mode) for the reset link.
          </p>
          <Link to="/login">
            <Button variant="secondary" className="w-full">Back to Login</Button>
          </Link>
        </div>
      ) : (
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4" noValidate>
          <Input label="Email Address" type="email" placeholder="you@example.com" error={errors.email?.message} {...register('email')} />
          <Button type="submit" size="lg" className="w-full" disabled={isSubmitting}>
            {isSubmitting ? 'Sending Link...' : 'Send Reset Link'}
          </Button>
          <p className="text-center text-sm text-creova-muted pt-2">
            Remembered it?{' '}
            <Link to="/login" className="font-semibold text-creova-purple hover:underline">Back to Login</Link>
          </p>
        </form>
      )}
    </AuthShell>
  );
}
