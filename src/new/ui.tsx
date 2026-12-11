import type { ReactNode } from 'react'
import { CALENDLY, HOME, INSTAGRAM } from './site'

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
      href={CALENDLY}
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

/** Logo left, then Blog, 中文 and one button. With no onToggleLang, 中文 opens the Chinese homepage. */
export function Nav({ lang = 'en', onToggleLang }: { lang?: Lang; onToggleLang?: () => void }) {
  const zh = lang === 'zh'
  const item =
    'inline-flex min-h-12 items-center rounded-lg px-2.5 text-base font-medium text-navy hover:underline sm:px-4 sm:text-lg'
  return (
    <header className="sticky top-0 z-40 bg-white shadow-[0_1px_8px_rgba(26,26,46,0.12)]">
      <nav
        aria-label="Main"
        className="mx-auto flex max-w-6xl items-center justify-between gap-2 px-4 py-2.5 sm:px-8 sm:py-3"
      >
        <a href={HOME} className="inline-flex min-h-12 shrink-0 items-center text-lg font-bold text-navy sm:text-2xl">
          Dr Nick<span className="max-[430px]:hidden">&nbsp;Straw</span>
        </a>
        <div className="flex items-center gap-0.5 sm:gap-2">
          <a href="/blog/" className={item}>
            {zh ? '部落格' : 'Blog'}
          </a>
          {onToggleLang ? (
            <button
              type="button"
              onClick={onToggleLang}
              lang={zh ? 'en' : 'zh-TW'}
              aria-label={zh ? 'Switch to English' : '切換成中文'}
              className={item}
            >
              {zh ? 'EN' : '中文'}
            </button>
          ) : (
            <a href={`${HOME}?lang=zh`} lang="zh-TW" className={item}>
              中文
            </a>
          )}
          <a
            href={CALENDLY}
            className={`ml-1 inline-flex min-h-12 items-center rounded-xl px-4 text-base sm:ml-2 sm:px-6 sm:text-lg ${gold}`}
          >
            {zh ? '預約通話' : 'Book a call'}
          </a>
        </div>
      </nav>
    </header>
  )
}

export type Quote = { img?: string; quote: string; who: string; role?: string }

/** Pale band of short testimonials, with round photos when there are any. */
export function Proof({ items, label }: { items: Quote[]; label: string }) {
  return (
    <section aria-label={label} className="bg-band px-5 py-14 sm:px-8 lg:py-20">
      <div className="mx-auto grid max-w-6xl gap-12 md:grid-cols-3 md:gap-8">
        {items.map((q) => (
          <figure key={q.who} className="flex flex-col items-center text-center">
            {q.img && (
              <img
                src={q.img}
                alt=""
                width={112}
                height={112}
                loading="lazy"
                className="mb-5 size-28 rounded-full object-cover"
              />
            )}
            <blockquote className="text-lg leading-relaxed">{q.quote}</blockquote>
            <figcaption className="mt-4 text-base">
              <span className="block font-bold">{q.who}</span>
              {q.role}
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  )
}

/** Numbered steps: sky blue circles with dark numbers. */
export function Steps({ items }: { items: { title?: string; text: string }[] }) {
  return (
    <ol className="mt-8 grid gap-6">
      {items.map((s, i) => (
        <li key={i} className="flex items-start gap-4">
          <span
            aria-hidden="true"
            className="flex size-10 shrink-0 items-center justify-center rounded-full bg-sky text-xl font-bold text-navy"
          >
            {i + 1}
          </span>
          <p className="pt-0.5 text-lg sm:text-xl">
            {s.title && <strong className="block font-semibold">{s.title}</strong>}
            {s.text}
          </p>
        </li>
      ))}
    </ol>
  )
}

export function Footer({ lang = 'en' }: { lang?: Lang }) {
  const zh = lang === 'zh'
  const link = 'inline-flex min-h-12 items-center px-3 underline underline-offset-4 hover:no-underline'
  return (
    <footer className="px-5 pb-10 pt-6 text-center text-base">
      <p className="flex flex-wrap justify-center">
        <a href="/quiz/" className={link}>
          {zh ? '專注力測驗' : 'Focus Quiz'}
        </a>
        <a href={INSTAGRAM} target="_blank" rel="noopener me" className={link}>
          Instagram
        </a>
        <a href="/recommended-practitioners/" className={link}>
          {zh ? '推薦的專業人士' : 'Recommended practitioners'}
        </a>
      </p>
      <p className="mt-2">{zh ? '© 2026 Dr Nick. 版權所有。' : '© 2026 Dr Nick. All rights reserved.'}</p>
    </footer>
  )
}
