import { useEffect, useRef, useState } from 'react'
import { BatteryFull, ChevronDown, Flag, Mail, Play, Target, X } from 'lucide-react'
import { CALENDLY, GUIDE, HOME, INSTAGRAM, PROGRAMME } from '../site'
import { Hl, SkipLink, type Lang } from '../ui'
import { translations } from './i18n'

// Homepage of the redesign. The layout follows adhdwell.io section by section; the sizes live in
// new.css (.wrap2, .t-*, .btn2). Phone values first, "desk:" = 1200px and wider.

/** My own mark: a lightning bolt (energy first) + "Dr Nick" in the blue gradient. */
function Logo({ big = false }: { big?: boolean }) {
  return (
    <span className="inline-flex items-center gap-1.5 desk:gap-2.5">
      <svg
        viewBox="0 0 24 24"
        aria-hidden="true"
        fill="none"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        className={big ? 'size-[30px] desk:size-[44px]' : 'size-[22px] desk:size-[38px]'}
      >
        <defs>
          <linearGradient id={big ? 'logo-b' : 'logo-a'} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#1E90FF" />
            <stop offset="1" stopColor="#00BFFF" />
          </linearGradient>
        </defs>
        <path d="M13 2 4 14h7l-1 8 9-12h-7l1-8z" stroke={`url(#${big ? 'logo-b' : 'logo-a'})`} />
      </svg>
      <span
        className={`bg-gradient-to-r from-dodger to-sky bg-clip-text font-bold leading-none text-transparent ${
          big ? 'text-[28px] desk:text-[44px]' : 'text-[21px] desk:text-[40px]'
        }`}
      >
        Dr Nick
      </span>
    </span>
  )
}

// Fuel, Focus, Finish: one line icon each, in the step-circle blue.
const stageIcons = [BatteryFull, Target, Flag]

const igIcon = (
  <svg viewBox="0 0 24 24" aria-hidden="true" className="size-6" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect x="2.5" y="2.5" width="19" height="19" rx="5.5" />
    <circle cx="12" cy="12" r="4.2" />
    <circle cx="17.5" cy="6.5" r="0.6" fill="currentColor" />
  </svg>
)

