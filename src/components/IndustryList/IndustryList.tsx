import {
  Factory,
  GraduationCap,
  HeartPulse,
  Landmark,
  Sprout,
  Store,
} from 'lucide-react'
import type { IndustryItem } from '../../data/homeContent'
import { INDUSTRY_ITEMS } from '../../data/homeContent'
import { BRAND_INFO } from '../../data/navigation'
import styles from './IndustryList.module.css'

const INDUSTRY_ICONS: Record<IndustryItem['iconName'], typeof Sprout> = {
  resources: Sprout,
  healthcare: HeartPulse,
  education: GraduationCap,
  manufacturing: Factory,
  public: Landmark,
  retail: Store,
}

/**
 * Crimson brand & industry navigation panel paired with the Hero split on desktop
 * and cleanly stacked as a readable grid at mobile and 200%-zoom widths.
 */
export function IndustryList() {
  return (
    <aside id="industries" className={styles.panel} aria-labelledby="industries-heading">
      {/* Subtle geometric gear accent matching the enterprise brand motif */}
      <svg
        className={styles.gearWatermark}
        viewBox="0 0 200 200"
        fill="none"
        aria-hidden="true"
      >
        <circle cx="100" cy="100" r="64" stroke="currentColor" strokeWidth="14" strokeDasharray="18 14" />
        <circle cx="100" cy="100" r="34" stroke="currentColor" strokeWidth="8" />
      </svg>

      <div className={styles.brandBlock}>
        <p id="industries-heading" className={styles.wordmark}>
          <span className={styles.wordmarkTop}>{BRAND_INFO.wordmarkTop}</span>
          <span className={styles.wordmarkBottom}>{BRAND_INFO.wordmarkBottom}</span>
        </p>
        <div className={styles.divider} aria-hidden="true" />
      </div>

      <ul className={styles.list} aria-label="Industries served">
        {INDUSTRY_ITEMS.map((item) => {
          const IconComponent = INDUSTRY_ICONS[item.iconName]
          return (
            <li key={item.id} className={styles.listItem}>
              <a href={item.href} className={styles.itemLink}>
                <span className={styles.badge} aria-hidden="true">
                  <IconComponent size={20} strokeWidth={2.1} />
                </span>
                <span className={styles.label}>{item.label}</span>
              </a>
            </li>
          )
        })}
      </ul>
    </aside>
  )
}
