import { useEffect, useRef, useState } from 'react'

/**
 * Renders the word "Academy" as a Three.js/WebGPU particle animation:
 * a padel ball drops, bounces, then forms the word.
 *
 * Degrades gracefully: shows a static styled word when prefers-reduced-motion
 * is set or when WebGPU/WebGL is unavailable (Three.js fails to init).
 */
export default function AcademyParticles({ text = 'Academy', className = '' }) {
  const ref = useRef(null)
  const [is3D, setIs3D] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    let cleanup = null
    let cancelled = false

    import('../three/academyScene.js')
      .then((m) => m.createAcademyScene(el, { text }))
      .then((dispose) => {
        if (cancelled) {
          dispose && dispose()
          return
        }
        cleanup = dispose
        setIs3D(true)
      })
      .catch((err) => {
        // WebGPU/WebGL unavailable — keep the static fallback
        console.warn('[AcademyParticles] static fallback:', err)
      })

    return () => {
      cancelled = true
      if (cleanup) cleanup()
    }
  }, [text])

  return (
    <div ref={ref} role="img" aria-label={text} className={`relative ${className}`}>
      {!is3D && (
        <span className="absolute inset-0 flex items-center text-5xl font-black leading-none tracking-tight text-accent sm:text-6xl md:text-7xl">
          {text}
        </span>
      )}
    </div>
  )
}