export default function App() {
  const [lang, setLang] = useState<Lang>('en')
  const t = translations[lang]
  const zh = lang === 'zh'
  const dialog = useRef<HTMLDialogElement>(null)
  const video = useRef<HTMLVideoElement>(null)

  // /new/?lang=zh opens the Chinese version (the coaching page's 中文 link uses it).
  useEffect(() => {
    if (new URLSearchParams(window.location.search).get('lang') === 'zh') setLang('zh')
  }, [])

  useEffect(() => {
    document.documentElement.lang = zh ? 'zh-TW' : 'en'
  }, [zh])

  const playVideo = () => {
    dialog.current?.showModal()
    video.current?.play().catch(() => {})
  }

  return (
    <>
      <SkipLink />

      {/* 1. Nav: logo, 中文, one button */}
      <header className="sticky top-0 z-40 bg-white shadow-[0_12px_16px_-4px_rgba(16,24,40,0.08),0_4px_6px_-2px_rgba(16,24,40,0.03)]">
        <nav aria-label="Main" className="wrap2 flex h-[76px] items-center justify-between desk:h-[112px]">
          <a href={HOME} aria-label="Dr Nick, home" className="inline-flex min-h-11 items-center">
            <Logo />
          </a>
          <div className="flex items-center gap-2 desk:gap-8">
            <button
              type="button"
              onClick={() => setLang((l) => (l === 'en' ? 'zh' : 'en'))}
              lang={zh ? 'en' : 'zh-TW'}
              aria-label={zh ? 'Switch to English' : '切換成中文'}
              className="inline-flex min-h-11 min-w-11 items-center justify-center text-[14px] leading-5 hover:underline desk:text-[32px] desk:leading-9"
            >
              {zh ? 'EN' : '中文'}
            </button>
            <a
              href={CALENDLY}
              className="inline-flex min-h-11 items-center rounded-lg bg-gold px-3.5 text-[16px] font-semibold leading-5 hover:bg-[#f2cc00] desk:min-h-[60px] desk:px-6 desk:text-[24px]"
            >
              {t.book}
            </a>
          </div>
        </nav>
      </header>

      <main id="main" tabIndex={-1} className="outline-none">
        {/* 2. Hero */}
        <section className="wrap2 flex flex-col items-center pt-8 text-center desk:grid desk:grid-cols-[1fr_344px] desk:items-start desk:gap-x-16 desk:pt-12 desk:text-left">
          <div>
            <h1 className="t-hero max-w-[844px]">
              <Hl text={t.h1} />
            </h1>
            <p className="t-sub mt-6">{t.sub}</p>
            {/* Desktop: side by side, 16px apart. At the full 32px button size the pair is wider than the
                text column, so these two are 20px on desktop. They wrap if a screen is too narrow. */}
            <div className="mt-8 grid gap-4 desk:mt-12 desk:flex desk:flex-wrap">
              <a href={CALENDLY} className="btn2 btn2-gold desk:whitespace-nowrap desk:px-6 desk:py-4 desk:text-[20px] desk:leading-7">
                {t.cta}
              </a>
              <a href={PROGRAMME} className="btn2 btn2-line desk:whitespace-nowrap desk:px-6 desk:py-4 desk:text-[20px] desk:leading-7">
                {t.watch}
              </a>
            </div>
          </div>
          {/* After the text in the code, so on a phone it sits under the buttons. */}
          <img
            src="/assets/new/nick-hero.webp"
            alt="Dr Nick Straw"
            width={720}
            height={720}
            fetchPriority="high"
            className="mt-8 size-[200px] rounded-full object-cover desk:mt-0 desk:size-[344px] desk:self-start"
          />
        </section>

        {/* 3. Credentials row (where his logo strip sits) */}
        <section aria-label="Credentials" className="wrap2 mt-16 desk:mt-20">
          <ul className="grid grid-cols-2 items-start gap-x-4 gap-y-6 text-center text-[22px] font-semibold leading-[30px] text-navy desk:flex desk:items-center desk:justify-center desk:gap-x-5 desk:gap-y-0">
            {t.creds.flatMap((c, i) => [
              i > 0 && (
                <li key={`dot-${c}`} aria-hidden="true" className="hidden desk:block">
                  ·
                </li>
              ),
              <li key={c} className="desk:max-w-[220px] desk:text-balance">
                {c}
              </li>,
            ])}
          </ul>
        </section>

        {/* 4. About */}
        <section
          id="about"
          className="wrap2 mt-16 flex flex-col items-center text-center desk:mt-20 desk:grid desk:grid-cols-[344px_1fr] desk:items-start desk:gap-x-[92px] desk:text-left"
        >
          <img
            src="/assets/new/nick-about.webp"
            alt="Dr Nick"
            width={640}
            height={640}
            loading="lazy"
            className="size-[216px] rounded-full object-cover desk:mt-3 desk:size-[344px]"
          />
          <div>
            <h2 className="t-h mt-12 desk:mt-0">
              <Hl text={t.aboutTitle} />
            </h2>
            <p className="t-sub mt-6 desk:mt-8">{t.aboutBody}</p>
          </div>
        </section>

        {/* 5. How it works */}
        <section className="wrap2 mt-16 desk:mt-[140px]">
          <h2 className="t-h mb-16 desk:mb-14">
            <Hl text={t.howTitle} />
          </h2>
          <ol className="grid gap-14">
            {t.steps.map((s, i) => (
              <li key={s.title} className="flex items-center">
                <span
                  aria-hidden="true"
                  className="flex size-12 shrink-0 items-center justify-center rounded-full bg-sky text-[32px] font-semibold leading-9"
                >
                  {i + 1}
                </span>
                <p className="t-list ml-6">
                  <strong className="font-semibold">{s.title}</strong> {s.text}
                </p>
              </li>
            ))}
          </ol>
          {/* Yellow first, so on a phone it sits on top. Side by side on desktop. */}
          <div className="mt-14 grid gap-4 desk:mt-16 desk:flex desk:flex-wrap">
            <a href={CALENDLY} className="btn2 btn2-gold desk:whitespace-nowrap">
              {t.cta}
            </a>
            <a href={PROGRAMME} className="btn2 btn2-line desk:whitespace-nowrap">
              {t.watch}
            </a>
          </div>
        </section>

        {/* 6. One large testimonial */}
        <section className="mt-16 bg-ice py-[60px] desk:mt-[140px] desk:py-24">
          <div className="wrap2">
            <div className="flex flex-col items-center text-center desk:grid desk:grid-cols-[344px_1fr] desk:items-center desk:gap-x-[103px] desk:text-left">
              <button
                type="button"
                onClick={playVideo}
                aria-label={t.playLabel}
                className="relative size-[216px] shrink-0 rounded-full desk:size-[344px]"
              >
                <img
                  src="/assets/new/zainab-large.webp"
                  alt=""
                  width={688}
                  height={688}
                  loading="lazy"
                  className="size-full rounded-full object-cover"
                />
                <span className="absolute bottom-1 right-1 flex size-14 items-center justify-center rounded-full bg-gold desk:bottom-3 desk:right-3 desk:size-[84px]">
                  <Play className="ml-1 size-6 fill-current desk:size-9" aria-hidden="true" />
                </span>
              </button>
              <div>
                <p className="t-list mt-12 font-semibold desk:mt-0">{t.result}</p>
                <p className="mt-6 text-[20px] font-medium leading-[30px] desk:text-[24px] desk:leading-7">
                  {t.resultWho}
                </p>
              </div>
            </div>
            <figure className="mt-12 border-t border-navy/20 pt-10 text-center desk:mt-16 desk:pt-12">
              <blockquote className="text-[20px] leading-[30px] desk:text-[24px] desk:leading-9">{t.jaredQuote}</blockquote>
              <figcaption className="mt-3 text-[18px] font-medium leading-7 desk:text-[20px]">{t.jaredWho}</figcaption>
            </figure>
          </div>
        </section>

        <dialog
          ref={dialog}
          onClose={() => video.current?.pause()}
          onClick={(e) => e.target === dialog.current && dialog.current?.close()}
          className="m-auto max-h-[92vh] overflow-visible bg-transparent p-0 backdrop:bg-navy/70"
        >
          <video
            ref={video}
            src="/assets/zainab-testimonial.mp4"
            poster="/assets/new/zainab-large.webp"
            controls
            playsInline
            preload="none"
            className="max-h-[88vh] w-auto max-w-[92vw] rounded-2xl bg-ice"
          />
          <button
            type="button"
            onClick={() => dialog.current?.close()}
            aria-label={t.closeLabel}
            className="absolute right-2 top-2 flex size-12 items-center justify-center rounded-full bg-white text-navy"
          >
            <X className="size-6" aria-hidden="true" />
          </button>
        </dialog>

        {/* 7. Fuel, Focus, Finish cards */}
        <section className="wrap2 mt-16 desk:mt-[140px]">
          <h2 className="t-xl desk:text-center">
            <Hl text={t.methodTitle} />
          </h2>
          <div className="mt-14 grid gap-12 md:grid-cols-3 md:gap-8 desk:mt-[104px]">
            {t.stages.map((s, i) => {
              const Icon = stageIcons[i]
              return (
                <a key={s.name} href={PROGRAMME} className="group block">
                  <Icon aria-hidden="true" strokeWidth={1.5} className="mx-auto size-16 text-sky" />
                  <p className="t-card mt-6 text-center group-hover:underline desk:mt-5">
                    <span className="text-dodger">{s.name}</span> {s.line}
                  </p>
                </a>
              )
            })}
          </div>
        </section>

        {/* 9. FAQ */}
        <section className="wrap2 mt-16 desk:mt-[140px]">
          <h2 className="t-h mb-6 desk:mb-24">
            <Hl text={t.faqTitle} />
          </h2>
          <div className="divide-y divide-navy/20 rounded-[32px] bg-ice">
            {t.faqs.map((f) => (
              <details key={f.q} className="group">
                <summary className="t-faq flex cursor-pointer list-none items-center justify-between gap-4 p-6 font-semibold desk:px-10 desk:py-12">
                  {f.q}
                  <ChevronDown className="size-6 shrink-0 group-open:rotate-180 desk:size-9" aria-hidden="true" />
                </summary>
                <p className="t-faq px-6 pb-6 desk:px-10 desk:pb-[60px] desk:pt-2">{f.a}</p>
              </details>
            ))}
          </div>
        </section>

        {/* 10. Closing CTA, then the guide where his newsletter row sits */}
        <section id="contact" className="wrap2 mt-16 desk:mt-[140px]">
          <h2 className="t-h max-w-[898px]">
            <Hl text={t.finalTitle} />
          </h2>
          <div className="mt-8 grid gap-4 desk:mt-12 desk:flex desk:flex-wrap">
            <a href={CALENDLY} className="btn2 btn2-gold desk:whitespace-nowrap">
              {t.cta}
            </a>
            <a href={PROGRAMME} className="btn2 btn2-line desk:whitespace-nowrap">
              {t.watch}
            </a>
          </div>
        </section>

        <section id="ebook" className="mt-16 bg-ice px-6 pb-8 pt-10 text-center desk:mt-[140px] desk:pb-[120px] desk:pt-20">
          <h2 className="t-h4">{t.guideTitle}</h2>
          <p className="mx-auto mt-2 max-w-[716px] text-[18px] leading-7 desk:text-[20px] desk:leading-[30px]">
            {t.guideBody}
          </p>
          <a
            href={GUIDE}
            className="mt-6 inline-flex min-h-14 w-full items-center justify-center rounded-lg bg-gold px-6 text-[18px] font-semibold hover:bg-[#f2cc00] desk:w-auto"
          >
            {t.guideLink}
          </a>
        </section>
      </main>

      {/* 11. Footer */}
      <footer className="bg-white py-8 desk:py-[43px]">
        <div className="wrap2 desk:flex desk:items-start desk:justify-between">
          <div>
            <a href={HOME} aria-label="Dr Nick, home" className="inline-flex">
              <Logo big />
            </a>
            <p className="mt-4 text-[16px] leading-6 desk:mt-3">{t.rights}</p>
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
                  ['/blog/', t.footBlog],
                  ['/quiz/', t.footQuiz],
                  [INSTAGRAM, 'Instagram'],
                  ['/recommended-practitioners/', t.footPractitioners],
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
    </>
  )
}
