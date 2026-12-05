import { Cpu, Headset, RefreshCw } from 'lucide-react'
import { m } from 'motion/react'
import servicesBgImg from '../../assets/images/services-bg.jpg'
import type { ServiceItem } from '../../data/homeContent'
import { SERVICES_SECTION } from '../../data/homeContent'
import { ActionButton } from '../common/ActionButton'
import { SectionHeader } from '../common/SectionHeader'
import styles from './Services.module.css'

const SERVICE_ICONS: Record<ServiceItem['iconName'], typeof Headset> = {
  support: Headset,
  continuous: RefreshCw,
  software: Cpu,
}

/**
 * Three-column glassmorphic service showcase over a dark enterprise backdrop
 * with crimson-navy overlay, collapsing cleanly to 1 column at <=960px.
 */
export function Services() {
  return (
    <section
      id="services"
      className={`doc-section ${styles.section}`}
      aria-labelledby="services-heading"
    >
      <img
        src={servicesBgImg}
        alt=""
        aria-hidden="true"
        width={1376}
        height={768}
        loading="lazy"
        decoding="async"
        className={styles.backdropImage}
      />
      <div className={styles.overlay} aria-hidden="true" />

      <div className={`doc-container doc-container--wide ${styles.inner}`}>
        <SectionHeader
          headingId="services-heading"
          eyebrow={SERVICES_SECTION.eyebrow}
          title={SERVICES_SECTION.title}
          align="center"
          tone="dark"
        />

        <div className={styles.cardsGrid}>
          {SERVICES_SECTION.items.map((service, index) => {
            const IconComponent = SERVICE_ICONS[service.iconName]
            return (
              <m.article
                key={service.id}
                className={styles.card}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.4,
                  delay: index * 0.08,
                  ease: [0.22, 1, 0.36, 1],
                }}
              >
                <div className={styles.cardBody}>
                  <div className={styles.iconCircle} aria-hidden="true">
                    <IconComponent size={28} strokeWidth={1.9} />
                  </div>

                  <h3 className={styles.cardTitle}>{service.title}</h3>
                  <p className={styles.cardDescription}>{service.description}</p>
                </div>

                <div className={styles.cardAction}>
                  <ActionButton href={service.ctaHref} variant="dark">
                    {service.ctaLabel}
                  </ActionButton>
                </div>
              </m.article>
            )
          })}
        </div>
      </div>
    </section>
  )
}
