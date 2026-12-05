import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from 'react'
import styles from './ActionButton.module.css'

type SurfaceVariant = 'light' | 'dark' | 'solid-red'

interface BaseProps {
  children: ReactNode
  variant?: SurfaceVariant
  icon?: ReactNode
  className?: string
}

type LinkProps = BaseProps &
  AnchorHTMLAttributes<HTMLAnchorElement> & {
    href: string
  }

type NativeButtonProps = BaseProps &
  ButtonHTMLAttributes<HTMLButtonElement> & {
    href?: undefined
  }

export type ActionButtonProps = LinkProps | NativeButtonProps

/**
 * Primary CTA control matching the brand's hard offset-shadow treatment
 * that collapses cleanly on hover and maintains keyboard focus visibility.
 */
export function ActionButton(props: ActionButtonProps) {
  const { children, variant = 'light', icon, className = '', ...rest } = props

  const variantClass =
    variant === 'dark'
      ? styles.dark
      : variant === 'solid-red'
        ? styles.solidRed
        : styles.light

  const composedClass = `${styles.button} ${variantClass} ${className}`.trim()

  if (typeof props.href === 'string') {
    const anchorProps = rest as AnchorHTMLAttributes<HTMLAnchorElement>
    return (
      <a className={composedClass} href={props.href} {...anchorProps}>
        {icon && <span className={styles.icon} aria-hidden="true">{icon}</span>}
        <span>{children}</span>
      </a>
    )
  }

  const buttonProps = rest as ButtonHTMLAttributes<HTMLButtonElement>
  return (
    <button type={buttonProps.type ?? 'button'} className={composedClass} {...buttonProps}>
      {icon && <span className={styles.icon} aria-hidden="true">{icon}</span>}
      <span>{children}</span>
    </button>
  )
}
