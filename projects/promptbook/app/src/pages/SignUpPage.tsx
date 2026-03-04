import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { UserPlus } from 'lucide-react';
import { PromptbookLogo } from '@/components/illustrations/Logo';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { supabase, isSupabaseConfigured } from '@/lib/supabase';
import { localPrompts } from '@/lib/storage';
import { useToast } from '@/components/ui/Toast';

export function SignUpPage() {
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

    const { data, error } = await supabase.auth.signUp({ email, password });
    if (error) {
      showToast(error.message, 'error');
      setLoading(false);
      return;
    }

    // Migrate local prompts to cloud
    if (data.user) {
      const locals = localPrompts.getAll();
      if (locals.length > 0) {
        const inserts = locals.map((p) => ({
          user_id: data.user!.id,
          title: p.title,
          body: p.body,
          description: p.description ?? null,
          ai_model: p.ai_model ?? null,
          is_public: false,
        }));
        await supabase.from('prompts').insert(inserts);
        // Clear localStorage after migration
        localStorage.removeItem('pb_prompts');
        showToast(`Account created — ${locals.length} local prompt${locals.length !== 1 ? 's' : ''} migrated to cloud.`);
      } else {
        showToast('Account created! Welcome to Promptbook.');
      }
    }

    setLoading(false);
    navigate('/app');
  }

  return (
    <div className="min-h-screen bg-pb-bg flex flex-col items-center justify-center px-4">
      <div className="w-full max-w-sm">
        <div className="text-center mb-8">
          <Link to="/">
            <PromptbookLogo size="md" variant="full" />
          </Link>
          <h1 className="font-heading text-2xl font-bold text-pb-heading mt-6">Create your library</h1>
          <p className="text-pb-muted text-sm mt-1">Free forever for up to 50 prompts</p>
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
            placeholder="At least 8 characters"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            minLength={8}
            required
          />
          <Button type="submit" className="w-full" size="lg" disabled={loading}>
            <UserPlus size={16} />
            {loading ? 'Creating account...' : 'Create free account'}
          </Button>
        </form>

        <p className="text-center text-xs text-pb-muted mt-4">
          By signing up you agree to our{' '}
          <Link to="/privacy" className="text-pb-violet-light hover:underline">Privacy Policy</Link>.
        </p>

        <p className="text-center text-sm text-pb-muted mt-4">
          Already have an account?{' '}
          <Link to="/signin" className="text-pb-violet-light hover:text-pb-violet transition-colors">
            Sign in
          </Link>
        </p>
      </div>
    </div>
  );
}
