import { m } from 'motion/react'
import introLaptopImg from '../../assets/images/intro-laptop.jpg'
import introTechImg from '../../assets/images/intro-tech.jpg'
import { INTRODUCTION_CONTENT } from '../../data/homeContent'
import { ActionButton } from '../common/ActionButton'
import { SectionHeader } from '../common/SectionHeader'
import styles from './Introduction.module.css'

/**
 * Two-column editorial introduction pairing the brand's curved-border
 * dual-image collage with company overview copy and About Us CTA.
 */
export function Introduction() {
  return (
    <section
      id="introduction"
      className={`doc-section ${styles.section}`}
      aria-labelledby="intro-heading"
    >
      <div className="doc-container">
        <div className={styles.grid}>
          {/* Left Collage Stage */}
          <m.div
            className={styles.mediaStage}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.05 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className={styles.dotPattern} aria-hidden="true" />
            <div className={styles.redAccentBlock} aria-hidden="true" />

            <div className={styles.primaryFrame}>
              <img
                src={introTechImg}
                alt="Enterprise digital network analytics display inside a modern command room"
                width={896}
                height={1200}
                loading="lazy"
                decoding="async"
                className={styles.primaryImage}
              />
            </div>

            <div className={styles.secondaryFrame}>
              <img
                src={introLaptopImg}
                alt="Technology specialist typing on a laptop in a bright office workspace"
                width={1376}
                height={768}
                loading="lazy"
                decoding="async"
                className={styles.secondaryImage}
              />
            </div>
          </m.div>

          {/* Right Editorial Copy */}
          <m.div
            className={styles.contentColumn}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.05 }}
            transition={{ duration: 0.45, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
          >
            <SectionHeader
              headingId="intro-heading"
              eyebrow={INTRODUCTION_CONTENT.eyebrow}
              title={INTRODUCTION_CONTENT.title}
              align="left"
              tone="light"
            />

            <div className={styles.copyStack}>
              {INTRODUCTION_CONTENT.paragraphs.map((paragraph) => (
                <p key={paragraph.slice(0, 24)} className="prose-measure">
                  {paragraph}
                </p>
              ))}
            </div>

            <div className={styles.ctaWrap}>
              <ActionButton href={INTRODUCTION_CONTENT.ctaHref} variant="light">
                {INTRODUCTION_CONTENT.ctaLabel}
              </ActionButton>
            </div>
          </m.div>
        </div>
      </div>
    </section>
  )
}
