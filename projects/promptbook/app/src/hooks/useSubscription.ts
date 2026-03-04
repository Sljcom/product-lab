import { useAuth } from './useAuth';
import { localPrompts, MAX_FREE_PROMPT_COUNT } from '@/lib/storage';

export function useSubscription() {
  const { user, profile } = useAuth();

  const tier = profile?.subscription_tier ?? 'free';
  const isAuthenticated = !!user;
  const isPro = tier === 'pro';

  const promptCount = isAuthenticated
    ? (profile?.prompt_count ?? 0)
    : localPrompts.count();

  const isAtLimit = !isPro && promptCount >= MAX_FREE_PROMPT_COUNT;
  const remainingFree = Math.max(0, MAX_FREE_PROMPT_COUNT - promptCount);

  return { tier, isPro, isAtLimit, promptCount, remainingFree };
}
