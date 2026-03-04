import { AuthForm } from '@/features/auth/auth-form';
import Link from 'next/link';

export const metadata = { title: 'Sign Up' };

export default function SignupPage() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-slate-50 px-4">
      <Link href="/" className="mb-8 text-2xl font-bold text-emerald-600">DebtFree</Link>
      <AuthForm mode="signup" />
    </div>
  );
}
