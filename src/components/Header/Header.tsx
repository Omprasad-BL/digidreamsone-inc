import { ChevronDown, ChevronsRight, Mail, Menu, Phone, PhoneCall, X } from 'lucide-react'
import { AnimatePresence, m } from 'motion/react'
import { useEffect, useId, useRef, useState } from 'react'
import { BRAND_INFO, CONTACT_INFO, MEGA_MENUS, UTILITY_LINKS } from '../../data/navigation'
import { ActionButton } from '../common/ActionButton'
import { BrandLogo } from './BrandLogo'
import styles from './Header.module.css'

/**
 * Two-tier enterprise header with crimson utility bar, accessible mega-menus,
 * collapsing offset-shadow phone CTA, and compact mobile/200%-zoom drawer.
 */
export function Header() {
  const [openMenuId, setOpenMenuId] = useState<string | null>(null)
  const [mobileOpen, setMobileOpen] = useState(false)
  const [expandedMobileGroup, setExpandedMobileGroup] = useState<string | null>(null)
  const closeTimerRef = useRef<number | null>(null)
  const headerRef = useRef<HTMLElement>(null)
  const mobileDrawerId = useId()

  const activeMegaMenu = MEGA_MENUS.find((menu) => menu.id === openMenuId) ?? null

  const clearCloseTimer = () => {
    if (closeTimerRef.current !== null) {
      window.clearTimeout(closeTimerRef.current)
      closeTimerRef.current = null
    }
  }

  const scheduleClose = () => {
    clearCloseTimer()
    closeTimerRef.current = window.setTimeout(() => {
      setOpenMenuId(null)
    }, 120)
  }

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setOpenMenuId(null)
        setMobileOpen(false)
      }
    }

    const handleClickOutside = (event: MouseEvent) => {
      if (headerRef.current && !headerRef.current.contains(event.target as Node)) {
        setOpenMenuId(null)
      }
    }

    document.addEventListener('keydown', handleKeyDown)
    document.addEventListener('mousedown', handleClickOutside)
    return () => {
      clearCloseTimer()
      document.removeEventListener('keydown', handleKeyDown)
      document.removeEventListener('mousedown', handleClickOutside)
    }
  }, [])

  const handleDesktopTriggerClick = (menuId: string) => {
    clearCloseTimer()
    setOpenMenuId((current) => (current === menuId ? null : menuId))
  }

  const toggleMobileGroup = (groupId: string) => {
    setExpandedMobileGroup((current) => (current === groupId ? null : groupId))
  }

  return (
    <header id="top" ref={headerRef} className={styles.header}>
      <a href="#main-content" className={styles.skipLink}>
        Skip to main content
      </a>

      {/* Top Crimson Utility Bar (Desktop) */}
      <div className={styles.utilityBar}>
        <div className={`doc-container doc-container--wide ${styles.utilityInner}`}>
          <div className={styles.contactGroup}>
            <a href={CONTACT_INFO.primaryPhoneHref} className={styles.contactItem}>
              <Phone size={15} aria-hidden="true" />
              <span>{CONTACT_INFO.primaryPhoneDisplay}</span>
            </a>
            <span className={styles.divider} aria-hidden="true" />
            <a href={CONTACT_INFO.emailHref} className={styles.contactItem}>
              <Mail size={15} aria-hidden="true" />
              <span>{CONTACT_INFO.email}</span>
            </a>
          </div>

          <nav aria-label="Utility navigation">
            <ul className={styles.utilityLinks}>
              {UTILITY_LINKS.map((item) => (
                <li key={item.label}>
                  <a
                    href={item.href}
                    className={`${styles.utilityLink} ${item.isActive ? styles.utilityLinkActive : ''}`.trim()}
                    aria-current={item.isActive ? 'page' : undefined}
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </div>

      {/* Main White Navigation Bar */}
      <div
        className={styles.mainBar}
        onMouseLeave={scheduleClose}
        onMouseEnter={clearCloseTimer}
      >
        <div className={`doc-container doc-container--wide ${styles.mainInner}`}>
          <a href="#top" className={styles.logoLink} aria-label={`${BRAND_INFO.companyName} Home`}>
            <BrandLogo />
          </a>

          <nav aria-label="Primary navigation">
            <ul className={styles.desktopNav}>
              {MEGA_MENUS.map((menu) => {
                const isOpen = openMenuId === menu.id
                return (
                  <li
                    key={menu.id}
                    onMouseEnter={() => {
                      clearCloseTimer()
                      setOpenMenuId(menu.id)
                    }}
                  >
                    <button
                      type="button"
                      className={`${styles.navTrigger} ${isOpen ? styles.navTriggerOpen : ''}`.trim()}
                      aria-expanded={isOpen}
                      aria-controls={`mega-${menu.id}`}
                      onClick={() => handleDesktopTriggerClick(menu.id)}
                    >
                      <span>{menu.label}</span>
                      <ChevronDown size={15} className={styles.chevron} aria-hidden="true" />
                    </button>
                  </li>
                )
              })}
            </ul>
          </nav>

          <div className={styles.desktopCta}>
            <ActionButton
              href={CONTACT_INFO.ctaPhoneHref}
              variant="light"
              icon={<PhoneCall size={17} />}
            >
              {CONTACT_INFO.ctaPhoneDisplay}
            </ActionButton>
          </div>

          <button
            type="button"
            className={styles.mobileToggle}
            aria-expanded={mobileOpen}
            aria-controls={mobileDrawerId}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            onClick={() => setMobileOpen((prev) => !prev)}
          >
            {mobileOpen ? <X size={24} aria-hidden="true" /> : <Menu size={24} aria-hidden="true" />}
          </button>
        </div>

        {/* Desktop Mega Menu Panel */}
        <AnimatePresence>
          {activeMegaMenu && (
            <m.div
              key={activeMegaMenu.id}
              id={`mega-${activeMegaMenu.id}`}
              className={styles.megaPanelWrap}
              initial={{ opacity: 0, y: -6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
              onMouseEnter={clearCloseTimer}
            >
              <div className={`doc-container doc-container--wide ${styles.megaGrid}`}>
                <div className={styles.megaIntro}>
                  <h3 className={styles.megaTitle}>{activeMegaMenu.title}</h3>
                  <p className={styles.megaDesc}>{activeMegaMenu.description}</p>
                </div>

                <div
                  className={`${styles.megaLinks} ${
                    activeMegaMenu.columns === 2 ? styles.megaLinksTwo : styles.megaLinksSingle
                  }`}
                >
                  {activeMegaMenu.items.map((item) => (
                    <a
                      key={item.label}
                      href={item.href}
                      className={styles.megaLinkCard}
                      onClick={() => setOpenMenuId(null)}
                    >
                      <ChevronsRight size={17} className={styles.megaArrow} aria-hidden="true" />
                      <span>
                        <span className={styles.megaLinkLabel}>{item.label}</span>
                        {item.summary && (
                          <span className={styles.megaLinkSummary}>{item.summary}</span>
                        )}
                      </span>
                    </a>
                  ))}
                </div>
              </div>
            </m.div>
          )}
        </AnimatePresence>
      </div>

      {/* Mobile & 200%-Zoom Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <m.nav
            id={mobileDrawerId}
            aria-label="Mobile navigation"
            className={styles.mobileDrawer}
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="doc-container">
              <ul className={styles.mobileNavList}>
                <li>
                  <a
                    href="#top"
                    className={`${styles.mobileNavLink} ${styles.mobileNavLinkActive}`}
                    onClick={() => setMobileOpen(false)}
                  >
                    Home
                  </a>
                </li>

                {MEGA_MENUS.map((group) => {
                  const isExpanded = expandedMobileGroup === group.id
                  return (
                    <li key={group.id}>
                      <button
                        type="button"
                        className={styles.mobileNavLink}
                        aria-expanded={isExpanded}
                        onClick={() => toggleMobileGroup(group.id)}
                      >
                        <span>{group.label}</span>
                        <ChevronDown
                          size={18}
                          className={`${styles.chevron} ${isExpanded ? 'rotate-180' : ''}`}
                          aria-hidden="true"
                        />
                      </button>

                      {isExpanded && (
                        <ul className={styles.mobileSubList}>
                          {group.items.map((sub) => (
                            <li key={sub.label}>
                              <a
                                href={sub.href}
                                className={styles.mobileSubLink}
                                onClick={() => setMobileOpen(false)}
                              >
                                <ChevronsRight size={14} aria-hidden="true" />
                                <span>{sub.label}</span>
                              </a>
                            </li>
                          ))}
                        </ul>
                      )}
                    </li>
                  )
                })}

                {UTILITY_LINKS.filter((item) => item.label !== 'Home').map((item) => (
                  <li key={item.label}>
                    <a
                      href={item.href}
                      className={styles.mobileNavLink}
                      onClick={() => setMobileOpen(false)}
                    >
                      {item.label}
                    </a>
                  </li>
                ))}
              </ul>

              <div className={styles.mobileDrawerFooter}>
                <a href={CONTACT_INFO.ctaPhoneHref} className={styles.contactItem}>
                  <PhoneCall size={16} aria-hidden="true" />
                  <span>{CONTACT_INFO.ctaPhoneDisplay}</span>
                </a>
                <a href={CONTACT_INFO.emailHref} className={styles.contactItem}>
                  <Mail size={16} aria-hidden="true" />
                  <span>{CONTACT_INFO.email}</span>
                </a>
              </div>
            </div>
          </m.nav>
        )}
      </AnimatePresence>
    </header>
  )
}
