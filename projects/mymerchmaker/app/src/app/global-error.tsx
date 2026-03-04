"use client";

/**
 * global-error.tsx — Last-resort error boundary for the root layout.
 *
 * This component renders when the root layout itself crashes (font loading
 * failure, provider initialization error, inline script error, etc.).
 * Because the root layout is broken, NOTHING from the project is available:
 * no globals.css, no fonts, no providers, no component libraries, no framer-motion.
 *
 * Therefore this file is 100% self-contained:
 *  - Inline <style> for all CSS
 *  - Inline SVG illustration
 *  - No imports except React/Next.js builtins
 *  - prefers-color-scheme for theme awareness
 *  - prefers-reduced-motion for accessibility
 */

interface GlobalErrorProps {
  error: Error & { digest?: string };
  reset: () => void;
}

export default function GlobalError({ error, reset }: GlobalErrorProps) {
  return (
    <html lang="en">
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <title>Something went wrong | MyMerchMaker</title>
        <style>{`
          *, *::before, *::after {
            box-sizing: border-box;
            margin: 0;
            padding: 0;
          }

          :root {
            --bg: #ffffff;
            --bg-card: #f8fafc;
            --text-primary: #0f172a;
            --text-secondary: #64748b;
            --text-muted: #94a3b8;
            --brand: #2563eb;
            --brand-hover: #1d4ed8;
            --brand-light: #eff6ff;
            --accent: #c026d3;
            --border: #e2e8f0;
            --warning: #f59e0b;
            --warning-light: #fef3c7;
          }

          @media (prefers-color-scheme: dark) {
            :root {
              --bg: #0b0f1a;
              --bg-card: #111827;
              --text-primary: #f1f5f9;
              --text-secondary: #94a3b8;
              --text-muted: #64748b;
              --brand: #3b82f6;
              --brand-hover: #60a5fa;
              --brand-light: #1e3a8a;
              --accent: #d946ef;
              --border: #1e293b;
              --warning: #fbbf24;
              --warning-light: #451a03;
            }
          }

          body {
            font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif;
            background: var(--bg);
            color: var(--text-primary);
            min-height: 100vh;
            display: flex;
            flex-direction: column;
            align-items: center;
            justify-content: center;
            padding: 24px;
            -webkit-font-smoothing: antialiased;
            -moz-osx-font-smoothing: grayscale;
          }

          .container {
            max-width: 480px;
            width: 100%;
            text-align: center;
          }

          .illustration {
            width: 200px;
            height: 160px;
            margin: 0 auto 32px;
          }

          @media (prefers-reduced-motion: no-preference) {
            .illustration .lightning {
              animation: flash 2.5s ease-in-out infinite;
            }
            .illustration .dots {
              animation: float 3s ease-in-out infinite;
            }
            .illustration .dots:nth-child(2) {
              animation-delay: 0.5s;
            }
            .illustration .dots:nth-child(3) {
              animation-delay: 1s;
            }
          }

          @keyframes flash {
            0%, 100% { opacity: 0.3; }
            50% { opacity: 0.8; }
          }

          @keyframes float {
            0%, 100% { transform: translateY(0); }
            50% { transform: translateY(-4px); }
          }

          .brand {
            display: flex;
            align-items: center;
            justify-content: center;
            gap: 8px;
            margin-bottom: 24px;
            font-size: 14px;
            font-weight: 600;
            color: var(--text-muted);
            letter-spacing: -0.01em;
          }

          .brand svg {
            width: 20px;
            height: 20px;
          }

          h1 {
            font-size: 24px;
            font-weight: 700;
            margin-bottom: 12px;
            letter-spacing: -0.02em;
          }

          .description {
            font-size: 15px;
            line-height: 1.6;
            color: var(--text-secondary);
            margin-bottom: 32px;
          }

          .actions {
            display: flex;
            gap: 12px;
            justify-content: center;
            flex-wrap: wrap;
          }

          .btn {
            display: inline-flex;
            align-items: center;
            gap: 8px;
            padding: 12px 24px;
            border-radius: 10px;
            font-size: 14px;
            font-weight: 600;
            text-decoration: none;
            cursor: pointer;
            transition: all 0.15s ease;
            border: none;
            outline: none;
          }

          .btn:focus-visible {
            outline: 2px solid var(--brand);
            outline-offset: 2px;
          }

          .btn-primary {
            background: var(--brand);
            color: #ffffff;
            box-shadow: 0 1px 3px rgba(37, 99, 235, 0.3);
          }

          .btn-primary:hover {
            background: var(--brand-hover);
            box-shadow: 0 2px 8px rgba(37, 99, 235, 0.35);
          }

          .btn-secondary {
            background: var(--bg-card);
            color: var(--text-primary);
            border: 1px solid var(--border);
          }

          .btn-secondary:hover {
            background: var(--border);
          }

          .btn svg {
            width: 16px;
            height: 16px;
          }

          .error-detail {
            margin-top: 24px;
            padding: 12px 16px;
            background: var(--bg-card);
            border: 1px solid var(--border);
            border-radius: 8px;
            font-size: 12px;
            color: var(--text-muted);
            font-family: "SF Mono", Monaco, "Cascadia Code", Consolas, monospace;
            word-break: break-word;
            text-align: left;
          }

          .error-detail-label {
            font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
            font-size: 11px;
            font-weight: 600;
            text-transform: uppercase;
            letter-spacing: 0.05em;
            color: var(--text-muted);
            margin-bottom: 6px;
          }

          @media (prefers-reduced-motion: reduce) {
            *, *::before, *::after {
              animation-duration: 0.01ms !important;
              animation-iteration-count: 1 !important;
              transition-duration: 0.01ms !important;
            }
          }
        `}</style>
      </head>
      <body>
        <div className="container">
          {/* Brand mark */}
          <div className="brand">
            {/* Inline MyMerchMaker logo (simplified) */}
            <svg viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
              <rect width="32" height="32" rx="8" fill="var(--brand)" />
              <path
                d="M8 22V12L12 17L16 10L20 17L24 12V22"
                stroke="#ffffff"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
            MyMerchMaker
          </div>

          {/* Illustration: T-shirt with warning sign (matches ErrorIllustration) */}
          <svg
            className="illustration"
            viewBox="0 0 200 160"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            aria-hidden="true"
          >
            {/* T-shirt silhouette */}
            <path
              d="M60 50L78 35H122L140 50L128 62V125H72V62L60 50Z"
              fill="var(--warning-light)"
              stroke="var(--warning)"
              strokeWidth="2"
              strokeLinejoin="round"
            />
            {/* Neckline */}
            <path
              d="M83 35C83 41 89 46 100 46C111 46 117 41 117 35"
              stroke="var(--warning)"
              strokeWidth="2"
              strokeLinecap="round"
              fill="none"
            />
            {/* Warning triangle on the shirt */}
            <path
              d="M100 65L118 100H82L100 65Z"
              fill="none"
              stroke="var(--warning)"
              strokeWidth="2.5"
              strokeLinejoin="round"
            />
            {/* Exclamation mark in triangle */}
            <line
              x1="100"
              y1="74"
              x2="100"
              y2="88"
              stroke="var(--warning)"
              strokeWidth="2.5"
              strokeLinecap="round"
            />
            <circle cx="100" cy="95" r="1.5" fill="var(--warning)" />
            {/* Lightning bolt */}
            <path
              className="lightning"
              d="M152 30L148 42L154 40L150 52"
              stroke="var(--warning)"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              opacity="0.6"
            />
            {/* Floating dots */}
            <circle className="dots" cx="45" cy="60" r="2" fill="var(--warning)" opacity="0.4" />
            <circle className="dots" cx="160" cy="70" r="1.5" fill="var(--warning)" opacity="0.3" />
            <circle className="dots" cx="55" cy="120" r="1.5" fill="var(--warning)" opacity="0.3" />
          </svg>

          <h1>Something went wrong</h1>
          <p className="description">
            We hit an unexpected error. This is on us, not you.
            Try refreshing the page — if it keeps happening, head back to the homepage.
          </p>

          <div className="actions">
            <button className="btn btn-primary" onClick={reset}>
              {/* Inline RotateCcw icon */}
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8" />
                <path d="M3 3v5h5" />
              </svg>
              Try Again
            </button>
            {/* eslint-disable-next-line @next/next/no-html-link-for-pages -- global-error has no access to Next.js router/providers */}
            <a href="/" className="btn btn-secondary">
              {/* Inline Home icon */}
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8" />
                <path d="M3 10a2 2 0 0 1 .709-1.528l7-5.999a2 2 0 0 1 2.582 0l7 5.999A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
              </svg>
              Go Home
            </a>
          </div>

          {/* Show error details in development only */}
          {process.env.NODE_ENV === "development" && error?.message && (
            <div className="error-detail">
              <div className="error-detail-label">Error details (dev only)</div>
              {error.message}
              {error.digest && (
                <div style={{ marginTop: 4, opacity: 0.7 }}>Digest: {error.digest}</div>
              )}
            </div>
          )}
        </div>
      </body>
    </html>
  );
}
