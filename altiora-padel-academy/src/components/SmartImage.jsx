import { useState } from 'react'
import Placeholder from './Placeholder'

/**
 * Remote image with graceful fallback. Renders an <img>; if the URL fails to
 * load (or is empty) it falls back to the styled <Placeholder> box, so the UI
 * never shows a broken-image icon. Same defensive pattern as <CoachPhoto>.
 *
 * - Pass `fill` when the parent controls the size (uses h-full w-full).
 * - Otherwise it mimics <Placeholder>: keeps the w/h aspect ratio.
 */
export default function SmartImage({
  src,
  alt = '',
  label,
  w = 800,
  h = 600,
  rounded = 'rounded-2xl',
  className = '',
  dark = false,
  fill = false,
}) {
  const [failed, setFailed] = useState(false)

  if (failed || !src) {
    return (
      <Placeholder w={w} h={h} label={label || alt} rounded={rounded} className={className} dark={dark} />
    )
  }

  return (
    <img
      src={src}
      alt={alt || label || ''}
      loading="lazy"
      onError={() => setFailed(true)}
      className={`object-cover ${rounded} ${className}`}
      style={fill ? undefined : { aspectRatio: `${w} / ${h}` }}
    />
  )
}
