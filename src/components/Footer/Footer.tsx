import { ArrowRight, ChevronsRight, Mail, MapPin, Phone, PhoneCall } from 'lucide-react'
import { useState, type FormEvent } from 'react'
import { BRAND_INFO, CONTACT_INFO, UTILITY_LINKS } from '../../data/navigation'
import styles from './Footer.module.css'

type SubmitState = 'idle' | 'submitting' | 'success' | 'error'

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
const CURRENT_YEAR = new Date().getFullYear()

/**
 * Corporate footer featuring a working zero-cost email inquiry pill
 * (native fetch adapter + mailto fallback), three-column links/contact directory,
 * animated heading accent line, and copyright bar.
 */
export function Footer() {
  const [email, setEmail] = useState('')
  const [honeypot, setHoneypot] = useState('')
  const [status, setStatus] = useState<SubmitState>('idle')
  const [feedback, setFeedback] = useState('')

  const handleInquirySubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()

    // Silently ignore automated bot submissions filling the hidden honeypot
    if (honeypot.trim().length > 0) {
      setStatus('success')
      setFeedback('Thank you — we will follow up shortly.')
      return
    }

    const trimmed = email.trim()
    if (!EMAIL_PATTERN.test(trimmed)) {
      setStatus('error')
      setFeedback('Please enter a valid work email address.')
      return
    }

    const endpoint = import.meta.env.VITE_CONTACT_ENDPOINT as string | undefined
    setStatus('submitting')
    setFeedback('')

    if (endpoint) {
      try {
        const response = await fetch(endpoint, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
          body: JSON.stringify({
            email: trimmed,
            source: 'footer-cta',
          }),
        })

        if (!response.ok) {
          throw new Error(`Submission failed with ${response.status}`)
        }

        setStatus('success')
        setEmail('')
        setFeedback('Inquiry received — we will reach out to you shortly.')
        return
      } catch {
        setStatus('error')
        setFeedback(`Could not submit automatically. Email directly at ${CONTACT_INFO.email}.`)
        return
      }
    }

    // Zero-backend static fallback: compose mailto directly and confirm cleanly
    const subject = encodeURIComponent(`Enterprise Consulting Inquiry — ${BRAND_INFO.companyName}`)
    const body = encodeURIComponent(
      `Hello ${BRAND_INFO.founderName},\n\nPlease reach out to me at: ${trimmed}\n`,
    )
    window.location.href = `${CONTACT_INFO.emailHref}?subject=${subject}&body=${body}`
    setStatus('success')
    setEmail('')
    setFeedback(`Email draft opened for ${CONTACT_INFO.email}.`)
  }

  return (
    <footer id="footer-contact" className={styles.footer}>
      {/* Subtle left-side geometric circuit illustration */}
      <svg
        className={styles.circuitBackdrop}
        viewBox="0 0 280 340"
        fill="none"
        aria-hidden="true"
      >
        <path
          d="M0 60h110l34 34v86l-34 34H0M0 140h76l28-28M40 260h120l30-30"
          stroke="currentColor"
          strokeWidth="2"
        />
        <circle cx="144" cy="94" r="6" fill="currentColor" />
        <circle cx="104" cy="112" r="5" fill="currentColor" />
        <circle cx="190" cy="230" r="6" fill="currentColor" />
      </svg>

      <div className={`doc-container doc-container--wide ${styles.inner}`}>
        {/* Top Conversion Row */}
        <div className={styles.topRow}>
          <h2 className={styles.ctaHeading}>
            Take Control of Your Operations – Start Now!
          </h2>

          <div className={styles.ctaControlsWrap}>
            <div className={styles.pillContainer}>
              <form
                onSubmit={handleInquirySubmit}
                className={styles.emailForm}
                noValidate
              >
                <label htmlFor="footer-email-input" className="sr-only">
                  Enter your work email
                </label>
                {/* Bot trap hidden from assistive tech and visual users */}
                <input
                  type="text"
                  name="company_website"
                  tabIndex={-1}
                  autoComplete="off"
                  aria-hidden="true"
                  className={styles.honeypot}
                  value={honeypot}
                  onChange={(e) => setHoneypot(e.target.value)}
                />
                <input
                  id="footer-email-input"
                  type="email"
                  required
                  placeholder="Enter Your Email"
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value)
                    if (status !== 'idle') setStatus('idle')
                  }}
                  className={styles.emailInput}
                />
                <button
                  type="submit"
                  className={styles.submitIconBtn}
                  disabled={status === 'submitting'}
                  aria-label="Send email inquiry"
                >
                  <ArrowRight size={18} aria-hidden="true" />
                </button>
              </form>

              <a href={CONTACT_INFO.ctaPhoneHref} className={styles.phonePillBtn}>
                <PhoneCall size={17} aria-hidden="true" />
                <span>{CONTACT_INFO.ctaPhoneDisplay}</span>
              </a>
            </div>

            <p
              className={`${styles.feedbackLine} ${
                status === 'error' ? styles.feedbackError : styles.feedbackSuccess
              }`}
              role="status"
              aria-live="polite"
            >
              {feedback}
            </p>
          </div>
        </div>

        {/* Middle 3-Column Directory */}
        <div className={styles.columnsGrid}>
          <div className={styles.column}>
            <h3 className={styles.columnHeading}>
              <span>About Us</span>
              <span className={styles.animatedUnderline} aria-hidden="true" />
            </h3>
            <p className={styles.aboutText}>
              {BRAND_INFO.companyName}, delivers certified
              WorkForce Software, SAP SuccessFactors Employee Central, and enterprise HR
              integration solutions built for global organizations.
            </p>
          </div>

          <div className={styles.column}>
            <h3 className={styles.columnHeading}>
              <span>Quick Links</span>
              <span className={styles.animatedUnderline} aria-hidden="true" />
            </h3>
            <nav aria-label="Footer quick links">
              <ul className={styles.linksList}>
                {UTILITY_LINKS.map((link) => (
                  <li key={link.label}>
                    <a href={link.href} className={styles.footerLink}>
                      <ChevronsRight size={15} className={styles.linkIcon} aria-hidden="true" />
                      <span>{link.label}</span>
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          </div>

          <div className={styles.column}>
            <h3 className={styles.columnHeading}>
              <span>Reach Us</span>
              <span className={styles.animatedUnderline} aria-hidden="true" />
            </h3>
            <address className={styles.addressList}>
              <p className={styles.addressRow}>
                <MapPin size={16} className={styles.contactIcon} aria-hidden="true" />
                <span>{CONTACT_INFO.address}</span>
              </p>
              <a href={CONTACT_INFO.emailHref} className={styles.footerLink}>
                <Mail size={16} className={styles.contactIcon} aria-hidden="true" />
                <span className={styles.wrapEmail}>{CONTACT_INFO.email}</span>
              </a>
              <a href={CONTACT_INFO.primaryPhoneHref} className={styles.footerLink}>
                <Phone size={16} className={styles.contactIcon} aria-hidden="true" />
                <span>{CONTACT_INFO.primaryPhoneDisplay}</span>
              </a>
            </address>
          </div>
        </div>

        {/* Bottom Copyright Bar */}
        <div className={styles.bottomBar}>
          <p className={styles.copyright}>
            &copy; {CURRENT_YEAR} {BRAND_INFO.companyName}. All Rights Reserved.
          </p>
          <a href="#top" className={styles.backToTop}>
            Back to top
          </a>
        </div>
      </div>
    </footer>
  )
}
