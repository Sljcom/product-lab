import Link from 'next/link';
import { Logo } from '@/illustrations/Logo';
import { LoginForm } from '@/features/auth/LoginForm';

export const metadata = {
  title: 'Sign in — QuitBuddy',
};

export default function LoginPage() {
  return (
    <div className="min-h-screen bg-[#FAF7F2] flex flex-col items-center justify-center px-4 py-12">
      <div className="w-full max-w-sm">
        <div className="flex justify-center mb-8">
          <Link href="/">
            <Logo size="lg" />
          </Link>
        </div>

        <div className="bg-white rounded-2xl border border-[#E8E4DE] shadow-sm p-6">
          <h1
            className="text-xl font-medium text-[#2D3142] mb-1"
            style={{ fontFamily: 'Fraunces, serif' }}
          >
            Welcome back
          </h1>
          <p className="text-sm text-[#7A7F88] mb-6">
            Pick up where you left off.
          </p>

          <LoginForm />

          <p className="text-sm text-center text-[#7A7F88] mt-6">
            No account yet?{' '}
            <Link href="/signup" className="text-[#4A7C59] font-medium hover:underline">
              Sign up free
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
