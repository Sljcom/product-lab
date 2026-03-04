import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { LogIn } from 'lucide-react';
import { PromptbookLogo } from '@/components/illustrations/Logo';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { supabase, isSupabaseConfigured } from '@/lib/supabase';
import { useToast } from '@/components/ui/Toast';

export function SignInPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const { show: showToast } = useToast();

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!isSupabaseConfigured || !supabase) {
      showToast('Auth not configured. Run Supabase locally.', 'error');
      return;
    }
    setLoading(true);
    const { error } = await supabase.auth.signInWithPassword({ email, password });
    setLoading(false);
    if (error) {
      showToast(error.message, 'error');
    } else {
      navigate('/app');
    }
  }

  return (
    <div className="min-h-screen bg-pb-bg flex flex-col items-center justify-center px-4">
      <div className="w-full max-w-sm">
        <div className="text-center mb-8">
          <Link to="/">
            <PromptbookLogo size="md" variant="full" />
          </Link>
          <h1 className="font-heading text-2xl font-bold text-pb-heading mt-6">Welcome back</h1>
          <p className="text-pb-muted text-sm mt-1">Sign in to access your prompt library</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <Input
            label="Email"
            type="email"
            placeholder="you@example.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
          <Input
            label="Password"
            type="password"
            placeholder="Your password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
          <Button type="submit" className="w-full" size="lg" disabled={loading}>
            <LogIn size={16} />
            {loading ? 'Signing in...' : 'Sign in'}
          </Button>
        </form>

        <p className="text-center text-sm text-pb-muted mt-6">
          No account?{' '}
          <Link to="/signup" className="text-pb-violet-light hover:text-pb-violet transition-colors">
            Sign up free
          </Link>
        </p>

        {!isSupabaseConfigured && (
          <div className="mt-4 rounded-lg border border-pb-warning/30 bg-pb-warning/5 px-4 py-3 text-xs text-pb-warning text-center">
            Supabase not configured. Start with <code>supabase start</code> and set env vars.
          </div>
        )}
      </div>
    </div>
  );
}
