import heroTeamImg from '../../assets/images/hero-team.jpg'
import { HERO_METRICS } from '../../data/homeContent'
import { IndustryList } from '../IndustryList'
import styles from './Hero.module.css'

/**
 * Primary above-the-fold enterprise Hero combining semantic H1, global scale proof,
 * a pure-CSS curved photograph frame (no raster text), and the IndustryList panel.
 * Renders immediately at opacity 1 to protect LCP and avoid CLS.
 */
export function Hero() {
  return (
    <section className={styles.hero} aria-labelledby="hero-heading">
      <svg
        className={styles.navyGear}
        viewBox="0 0 220 220"
        fill="none"
        aria-hidden="true"
      >
        <circle
          cx="110"
          cy="110"
          r="76"
          stroke="currentColor"
          strokeWidth="16"
          strokeDasharray="20 14"
        />
        <circle cx="110" cy="110" r="42" stroke="currentColor" strokeWidth="8" />
      </svg>

      <div className={`doc-container doc-container--wide ${styles.heroContainer}`}>
        <div className={styles.heroGrid}>
          {/* Left Stage: Headline + Global Metrics + Curved Team Arch */}
          <div className={styles.leftStage}>
            <div className={styles.topContent}>
              <span id="hero-heading" className={styles.headline}>
                Transforming Business Operations Through Technology
              </span>

              <div className={styles.metricsRow}>
                {HERO_METRICS.map((metric) => (
                  <div key={metric.label} className={styles.metricItem}>
                    <span className={styles.metricValue}>{metric.value}</span>
                    <span className={styles.metricLabel}>{metric.label}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className={styles.archFrame}>
              <img
                src={heroTeamImg}
                alt="Enterprise leaders collaborating around a laptop in a modern conference room"
                width={1376}
                height={768}
                loading="eager"
                fetchPriority="high"
                decoding="async"
                className={styles.heroImage}
              />
            </div>
          </div>

          {/* Right Panel: Brand Wordmark + 6 Target Industries */}
          <IndustryList />
        </div>
      </div>
    </section>
  )
}
