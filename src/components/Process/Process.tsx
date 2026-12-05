import { m } from 'motion/react'
import processDeliverImg from '../../assets/images/process-deliver.jpg'
import processEvolveImg from '../../assets/images/process-evolve.jpg'
import processStrategizeImg from '../../assets/images/process-strategize.jpg'
import { PROCESS_SECTION } from '../../data/homeContent'
import { SectionHeader } from '../common/SectionHeader'
import styles from './Process.module.css'

const STEP_IMAGES = [
  {
    src: processStrategizeImg,
    alt: 'Strategists planning enterprise workforce workflows on blueprints and laptop',
  },
  {
    src: processDeliverImg,
    alt: 'Engineers configuring and deploying enterprise software solutions together',
  },
  {
    src: processEvolveImg,
    alt: 'Support specialist monitoring live system metrics with headset',
  },
] as const

/**
 * Three-step horizontal workflow section with dashed-crimson circular portraits,
 * subtle wave connector line on desktop, and clean single-column stack at <=900px.
 */
export function Process() {
  return (
    <section
      id="process"
      className={`doc-section ${styles.section}`}
      aria-labelledby="process-heading"
    >
      <div className="doc-container">
        <div className={styles.inner}>
          <SectionHeader
            headingId="process-heading"
            eyebrow={PROCESS_SECTION.eyebrow}
            title={PROCESS_SECTION.title}
            align="center"
            tone="light"
          />

          <div className={styles.stepsWrapper}>
            {/* Subtle dashed wave connector joining the three circles on desktop */}
            <svg
              className={styles.connectorLine}
              viewBox="0 0 960 90"
              fill="none"
              preserveAspectRatio="none"
              aria-hidden="true"
            >
              <path
                d="M140 52 C 260 12, 340 12, 480 48 C 620 84, 700 84, 820 44"
                stroke="var(--color-primary)"
                strokeOpacity="0.34"
                strokeWidth="2.5"
                strokeDasharray="6 6"
              />
            </svg>

            <ol className={styles.stepsGrid}>
              {PROCESS_SECTION.steps.map((step, index) => {
                const media = STEP_IMAGES[index]
                return (
                  <m.li
                    key={step.id}
                    className={styles.stepItem}
                    initial={{ opacity: 0, y: 18 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.15 }}
                    transition={{
                      duration: 0.4,
                      delay: index * 0.08,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                  >
                    <div className={styles.circleFrame}>
                      <img
                        src={media.src}
                        alt={media.alt}
                        width={560}
                        height={560}
                        loading="lazy"
                        decoding="async"
                        className={styles.circleImage}
                      />
                      <span className={styles.stepPill} aria-hidden="true">
                        {step.stepNumber}
                      </span>
                    </div>

                    <h3 className={styles.stepTitle}>{step.title}</h3>
                    <p className={styles.stepDescription}>{step.description}</p>
                  </m.li>
                )
              })}
            </ol>
          </div>
        </div>
      </div>
    </section>
  )
}
