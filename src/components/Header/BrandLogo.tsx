import { BRAND_INFO } from '../../data/navigation'

export function BrandLogo() {
  return (
    <span className="inline-flex flex-col items-center gap-0.5 select-none">
      <svg
        width="68"
        height="48"
        viewBox="0 0 84 58"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        {/* Stylized global network curves inside emblem */}
        <circle
          cx="40"
          cy="29"
          r="14"
          stroke="var(--color-secondary)"
          strokeWidth="1.75"
          opacity="0.22"
        />
        <ellipse
          cx="40"
          cy="29"
          rx="7"
          ry="14"
          stroke="var(--color-secondary)"
          strokeWidth="1.5"
          opacity="0.25"
        />
        <path
          d="M26 29h28"
          stroke="var(--color-secondary)"
          strokeWidth="1.5"
          opacity="0.22"
        />
        {/* Crisp enterprise D */}
        <path
          d="M12 10h16c12.15 0 21 8.507 21 19s-8.85 19-21 19H12V10Z"
          stroke="var(--color-primary)"
          strokeWidth="7"
          strokeLinejoin="round"
        />
        {/* Bold numeral 1 for DigiDreamsOne */}
        <path
          d="M57 18l9-6v36"
          stroke="var(--color-secondary)"
          strokeWidth="7"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
      <span className="flex flex-col items-center leading-none tracking-tight">
        <span
          className="text-[11px] font-extrabold tracking-[0.04em]"
          style={{ color: 'var(--color-primary)' }}
        >
          {BRAND_INFO.wordmarkTop}
        </span>
        <span
          className="text-[9px] font-bold tracking-[0.14em]"
          style={{ color: 'var(--color-secondary)' }}
        >
          {BRAND_INFO.wordmarkBottom}
        </span>
      </span>
    </span>
  )
}
