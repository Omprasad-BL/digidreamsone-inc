import { useEffect, useState } from 'react'

/**
 * Animates a numeric value from 0 to target once active becomes true,
 * returning target immediately during render under prefers-reduced-motion.
 */
export function useCountUp(target: number, active: boolean, durationMs = 1800): number {
  const prefersReduced =
    typeof window !== 'undefined' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches

  const [value, setValue] = useState(0)

  useEffect(() => {
    if (!active || prefersReduced) return

    let rafId = 0
    const startTime = performance.now()

    const tick = (now: number) => {
      const elapsed = now - startTime
      const progress = Math.min(elapsed / durationMs, 1)
      const eased = 1 - Math.pow(1 - progress, 3)
      setValue(Math.round(target * eased))

      if (progress < 1) {
        rafId = window.requestAnimationFrame(tick)
      }
    }

    rafId = window.requestAnimationFrame(tick)

    return () => {
      window.cancelAnimationFrame(rafId)
    }
  }, [active, durationMs, prefersReduced, target])

  return prefersReduced ? target : value
}
