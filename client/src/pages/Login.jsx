import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { AuthShell } from '../components/auth/AuthShell';
import { Input } from '../components/ui/Input';
import { PasswordInput } from '../components/auth/PasswordInput';
import { Button } from '../components/ui/Button';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';

const schema = z.object({
  email: z.string().email('Enter a valid email address'),
  password: z.string().min(1, 'Password is required'),
  rememberMe: z.boolean().optional(),
});

export default function Login() {
  const { login } = useAuth();
  const { notify } = useToast();
  const navigate = useNavigate();
  const location = useLocation();
  const from = location.state?.from?.pathname || '/dashboard';

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm({ resolver: zodResolver(schema), defaultValues: { rememberMe: false } });

  const onSubmit = async (values) => {
    try {
      await login(values);
      notify('Welcome back to CREOVA!');
      navigate(from, { replace: true });
    } catch (err) {
      notify(err.message, 'error');
    }
  };

  return (
    <AuthShell
      title="Welcome back"
      subtitle="Log in to manage, customize, and share your profile cards."
    >
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4" noValidate>
        <Input label="Email Address" type="email" placeholder="you@example.com" error={errors.email?.message} {...register('email')} />
        <PasswordInput label="Password" placeholder="Enter your password" error={errors.password?.message} {...register('password')} />

        <div className="flex items-center justify-between text-xs pt-1">
          <label className="flex items-center gap-2 text-creova-muted cursor-pointer">
            <input type="checkbox" className="h-4 w-4 rounded border-creova-border accent-creova-purple" {...register('rememberMe')} />
            Remember me for 30 days
          </label>
          <Link to="/forgot-password" className="font-semibold text-creova-purple hover:underline">
            Forgot password?
          </Link>
        </div>

        <Button type="submit" size="lg" className="w-full" disabled={isSubmitting}>
          {isSubmitting ? 'Signing in...' : 'Log In'}
        </Button>

        <p className="text-center text-sm text-creova-muted pt-2">
          New to CREOVA?{' '}
          <Link to="/signup" className="font-semibold text-creova-purple hover:underline">
            Create an account
          </Link>
        </p>
      </form>
    </AuthShell>
  );
}
