import { Link, useNavigate } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { AuthShell } from '../components/auth/AuthShell';
import { Input } from '../components/ui/Input';
import { PasswordInput, PasswordStrength } from '../components/auth/PasswordInput';
import { Button } from '../components/ui/Button';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';

const schema = z
  .object({
    fullName: z.string().min(2, 'Enter your full name'),
    email: z.string().email('Enter a valid email address'),
    password: z
      .string()
      .min(8, 'Minimum 8 characters')
      .regex(/[A-Z]/, 'Include at least one uppercase letter')
      .regex(/[0-9]/, 'Include at least one number'),
    confirmPassword: z.string(),
    acceptTerms: z.literal(true, {
      errorMap: () => ({ message: 'Please accept the terms & conditions' }),
    }),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: 'Passwords do not match',
    path: ['confirmPassword'],
  });

export default function SignUp() {
  const { register: registerUser } = useAuth();
  const { notify } = useToast();
  const navigate = useNavigate();

  const {
    register,
    handleSubmit,
    watch,
    formState: { errors, isSubmitting },
  } = useForm({ resolver: zodResolver(schema), defaultValues: { acceptTerms: false } });

  const passwordValue = watch('password', '');

  const onSubmit = async (values) => {
    try {
      await registerUser({
        fullName: values.fullName,
        email: values.email,
        password: values.password,
        acceptTerms: values.acceptTerms,
      });
      notify('Welcome to CREOVA! Your account is ready.');
      navigate('/dashboard');
    } catch (err) {
      notify(err.message, 'error');
    }
  };

  return (
    <AuthShell
      title="Create your account"
      subtitle="Start building your dreamy pastel digital profile card in seconds."
    >
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4" noValidate>
        <Input label="Full Name" placeholder="Aria Chen" error={errors.fullName?.message} {...register('fullName')} />
        <Input label="Email Address" type="email" placeholder="aria@example.com" error={errors.email?.message} {...register('email')} />
        <div className="space-y-2">
          <PasswordInput label="Password" placeholder="Create a strong password" error={errors.password?.message} {...register('password')} />
          <PasswordStrength password={passwordValue} />
        </div>
        <PasswordInput label="Confirm Password" placeholder="Re-enter your password" error={errors.confirmPassword?.message} {...register('confirmPassword')} />

        <label className="flex items-start gap-2.5 text-xs text-creova-muted cursor-pointer pt-1">
          <input type="checkbox" className="mt-0.5 h-4 w-4 rounded border-creova-border accent-creova-purple" {...register('acceptTerms')} />
          <span>
            I agree to CREOVA’s <span className="font-semibold text-creova-ink">Terms of Service</span> and{' '}
            <span className="font-semibold text-creova-ink">Privacy Policy</span>.
          </span>
        </label>
        {errors.acceptTerms && <p className="text-xs font-medium text-rose-500">{errors.acceptTerms.message}</p>}

        <Button type="submit" size="lg" className="w-full" disabled={isSubmitting}>
          {isSubmitting ? 'Creating Account...' : 'Create Account'}
        </Button>

        <p className="text-center text-sm text-creova-muted pt-2">
          Already have an account?{' '}
          <Link to="/login" className="font-semibold text-creova-purple hover:underline">Log in</Link>
        </p>
      </form>
    </AuthShell>
  );
}
