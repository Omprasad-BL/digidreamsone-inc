import { Building2, Globe2, Users } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import type { StatMetric } from '../../data/homeContent'
import { STATISTICS_SECTION } from '../../data/homeContent'
import { SectionHeader } from '../common/SectionHeader'
import styles from './Statistics.module.css'
import { useCountUp } from './useCountUp'

const STAT_ICONS: Record<StatMetric['iconName'], typeof Users> = {
  users: Users,
  companies: Building2,
  countries: Globe2,
}

const numberFormatter = new Intl.NumberFormat('en-US')

interface StatCardProps {
  metric: StatMetric
  animate: boolean
}

function StatCard({ metric, animate }: StatCardProps) {
  const IconComponent = STAT_ICONS[metric.iconName]
  const current = useCountUp(metric.target, animate)

  return (
    <div className={styles.statColumn}>
      <div className={styles.badgeOuter} aria-hidden="true">
        <div className={styles.badgeInner}>
          <IconComponent size={38} strokeWidth={1.85} />
        </div>
      </div>

      <p className={styles.numberRow}>
        <span className={styles.number}>{numberFormatter.format(current)}</span>
        <span className={styles.suffix}>{metric.suffix}</span>
      </p>

      <p className={styles.label}>{metric.label}</p>
    </div>
  )
}

/**
 * Three-column global impact statistics band with concentric crimson badges,
 * tabular animated counters triggered once on view, and clean responsive dividers.
 */
export function Statistics() {
  const gridRef = useRef<HTMLDivElement>(null)
  const [hasEntered, setHasEntered] = useState(
    () => typeof IntersectionObserver === 'undefined',
  )

  useEffect(() => {
    const node = gridRef.current
    if (!node || hasEntered) return

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setHasEntered(true)
          observer.disconnect()
        }
      },
      { threshold: 0.2 },
    )

    observer.observe(node)
    return () => observer.disconnect()
  }, [hasEntered])

  return (
    <section
      id="statistics"
      className={`doc-section ${styles.section}`}
      aria-labelledby="statistics-heading"
    >
      {/* Subtle right-side geometric circuit watermark */}
      <svg
        className={styles.circuitWatermark}
        viewBox="0 0 260 260"
        fill="none"
        aria-hidden="true"
      >
        <path
          d="M20 40h90l30 30h90M40 120h70l24-24h86M30 200h100l26-26h74"
          stroke="currentColor"
          strokeWidth="2.5"
        />
        <circle cx="20" cy="40" r="6" fill="currentColor" />
        <circle cx="40" cy="120" r="6" fill="currentColor" />
        <circle cx="30" cy="200" r="6" fill="currentColor" />
        <circle cx="230" cy="70" r="6" fill="currentColor" />
      </svg>

      <div className="doc-container">
        <div className={styles.inner}>
          <SectionHeader
            headingId="statistics-heading"
            eyebrow={STATISTICS_SECTION.eyebrow}
            title={STATISTICS_SECTION.title}
            description={STATISTICS_SECTION.description}
            align="center"
            tone="light"
          />

          <div ref={gridRef} className={styles.statsGrid}>
            {STATISTICS_SECTION.items.map((metric) => (
              <StatCard key={metric.id} metric={metric} animate={hasEntered} />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
