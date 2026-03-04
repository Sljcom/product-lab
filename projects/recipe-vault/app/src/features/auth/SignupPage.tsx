import { useState, useCallback } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { UserPlus, Mail, Lock, Chrome } from 'lucide-react';
import { RecipeVaultLogo } from '@/components/icons/RecipeVaultLogo';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';

export function SignupPage() {
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [error, setError] = useState<string | null>(null);

  const handleSignUp = useCallback(
    (e: React.FormEvent) => {
      e.preventDefault();
      setError(null);

      if (password !== confirmPassword) {
        setError('Passwords do not match');
        return;
      }

      if (password.length < 8) {
        setError('Password must be at least 8 characters');
        return;
      }

      // Auth not fully wired yet -- just redirect to recipes
      navigate('/recipes');
    },
    [navigate, password, confirmPassword]
  );

  const handleGoogle = useCallback(() => {
    // Auth not fully wired yet -- just redirect to recipes
    navigate('/recipes');
  }, [navigate]);

  return (
    <div className="min-h-screen bg-brand-bg flex items-center justify-center px-4">
      <div className="w-full max-w-sm space-y-8">
        {/* Logo */}
        <div className="flex justify-center">
          <Link to="/">
            <RecipeVaultLogo />
          </Link>
        </div>

        {/* Header */}
        <div className="text-center">
          <h1 className="text-2xl font-serif font-bold text-brand-text mb-1">
            Create your account
          </h1>
          <p className="text-sm text-brand-text-secondary">
            Start saving your recipes in the cloud
          </p>
        </div>

        {/* Form */}
        <form onSubmit={handleSignUp} className="space-y-4">
          <div className="relative">
            <Mail
              size={16}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-brand-text-muted pointer-events-none"
            />
            <Input
              type="email"
              placeholder="Email address"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="pl-9"
              autoComplete="email"
              required
            />
          </div>
          <div className="relative">
            <Lock
              size={16}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-brand-text-muted pointer-events-none"
            />
            <Input
              type="password"
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="pl-9"
              autoComplete="new-password"
              required
            />
          </div>
          <div className="relative">
            <Lock
              size={16}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-brand-text-muted pointer-events-none"
            />
            <Input
              type="password"
              placeholder="Confirm password"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              className="pl-9"
              autoComplete="new-password"
              required
            />
          </div>

          {error && (
            <p className="text-sm text-red-600 text-center">{error}</p>
          )}

          <Button type="submit" className="w-full">
            <UserPlus size={16} />
            Create Account
          </Button>
        </form>

        {/* Divider */}
        <div className="flex items-center gap-3">
          <hr className="flex-1 border-brand-border" />
          <span className="text-xs text-brand-text-muted">or</span>
          <hr className="flex-1 border-brand-border" />
        </div>

        {/* Google */}
        <Button variant="secondary" className="w-full" onClick={handleGoogle}>
          <Chrome size={16} />
          Continue with Google
        </Button>

        {/* Links */}
        <div className="text-center space-y-3 text-sm">
          <p className="text-brand-text-secondary">
            Already have an account?{' '}
            <Link
              to="/auth/login"
              className="text-brand-accent hover:text-brand-accent-hover font-medium transition-colors"
            >
              Sign in
            </Link>
          </p>
          <Link
            to="/recipes"
            className="block text-brand-text-muted hover:text-brand-text-secondary transition-colors"
          >
            Continue as Guest
          </Link>
        </div>
      </div>
    </div>
  );
}
