import { Link } from 'react-router-dom';
import { PromptbookLogo } from '@/components/illustrations/Logo';
import { Button } from '@/components/ui/Button';
import { useAuth } from '@/hooks/useAuth';

export function Navbar() {
  const { user } = useAuth();

  return (
    <nav className="fixed top-0 inset-x-0 z-40 border-b border-pb-border bg-pb-bg/80 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3">
        <Link to="/" aria-label="Promptbook home">
          <PromptbookLogo size="sm" variant="full" />
        </Link>

        <div className="flex items-center gap-3">
          <Link to="/pricing" className="text-sm text-pb-muted hover:text-pb-body transition-colors hidden sm:block">
            Pricing
          </Link>
          {user ? (
            <Link to="/app">
              <Button size="sm" variant="primary">Open Library</Button>
            </Link>
          ) : (
            <>
              <Link to="/signin">
                <Button size="sm" variant="ghost">Sign in</Button>
              </Link>
              <Link to="/signup">
                <Button size="sm" variant="primary">Get started free</Button>
              </Link>
            </>
          )}
        </div>
      </div>
    </nav>
  );
}
