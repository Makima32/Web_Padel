// Self-contained placeholder image (no external service needed).
// Mimics /api/placeholder/{w}/{h}: renders a styled box with its dimensions.

export default function Placeholder({
  w = 400,
  h = 300,
  label,
  rounded = 'rounded-2xl',
  className = '',
  dark = false,
}) {
  return (
    <div
      role="img"
      aria-label={label || `Placeholder ${w}x${h}`}
      className={`relative flex items-center justify-center overflow-hidden ${rounded} ${className}`}
      style={{
        aspectRatio: `${w} / ${h}`,
        background: dark
          ? 'repeating-linear-gradient(135deg,#141414 0 18px,#1c1c1c 18px 36px)'
          : 'repeating-linear-gradient(135deg,#e9efe2 0 18px,#f4f7ef 18px 36px)',
      }}
    >
      <div
        className={`pointer-events-none absolute inset-0 ${
          dark ? 'bg-accent/5' : 'bg-accent/10'
        }`}
      />
      <span
        className={`relative z-10 text-xs font-medium tracking-wide ${
          dark ? 'text-white/40' : 'text-ink/40'
        }`}
      >
        {label || `${w} × ${h}`}
      </span>
    </div>
  )
}
