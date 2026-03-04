'use client';

import { useState } from 'react';

// DevToolsPanel renders null in production.
// Mount in root layout for local dev convenience.
export function DevToolsPanel() {
  const [open, setOpen] = useState(false);

  if (process.env.NODE_ENV === 'production') return null;

  return (
    <div
      style={{
        position: 'fixed',
        bottom: 80,
        right: 16,
        zIndex: 9999,
        fontFamily: 'monospace',
        fontSize: 12,
      }}
    >
      {open && (
        <div
          style={{
            background: '#1e1e1e',
            color: '#d4d4d4',
            borderRadius: 12,
            padding: 16,
            marginBottom: 8,
            width: 280,
            boxShadow: '0 8px 32px rgba(0,0,0,0.4)',
          }}
        >
          <h3 style={{ color: '#4A7C59', margin: '0 0 12px', fontSize: 13 }}>
            QuitBuddy DevTools
          </h3>

          <section style={{ marginBottom: 12 }}>
            <p style={{ color: '#7A7F88', margin: '0 0 6px', fontSize: 11, textTransform: 'uppercase' }}>
              Test users
            </p>
            <p style={{ color: '#d4d4d4', margin: '0 0 4px' }}>
              Email: <code style={{ color: '#F5C842' }}>test@quitbuddy.app</code>
            </p>
            <p style={{ color: '#d4d4d4', margin: 0 }}>
              Password: <code style={{ color: '#F5C842' }}>testpass123</code>
            </p>
          </section>

          <section style={{ marginBottom: 12 }}>
            <p style={{ color: '#7A7F88', margin: '0 0 6px', fontSize: 11, textTransform: 'uppercase' }}>
              Stripe test cards
            </p>
            <p style={{ color: '#d4d4d4', margin: '0 0 4px' }}>
              Success: <code style={{ color: '#6B9FCC' }}>4242 4242 4242 4242</code>
            </p>
            <p style={{ color: '#d4d4d4', margin: 0 }}>
              Decline: <code style={{ color: '#E8766A' }}>4000 0000 0000 0002</code>
            </p>
          </section>

          <section>
            <p style={{ color: '#7A7F88', margin: '0 0 6px', fontSize: 11, textTransform: 'uppercase' }}>
              Local Supabase
            </p>
            <a
              href="http://localhost:54323"
              target="_blank"
              rel="noreferrer"
              style={{ color: '#4A7C59', display: 'block', marginBottom: 4 }}
            >
              Studio: localhost:54323
            </a>
            <a
              href="http://localhost:54321"
              target="_blank"
              rel="noreferrer"
              style={{ color: '#4A7C59' }}
            >
              API: localhost:54321
            </a>
          </section>
        </div>
      )}

      <button
        onClick={() => setOpen((v) => !v)}
        style={{
          background: '#1e1e1e',
          color: '#4A7C59',
          border: '1px solid #333',
          borderRadius: 8,
          padding: '6px 12px',
          cursor: 'pointer',
          fontSize: 12,
          display: 'block',
          marginLeft: 'auto',
        }}
        aria-label="Toggle DevTools panel"
      >
        {open ? 'Close DevTools' : 'DevTools'}
      </button>
    </div>
  );
}
