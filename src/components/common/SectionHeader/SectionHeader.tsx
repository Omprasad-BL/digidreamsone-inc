import styles from './SectionHeader.module.css'

export interface SectionHeaderProps {
  eyebrow: string
  title: string
  description?: string
  align?: 'left' | 'center'
  tone?: 'light' | 'dark'
  headingId?: string
  className?: string
}

/**
 * Editorial section header combining the brand's diamond-flanked eyebrow,
 * Radley serif H2, and optional constrained lead copy.
 */
export function SectionHeader({
  eyebrow,
  title,
  description,
  align = 'center',
  tone = 'light',
  headingId,
  className = '',
}: SectionHeaderProps) {
  const alignClass = align === 'left' ? styles.alignLeft : styles.alignCenter
  const toneClass = tone === 'dark' ? styles.toneDark : styles.toneLight

  return (
    <div className={`${styles.wrapper} ${alignClass} ${toneClass} ${className}`.trim()}>
      <p className={styles.eyebrow}>
        <span className={`${styles.ornament} ${styles.ornamentLeft}`} aria-hidden="true" />
        <span className={styles.eyebrowText}>{eyebrow}</span>
        <span className={`${styles.ornament} ${styles.ornamentRight}`} aria-hidden="true" />
      </p>

      <h2 id={headingId} className={styles.title}>
        {title}
      </h2>

      {description && <p className={styles.description}>{description}</p>}
    </div>
  )
}
