import { PhoneCall } from 'lucide-react'
import { CTA_BANNER_CONTENT } from '../../data/homeContent'
import { ActionButton } from '../common/ActionButton'
import { SectionHeader } from '../common/SectionHeader'
import styles from './CtaBanner.module.css'

/**
 * Full-width navy-and-crimson conversion banner pairing centered editorial CTA copy
 * with the primary direct-call action button.
 */
export function CtaBanner() {
  return (
    <section
      id="get-started"
      className={`doc-section--lg ${styles.section}`}
      aria-labelledby="cta-banner-heading"
    >
      {/* Subtle geometric vector waves for depth without heavy background assets */}
      <svg
        className={styles.wavePattern}
        viewBox="0 0 1440 360"
        preserveAspectRatio="none"
        fill="none"
        aria-hidden="true"
      >
        <path
          d="M0 240C280 140 520 330 820 210C1080 105 1280 220 1440 160"
          stroke="rgba(255,255,255,0.08)"
          strokeWidth="2"
        />
        <path
          d="M0 290C310 190 560 360 880 250C1140 160 1300 260 1440 215"
          stroke="rgba(255,255,255,0.06)"
          strokeWidth="1.5"
        />
      </svg>

      <div className={`doc-container ${styles.inner}`}>
        <SectionHeader
          headingId="cta-banner-heading"
          eyebrow={CTA_BANNER_CONTENT.eyebrow}
          title={CTA_BANNER_CONTENT.title}
          description={CTA_BANNER_CONTENT.description}
          align="center"
          tone="dark"
        />

        <div className={styles.actionWrap}>
          <ActionButton
            href={CTA_BANNER_CONTENT.ctaHref}
            variant="light"
            icon={<PhoneCall size={18} />}
          >
            {CTA_BANNER_CONTENT.ctaLabel}
          </ActionButton>
        </div>
      </div>
    </section>
  )
}
