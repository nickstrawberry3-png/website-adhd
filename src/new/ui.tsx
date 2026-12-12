import type { ReactNode } from 'react'
import { Mail } from 'lucide-react'
import { HOME, INSTAGRAM, bookLink } from './site'

export type Lang = 'en' | 'zh'

export const h1c = 'text-[2rem] sm:text-5xl lg:text-[3.5rem]'
export const h2c = 'text-[1.875rem] sm:text-[2.5rem] lg:text-5xl'
export const wrap = 'mx-auto max-w-5xl'
export const pad = 'px-5 py-16 sm:px-8 lg:py-24'

const gold = 'bg-gold font-bold text-navy hover:bg-[#f2cc00]'

/** Turns "[[words]]" into the blue highlight. Big headings only: the blue is too pale for small text. */
export function Hl({ text }: { text: string }) {
  return (
    <>
      {text.split(/\[\[|\]\]/).map((part, i) =>
        i % 2 ? (
          <span key={i} className="inline-block text-dodger">
            {part}
          </span>
        ) : (
          part
        ),
      )}
    </>
  )
}

/** The one button style on the site. Always books the Focus Audit. */
export function BookButton({
  children = 'Book Your Free Focus Audit',
  className = '',
}: {
  children?: ReactNode
  className?: string
}) {
  return (
    <a
      href={bookLink('quiz', 'result')}
      className={`inline-flex min-h-14 items-center justify-center rounded-xl px-7 py-3 text-center text-lg ${gold} ${className}`}
    >
      {children}
    </a>
  )
}

export const submitClass = `inline-flex min-h-14 w-full items-center justify-center rounded-xl px-7 text-lg ${gold}`

export function SkipLink() {
  return (
    <a
      href="#main"
      className="sr-only z-50 rounded-xl bg-navy px-4 py-2 font-semibold text-white focus:not-sr-only focus:fixed focus:left-4 focus:top-4"
    >
      Skip to content
    </a>
  )
}

/** My own mark: a stethoscope (Lucide icon, ISC licence) + "Dr Nick", with ONE gradient (#1E90FF to #00A88A) running
    across both: the icon is the first fifth of the logo, so its gradient ends at 120 of its 24 units, and the text
    picks the same gradient up from -33% of its own width. big = the footer one, white on the band. */
export function Logo({ big = false }: { big?: boolean }) {
  return (
    <span className="inline-flex items-center gap-1.5 desk:gap-2.5">
      <svg
        viewBox="0 0 24 24"
        aria-hidden="true"
        fill="none"
        stroke={big ? '#FFFFFF' : 'url(#logo-a)'}
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        className={big ? 'size-[30px] desk:size-[44px]' : 'size-[22px] desk:size-[38px]'}
      >
        {!big && (
          <defs>
            {/* userSpaceOnUse: the two straight lines have no width, so a box-based gradient would not paint them. */}
            <linearGradient id="logo-a" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="120" y2="0">
              <stop offset="0" stopColor="#1E90FF" />
              <stop offset="1" stopColor="#00A88A" />
            </linearGradient>
          </defs>
        )}
        <path d="M11 2v2" />
        <path d="M5 2v2" />
        <path d="M5 3H4a2 2 0 0 0-2 2v4a6 6 0 0 0 12 0V5a2 2 0 0 0-2-2h-1" />
        <path d="M8 15a6 6 0 0 0 12 0v-3" />
        <circle cx="20" cy="10" r="2" />
      </svg>
      <span
        className={`font-bold leading-none ${
          big
            ? 'text-[28px] text-white desk:text-[44px]'
            : 'bg-[linear-gradient(90deg,#1E90FF_-33%,#00A88A_100%)] bg-clip-text text-[21px] text-transparent desk:text-[40px]'
        }`}
      >
        Dr Nick
      </span>
    </span>
  )
}

// The one line under every yellow booking button.
export const note = 'text-[16px] leading-6 text-navy'

// The name under a result or quote: small and grey, 8px under its text.
export const who = 'mt-2 text-[18px] font-normal leading-7 text-[#5A5F73]'

// Every yellow booking button is the hero size on desktop (18px text, 62px tall; 16px text under 1280px wide).
export const bookSize = 'desk:whitespace-nowrap desk:px-4 desk:py-4 desk:text-[16px] desk:leading-7 xl:px-5 xl:text-[18px]'

