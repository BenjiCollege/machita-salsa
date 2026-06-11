// Reusable +/- quantity stepper.
export default function QuantitySelector({ value, onChange, min = 1, max = 99 }) {
  const dec = () => onChange(Math.max(min, value - 1))
  const inc = () => onChange(Math.min(max, value + 1))

  return (
    <div className="inline-flex items-center rounded-full border border-gold/30 bg-charcoal-900/60">
      <button
        type="button"
        onClick={dec}
        aria-label="Decrease quantity"
        className="flex h-9 w-9 items-center justify-center rounded-full text-lg text-gold transition hover:bg-gold/10 disabled:opacity-30"
        disabled={value <= min}
      >
        −
      </button>
      <span className="w-8 text-center text-sm font-semibold tabular-nums text-cream">
        {value}
      </span>
      <button
        type="button"
        onClick={inc}
        aria-label="Increase quantity"
        className="flex h-9 w-9 items-center justify-center rounded-full text-lg text-gold transition hover:bg-gold/10 disabled:opacity-30"
        disabled={value >= max}
      >
        +
      </button>
    </div>
  )
}
