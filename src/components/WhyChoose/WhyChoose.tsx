import { BarChart3, Layers, Sparkles } from 'lucide-react'
import { m } from 'motion/react'
import whyChooseImg from '../../assets/images/why-choose-team.jpg'
import type { WhyChooseItem } from '../../data/homeContent'
import { WHY_CHOOSE_SECTION } from '../../data/homeContent'
import { SectionHeader } from '../common/SectionHeader'
import styles from './WhyChoose.module.css'

const WHY_ICONS: Record<WhyChooseItem['iconName'], typeof Layers> = {
  future: Layers,
  realtime: BarChart3,
  ux: Sparkles,
}

/**
 * Dark two-column differentiator section pairing a crimson-backed team portrait
 * with three high-contrast outlined value cards.
 */
export function WhyChoose() {
  return (
    <section
      id="why-choose"
      className={`doc-section ${styles.section}`}
      aria-labelledby="why-choose-heading"
    >
      {/* Subtle concentric ring watermark on the right */}
      <svg
        className={styles.ringsWatermark}
        viewBox="0 0 320 320"
        fill="none"
        aria-hidden="true"
      >
        <circle cx="160" cy="160" r="70" stroke="currentColor" strokeWidth="1.5" />
        <circle cx="160" cy="160" r="105" stroke="currentColor" strokeWidth="1.5" />
        <circle cx="160" cy="160" r="140" stroke="currentColor" strokeWidth="1.5" />
      </svg>

      <div className="doc-container doc-container--wide">
        <div className={styles.grid}>
          {/* Left Portrait + Crimson Anchor Panel */}
          <m.div
            className={styles.mediaColumn}
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className={styles.crimsonBackplate} aria-hidden="true" />
            <div className={styles.imageFrame}>
              <img
                src={whyChooseImg}
                alt="DigiDreamsOne Inc consultants reviewing workforce analytics on a tablet"
                width={896}
                height={1200}
                loading="lazy"
                decoding="async"
                className={styles.portraitImage}
              />
            </div>
          </m.div>

          {/* Right Heading + 3 Outlined Cards */}
          <div className={styles.contentColumn}>
            <SectionHeader
              headingId="why-choose-heading"
              eyebrow={WHY_CHOOSE_SECTION.eyebrow}
              title={WHY_CHOOSE_SECTION.title}
              align="left"
              tone="light"
            />

            <div className={styles.cardsStack}>
              {WHY_CHOOSE_SECTION.items.map((item, index) => {
                const IconComponent = WHY_ICONS[item.iconName]
                return (
                  <m.article
                    key={item.id}
                    className={styles.card}
                    initial={{ opacity: 0, y: 16 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.15 }}
                    transition={{
                      duration: 0.38,
                      delay: index * 0.08,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                  >
                    <div className={styles.iconBadge} aria-hidden="true">
                      <IconComponent size={26} strokeWidth={1.85} />
                    </div>
                    <div className={styles.cardText}>
                      <h3 className={styles.cardTitle}>{item.title}</h3>
                      <p className={styles.cardDescription}>{item.description}</p>
                    </div>
                  </m.article>
                )
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