const igIcon = (
  <svg viewBox="0 0 24 24" aria-hidden="true" className="size-6" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect x="2.5" y="2.5" width="19" height="19" rx="5.5" />
    <circle cx="12" cy="12" r="4.2" />
    <circle cx="17.5" cy="6.5" r="0.6" fill="currentColor" />
  </svg>
)


const langClass =
  'inline-flex min-h-11 min-w-11 items-center justify-center text-[14px] leading-5 hover:underline desk:text-[32px] desk:leading-9'

/** Nav: logo, 中文, one button (16px text, 48px tall: smaller than the hero button). With no onToggleLang, 中文
    opens the Chinese homepage. */
export function SiteNav({
  zh = false,
  book = 'Free Focus Audit',
  page,
  onToggleLang,
}: {
  zh?: boolean
  book?: string
  /** Which page this nav is on, for the booking link's tracking tags. */
  page: string
  onToggleLang?: () => void
}) {
  return (
    <header className="sticky top-0 z-40 bg-white shadow-[0_12px_16px_-4px_rgba(16,24,40,0.08),0_4px_6px_-2px_rgba(16,24,40,0.03)]">
      <nav aria-label="Main" className="wrap2 flex h-[76px] items-center justify-between desk:h-[112px]">
        <a href={HOME} aria-label="Dr Nick, home" className="inline-flex min-h-11 items-center">
          <Logo />
        </a>
        <div className="flex items-center gap-2 desk:gap-8">
          {onToggleLang ? (
            <button
              type="button"
              onClick={onToggleLang}
              lang={zh ? 'en' : 'zh-TW'}
              aria-label={zh ? 'Switch to English' : '切換成中文'}
              className={langClass}
            >
              {zh ? 'EN' : '中文'}
            </button>
          ) : (
            <a href={`${HOME}?lang=zh`} lang="zh-TW" className={langClass}>
              中文
            </a>
          )}
          <a
            href={bookLink(page, 'nav')}
            className="inline-flex min-h-12 items-center whitespace-nowrap rounded-lg bg-sun px-3.5 text-[16px] font-semibold leading-5 hover:bg-[#f5b800] desk:px-5"
          >
            {book}
          </a>
        </div>
      </nav>
    </header>
  )
}

/** The yellow booking button (hero size) with the one small line under it. */
export function Book({ page, button, className = '' }: { page: string; button: string; className?: string }) {
  return (
    <div className={`grid gap-3 ${className}`}>
      <a href={bookLink(page, button)} className={`btn2 btn2-gold ${bookSize}`}>
        Book Your Free Focus Audit
      </a>
      <p className={note}>Free, 45 to 60 minutes. You leave with a plan, whether you work with me or not.</p>
    </div>
  )
}

const footEn = {
  blog: 'Blog',
  quiz: 'Focus Quiz',
  practitioners: 'Recommended practitioners',
  rights: '© 2026 Dr Nick. All rights reserved.',
}

/** Footer: blue-to-green band, white text. */
export function SiteFooter({ labels = footEn }: { labels?: typeof footEn }) {
  return (
    <footer className="foot-grad py-8 font-semibold text-white desk:py-[43px]">
      <div className="wrap2 desk:flex desk:items-start desk:justify-between">
        <div>
          <a href={HOME} aria-label="Dr Nick, home" className="inline-flex">
            <Logo big />
          </a>
          <p className="mt-4 text-[16px] leading-6 desk:mt-3">{labels.rights}</p>
        </div>
        <div className="mt-6 desk:mt-0 desk:text-right">
          <p className="flex gap-2 desk:justify-end">
            <a href={INSTAGRAM} target="_blank" rel="noopener me" aria-label="Instagram" className="flex size-11 items-center justify-center">
              {igIcon}
            </a>
            <a href="mailto:nick@drnickstraw.com" aria-label="Email nick@drnickstraw.com" className="flex size-11 items-center justify-center">
              <Mail className="size-6" aria-hidden="true" />
            </a>
          </p>
          <p className="mt-2 flex flex-wrap gap-x-6 text-[16px] leading-6 desk:justify-end desk:gap-x-10">
            {(
              [
                ['/blog/', labels.blog],
                ['/quiz/', labels.quiz],
                [INSTAGRAM, 'Instagram'],
                ['/recommended-practitioners/', labels.practitioners],
              ] as const
            ).map(([href, label]) => (
              <a key={href} href={href} className="inline-flex min-h-11 items-center hover:underline">
                {label}
              </a>
            ))}
          </p>
        </div>
      </div>
    </footer>
  )
}
