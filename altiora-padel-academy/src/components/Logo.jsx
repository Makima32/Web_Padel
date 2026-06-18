import { Link } from 'react-router-dom'

/**
 * Brand logo. Uses the official AOR / Altiora Padel Academy mark (white on
 * black). `mix-blend-screen` drops the black background so the mark floats
 * cleanly on the dark UI. Sized via `className` (height utility).
 */
export default function Logo({ className = 'h-12' }) {
  return (
    <Link
      to="/"
      aria-label="Altiora Padel Academy — inicio"
      className="inline-flex items-center transition-opacity hover:opacity-80"
    >
      <img
        src="/logo.jpg"
        alt="Altiora Padel Academy"
        className={`${className} w-auto rounded-2xl border-2 border-white/90`}
      />
    </Link>
  )
}
