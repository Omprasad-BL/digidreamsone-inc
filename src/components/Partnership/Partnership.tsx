import { ShieldCheck } from 'lucide-react'
import { m } from 'motion/react'
import { PARTNERSHIP_SECTION } from '../../data/homeContent'
import { SectionHeader } from '../common/SectionHeader'
import styles from './Partnership.module.css'

/**
 * Two-column certified & channel partnership showcase separated by a subtle
 * crimson hairline divider that switches horizontally on mobile and 200%-zoom screens.
 */
export function Partnership() {
  return (
    <section
      id="partners"
      className={`doc-section ${styles.section}`}
      aria-labelledby="partners-heading"
    >
      <div className="doc-container">
        <div className={styles.inner}>
          <SectionHeader
            headingId="partners-heading"
            eyebrow={PARTNERSHIP_SECTION.eyebrow}
            title={PARTNERSHIP_SECTION.title}
            align="center"
            tone="light"
          />

          <div className={styles.partnersGrid}>
            {PARTNERSHIP_SECTION.items.map((partner, index) => (
              <m.article
                key={partner.id}
                className={styles.partnerColumn}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.4,
                  delay: index * 0.08,
                  ease: [0.22, 1, 0.36, 1],
                }}
              >
                <div className={styles.partnerCard}>
                  <div className={styles.logoFrame}>
                    <span
                      className={styles.monogramBadge}
                      style={{ backgroundColor: partner.accentColor }}
                      aria-hidden="true"
                    >
                      <ShieldCheck size={20} strokeWidth={2} />
                      <span>{partner.monogram}</span>
                    </span>
                  </div>

                  <h3 className={styles.partnerTitle}>
                    <span className={styles.brandLead}>{partner.brand}</span>
                    <span className={styles.brandRole}> — {partner.role}</span>
                  </h3>

                  <p className={styles.partnerSummary}>{partner.summary}</p>
                </div>
              </m.article>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
