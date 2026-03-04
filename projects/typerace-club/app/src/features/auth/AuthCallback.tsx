import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { supabase } from '@/lib/supabase';

export function AuthCallback() {
  const navigate = useNavigate();

  useEffect(() => {
    supabase.auth.getSession().then(({ data }) => {
      if (data.session) {
        navigate('/daily');
      } else {
        navigate('/auth/signin');
      }
    });
  }, [navigate]);

  return (
    <div className="flex items-center justify-center min-h-[50vh]">
      <div className="text-center space-y-3">
        <div className="w-8 h-8 border-2 border-race-gold border-t-transparent rounded-full animate-spin mx-auto" />
        <p className="text-sm text-fog font-sans">Signing you in...</p>
      </div>
    </div>
  );
}
