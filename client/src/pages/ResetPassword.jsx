import { useNavigate, useParams } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { api } from '../api/axios';
import { AuthShell } from '../components/auth/AuthShell';
import { PasswordInput, PasswordStrength } from '../components/auth/PasswordInput';
import { Button } from '../components/ui/Button';
import { useToast } from '../context/ToastContext';

const resetSchema = z
  .object({
    password: z
      .string()
      .min(8, 'Minimum 8 characters')
      .regex(/[A-Z]/, 'Include at least one uppercase letter')
      .regex(/[0-9]/, 'Include at least one number'),
    confirmPassword: z.string(),
  })
  .refine((d) => d.password === d.confirmPassword, {
    message: 'Passwords do not match',
    path: ['confirmPassword'],
  });

export default function ResetPassword() {
  const { token } = useParams();
  const navigate = useNavigate();
  const { notify } = useToast();
  const {
    register,
    handleSubmit,
    watch,
    formState: { errors, isSubmitting },
  } = useForm({ resolver: zodResolver(resetSchema) });

  const onSubmit = async (values) => {
    try {
      await api.get('/auth/csrf');
      const { data } = await api.post('/auth/reset-password', {
        token,
        password: values.password,
      });
      notify(data.message);
      navigate('/login');
    } catch (err) {
      notify(err.message, 'error');
    }
  };

  return (
    <AuthShell
      title="Set a new password"
      subtitle="Choose a strong password to secure your CREOVA account."
    >
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4" noValidate>
        <div className="space-y-2">
          <PasswordInput label="New Password" placeholder="Create a new password" error={errors.password?.message} {...register('password')} />
          <PasswordStrength password={watch('password', '')} />
        </div>
        <PasswordInput label="Confirm New Password" placeholder="Re-enter your new password" error={errors.confirmPassword?.message} {...register('confirmPassword')} />
        <Button type="submit" size="lg" className="w-full" disabled={isSubmitting}>
          {isSubmitting ? 'Resetting...' : 'Reset Password'}
        </Button>
      </form>
    </AuthShell>
  );
}
