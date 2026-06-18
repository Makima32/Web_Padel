// Brand glyphs as inline SVG (lucide-react dropped brand icons, so these are
// hand-rolled, crisp at any size). Used for the social-login buttons.

export function GoogleIcon({ size = 18, className = '' }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" className={className} aria-hidden="true">
      <path fill="#4285F4" d="M23.52 12.27c0-.79-.07-1.54-.2-2.27H12v4.51h6.47a5.53 5.53 0 0 1-2.4 3.63v3h3.88c2.27-2.09 3.57-5.17 3.57-8.87z" />
      <path fill="#34A853" d="M12 24c3.24 0 5.96-1.08 7.95-2.91l-3.88-3c-1.08.72-2.45 1.16-4.07 1.16-3.13 0-5.78-2.11-6.73-4.96H1.29v3.09A12 12 0 0 0 12 24z" />
      <path fill="#FBBC05" d="M5.27 14.29a7.21 7.21 0 0 1 0-4.58V6.62H1.29a12 12 0 0 0 0 10.76l3.98-3.09z" />
      <path fill="#EA4335" d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.43-3.43C17.95 1.17 15.24 0 12 0A12 12 0 0 0 1.29 6.62l3.98 3.09C6.22 6.86 8.87 4.75 12 4.75z" />
    </svg>
  )
}

export function AppleIcon({ size = 18, className = '' }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden="true">
      <path d="M16.37 1.43c.06.83-.27 1.65-.79 2.24-.55.62-1.43 1.1-2.29 1.03-.08-.81.31-1.66.81-2.21.56-.63 1.52-1.09 2.27-1.06zM19.5 17.2c-.46 1.06-.68 1.53-1.27 2.47-.83 1.31-2 2.94-3.45 2.95-1.29.01-1.62-.84-3.37-.83-1.75.01-2.11.85-3.4.83-1.45-.02-2.56-1.49-3.39-2.8-2.32-3.67-2.56-7.97-1.13-10.26 1.01-1.62 2.61-2.57 4.11-2.57 1.53 0 2.49.84 3.75.84 1.22 0 1.97-.84 3.74-.84 1.34 0 2.76.73 3.77 1.99-3.31 1.82-2.77 6.54.31 8.05z" />
    </svg>
  )
}
