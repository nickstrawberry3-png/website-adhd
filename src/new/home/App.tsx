import { useEffect, useRef, useState } from 'react'
import { BatteryFull, ChevronDown, Flag, Mail, Play, Target, X } from 'lucide-react'
import { CALENDLY, GUIDE, HOME, INSTAGRAM, PROGRAMME } from '../site'
import { Hl, SkipLink, type Lang } from '../ui'
import { translations } from './i18n'

// Homepage of the redesign. The layout follows adhdwell.io section by section; the sizes live in
// new.css (.wrap2, .t-*, .btn2). Phone values first, "desk:" = 1200px and wider.

/** My own mark: a stethoscope (Lucide icon, ISC licence) + "Dr Nick", with ONE gradient (#1E90FF to #00A88A) running
    across both: the icon is the first fifth of the logo, so its gradient ends at 120 of its 24 units, and the text
    picks the same gradient up from -33% of its own width. big = the footer one, white on the band. */
function Logo({ big = false }: { big?: boolean }) {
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
const note = 'text-[16px] leading-6 text-navy'

// The name under a result or quote: small and grey, 8px under its text.
const who = 'mt-2 text-[18px] font-normal leading-7 text-[#5A5F73]'

// Every yellow booking button is the hero size on desktop (18px text, 62px tall; 16px text under 1280px wide).
const bookSize = 'desk:whitespace-nowrap desk:px-4 desk:py-4 desk:text-[16px] desk:leading-7 xl:px-5 xl:text-[18px]'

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

      {/* 1. Nav: logo, 中文, one button (16px text, 48px tall: smaller than the hero button) */}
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
              className="inline-flex min-h-12 items-center whitespace-nowrap rounded-lg bg-sun px-3.5 text-[16px] font-semibold leading-5 hover:bg-[#f5b800] desk:px-5"
            >
              {t.book}
            </a>
          </div>
        </nav>
      </header>

      <main id="main" tabIndex={-1} className="outline-none">
        {/* 2. Hero: pale blue wash, full width, fading to white. The first screen shows only the hero. */}
        <section className="hero-wash pt-8 desk:pb-16 desk:pt-14">
          <div className="wrap2 flex flex-col items-center text-center desk:grid desk:grid-cols-[1fr_400px] desk:items-center desk:gap-x-12 desk:text-left">
            <div className="min-w-0 desk:flex desk:min-h-[360px] desk:flex-col desk:justify-center">
              <h1 className="t-hero max-w-[844px]">
                <Hl text={t.h1} />
              </h1>
              <p className="t-sub mt-6 desk:text-[24px] desk:leading-9">{t.sub}</p>
              {/* Desktop: side by side, 16px apart, 62px tall. At the full 32px button size the pair is wider than
                  the text column, so these two are 18px on desktop (16px on windows under 1280px, so they stay side by side). The small line sits under the yellow button:
                  between the two buttons on a phone, under the row on desktop. */}
              <div className="mt-8 grid gap-x-4 gap-y-3 desk:flex desk:flex-wrap">
                <a href={CALENDLY} className={`btn2 btn2-gold ${bookSize}`}>
                  {t.cta}
                </a>
                <p className={`${note} desk:order-last desk:basis-full xl:whitespace-nowrap`}>{t.ctaNote}</p>
                <a href={PROGRAMME} className={`btn2 btn2-line mt-1 desk:mt-0 ${bookSize}`}>
                  {t.watch}
                </a>
              </div>
            </div>
            {/* After the text in the code, so on a phone it sits under the buttons. On desktop the -200px margins
                take it out of the row height: the row is as tall as the text, and the photo is centred on it. */}
            <img
              src="/assets/new/nick-hero-cut.webp"
              alt="Dr Nick Straw"
              width={720}
              height={720}
              fetchPriority="high"
              className="photo-grad mt-8 size-[200px] rounded-full object-cover desk:-my-[200px] desk:size-[400px]"
            />
          </div>
        </section>

        {/* 3. Credentials row (where his logo strip sits): 96px under the hero on desktop, 48px on phones.
            Desktop = one row, every item on one line, 18px, 32px gaps and no dots (with dots the row is wider
            than the 1088px content area at 1280). Windows under 1280px wide use 16px so the row still fits. */}
        <section aria-label="Credentials" className="wrap2 mt-12 desk:mt-24">
          <ul className="grid grid-cols-2 items-start gap-x-4 gap-y-6 text-center text-[22px] font-semibold leading-[30px] text-navy desk:flex desk:items-center desk:justify-center desk:gap-x-8 desk:gap-y-0 desk:text-[16px] desk:leading-7 xl:text-[18px]">
            {t.creds.map((c) => (
              <li key={c} className="desk:whitespace-nowrap">
                {c}
              </li>
            ))}
          </ul>
        </section>

        {/* 4. Testimonial band, straight after the credentials: Zainab (video), Emma, then Jared */}
        <section className="mt-16 bg-ice py-[60px] desk:mt-20 desk:py-24">
          <div className="wrap2">
            <div className="flex flex-col items-center text-center desk:grid desk:grid-cols-[344px_1fr] desk:items-center desk:gap-x-[103px] desk:text-left">
              <button
                type="button"
                onClick={playVideo}
                aria-label={t.playLabel}
                className="group relative size-[216px] shrink-0 rounded-full desk:size-[344px]"
              >
                <img
                  src="/assets/new/zainab-large.webp"
                  alt=""
                  width={688}
                  height={688}
                  loading="lazy"
                  className="size-full rounded-full object-cover"
                />
                <span className="absolute bottom-1 right-1 flex size-14 items-center justify-center rounded-full bg-sun group-hover:bg-[#f5b800] desk:bottom-3 desk:right-3 desk:size-[84px]">
                  <Play className="ml-1 size-6 fill-current desk:size-9" aria-hidden="true" />
                </span>
              </button>
              <div>
                <p className="t-list mt-12 font-semibold desk:mt-0">{t.result}</p>
                <p className={who}>{t.resultWho}</p>
                <p className="t-list mt-10 font-semibold">{t.result2}</p>
                <p className={who}>{t.result2Who}</p>
              </div>
            </div>
            <figure className="mt-12 border-t border-navy/20 pt-10 text-center desk:mt-16 desk:pt-12 desk:text-left">
              <span aria-hidden="true" className="block h-10 font-[Georgia,serif] text-[64px] font-bold leading-[64px] text-dodger">
                “
              </span>
              <blockquote className="text-[20px] font-medium leading-[30px] text-navy desk:text-[28px] desk:leading-10">
                {t.jaredQuote}
              </blockquote>
              <figcaption className={who}>{t.jaredWho}</figcaption>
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

        {/* 5. About */}
        <section
          id="about"
          className="wrap2 mt-16 flex flex-col items-center text-center desk:mt-[140px] desk:grid desk:grid-cols-[344px_1fr] desk:items-start desk:gap-x-[92px] desk:text-left"
        >
          <img
            src="/assets/new/nick-about-cut.webp"
            alt="Dr Nick"
            width={720}
            height={720}
            loading="lazy"
            className="photo-grad size-[216px] rounded-full object-cover desk:mt-3 desk:size-[344px]"
          />
          <div>
            <h2 className="t-h mt-12 desk:mt-0">
              <Hl text={t.aboutTitle} />
            </h2>
            {t.aboutBody.map((para, i) => (
              <p key={para} className={`t-sub ${i === 0 ? 'mt-6 desk:mt-8' : 'mt-5'}`}>
                {para}
              </p>
            ))}
          </div>
        </section>

        {/* 6. How it works */}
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
          <div className="mt-14 grid gap-3 desk:mt-16 desk:justify-items-start">
            <a href={CALENDLY} className={`btn2 btn2-gold ${bookSize}`}>
              {t.cta}
            </a>
            <p className={note}>{t.ctaNote}</p>
          </div>
        </section>

        {/* 7. Fuel, Focus, Finish cards */}
        <section className="wrap2 mt-16 desk:mt-[140px]">
          <h2 className="t-xl desk:text-center">
            <Hl text={t.methodTitle} />
          </h2>
          <div className="mt-14 grid gap-12 md:grid-cols-3 md:gap-8 desk:mt-[104px]">
            {t.stages.map((s, i) => {
              const Icon = stageIcons[i]
              return (
                <div key={s.name}>
                  <Icon aria-hidden="true" strokeWidth={1.5} className="mx-auto size-16 text-sky" />
                  <p className="t-card mt-6 text-center desk:mt-5">
                    <span className="text-dodger">{s.name}</span> {s.line}
                  </p>
                </div>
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
          <div className="mt-8 grid gap-3 desk:mt-12 desk:justify-items-start">
            <a href={CALENDLY} className={`btn2 btn2-gold ${bookSize}`}>
              {t.cta}
            </a>
            <p className={note}>{t.ctaNote}</p>
          </div>
        </section>

        <section id="ebook" className="mt-16 bg-ice px-6 pb-8 pt-10 text-center desk:mt-[140px] desk:pb-[120px] desk:pt-20">
          <h2 className="t-h4">{t.guideTitle}</h2>
          <p className="mx-auto mt-2 max-w-[716px] text-[18px] leading-7 desk:text-[20px] desk:leading-[30px]">
            {t.guideBody}
          </p>
          <a
            href={GUIDE}
            className="mt-6 inline-flex min-h-14 w-full items-center justify-center rounded-lg border-2 border-navy bg-white px-6 text-[18px] font-semibold hover:underline desk:w-auto"
          >
            {t.guideLink}
          </a>
        </section>
      </main>

      {/* 11. Footer */}
      <footer className="foot-grad py-8 font-semibold text-white desk:py-[43px]">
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
