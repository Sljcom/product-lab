import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { supabase } from '@/lib/supabase'
import { useAuthStore } from '@/stores/useAuthStore'
import App from './App'
import './index.css'

// Initialize auth listener
supabase.auth.onAuthStateChange(async (event, session) => {
  const store = useAuthStore.getState()
  store.setSession(session)
  store.setUser(session?.user ?? null)

  if (session?.user) {
    const { data: profile } = await supabase
      .from('profiles')
      .select('*')
      .eq('id', session.user.id)
      .single()

    if (profile) {
      store.setProfile(profile)
    } else if (event === 'SIGNED_IN') {
      const fullName =
        session.user.user_metadata?.full_name ??
        session.user.email?.split('@')[0] ??
        'User'
      const { data: newProfile } = await supabase
        .from('profiles')
        .insert({ id: session.user.id, full_name: fullName })
        .select()
        .single()
      if (newProfile) {
        store.setProfile(newProfile)
      }
    }
  } else {
    store.setProfile(null)
  }

  store.setLoading(false)
})

// Check for existing session on load
supabase.auth.getSession().then(({ data: { session } }) => {
  const store = useAuthStore.getState()
  store.setSession(session)
  store.setUser(session?.user ?? null)
  if (!session) {
    store.setLoading(false)
  }
})

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
