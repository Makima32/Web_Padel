/**
 * Coach photo with a graceful fallback to a styled monogram if the image
 * is missing or fails to load.
 */
import { useState } from 'react'

export default function CoachPhoto({ coach, className = '', rounded = 'rounded-3xl', imgClassName = '' }) {
  const [error, setError] = useState(false)
  const initials = coach.name
    .split(' ')
    .map((n) => n[0])
    .slice(0, 2)
    .join('')

  return (
    <div className={`relative overflow-hidden bg-ink/5 ${rounded} ${className}`}>
      {coach.img && !error ? (
        <img
          src={coach.img}
          alt={coach.name}
          loading="lazy"
          onError={() => setError(true)}
          className={`h-full w-full object-cover ${imgClassName}`}
        />
      ) : (
        <div className="flex h-full w-full items-center justify-center bg-ink text-2xl font-black text-accent">
          {initials}
        </div>
      )}
    </div>
  )
}
