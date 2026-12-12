import { useEffect, useRef, useState } from 'react'
import { Award, BatteryFull, Check, ChevronDown, Flag, GraduationCap, Play, Stethoscope, Target, X } from 'lucide-react'
import { CALENDLY, GUIDE, PROGRAMME } from '../site'
import { Hl, SiteFooter, SiteNav, SkipLink, bookSize, note, who, type Lang } from '../ui'
import { translations } from './i18n'

// Homepage of the redesign. The layout follows adhdwell.io section by section; the sizes live in
// new.css (.wrap2, .t-*, .btn2). Phone values first, "desk:" = 1200px and wider.

// Fuel, Focus, Finish: one line icon each, in the step-circle blue.
const stageIcons = [BatteryFull, Target, Flag]

// Instagram line icon in the same drawing style as the Lucide ones (Lucide no longer ships brand icons).
function InstagramIcon({ className, strokeWidth = 2 }: { className?: string; strokeWidth?: number }) {
  return (
    <svg
      viewBox="0 0 24 24"
      aria-hidden="true"
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      <rect x="2" y="2" width="20" height="20" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <path d="M17.5 6.5h.01" />
    </svg>
  )
}

// Credentials row: one icon per item, in the order of t.creds (degree, doctor, coaching body, Instagram).
const credIcons = [GraduationCap, Stethoscope, Award, InstagramIcon]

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

  // Booking links with tracking tags: which page (English or Chinese homepage) and which button. Same format as
  // bookLink in site.ts.
  const page = zh ? 'chinese' : 'homepage'
  const book = (button: string) => `${CALENDLY}?utm_source=website&utm_medium=${page}&utm_content=${button}`

  const playVideo = () => {
    dialog.current?.showModal()
    video.current?.play().catch(() => {})
  }

  return (
    <>
      <SkipLink />

      <SiteNav zh={zh} page={page} book={t.book} onToggleLang={() => setLang((l) => (l === 'en' ? 'zh' : 'en'))} />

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
                <a href={book('hero')} className={`btn2 btn2-gold ${bookSize}`}>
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

        {/* 3. Credentials row: 64px under the hero and 64px above the next band. Four equal columns on desktop,
            2 x 2 on phones. Each item = a 32px blue line icon, then the text 12px under it (18px semibold). */}
        <section aria-label="Credentials" className="wrap2 mt-16">
          <ul className="grid grid-cols-2 gap-x-4 gap-y-8 text-center text-[18px] font-semibold leading-7 text-navy desk:grid-cols-4 desk:gap-x-8">
            {t.creds.map((c, i) => {
              const Icon = credIcons[i]
              return (
                <li key={c} className="flex flex-col items-center">
                  <Icon aria-hidden="true" strokeWidth={1.5} className="size-8 text-dodger" />
                  <span className="mt-3">{c}</span>
                </li>
              )
            })}
          </ul>
        </section>

        {/* 4. Testimonial band, straight after the credentials: Zainab (video), Emma, then Jared */}
        <section className="mt-16 bg-ice py-16">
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
              <figcaption className="mt-4 flex items-center justify-center gap-3 text-left desk:justify-start">
                <img src="/assets/new/jared.webp" alt="" width={64} height={64} loading="lazy" className="size-16 shrink-0 rounded-full object-cover" />
                <span className="text-[18px] font-normal leading-7 text-[#5A5F73] desk:whitespace-nowrap">{t.jaredWho}</span>
              </figcaption>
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
            <a href={book('how-it-works')} className={`btn2 btn2-gold ${bookSize}`}>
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
            <a href={book('final')} className={`btn2 btn2-gold ${bookSize}`}>
              {t.cta}
            </a>
            <p className={note}>{t.ctaNote}</p>
          </div>
        </section>

        {/* Guide: the Gumroad cover on the left, text on the right; stacked on phones. The picture is cropped above
            the cover's bottom strip, which says "MD & Life Coach" (he is MBChB): do not show that strip. */}
        <section id="ebook" className="mt-16 bg-ice py-10 desk:mt-[140px] desk:py-20">
          <div className="wrap2 flex flex-col items-center desk:grid desk:grid-cols-[344px_1fr] desk:items-center desk:gap-x-[92px]">
            <img
              src="/assets/new/guide-cover.webp"
              alt={t.guideLabel}
              width={500}
              height={490}
              loading="lazy"
              className="w-[240px] rounded-2xl desk:w-[344px]"
            />
            <div className="mt-8 w-full desk:mt-0">
              <p className="text-[16px] font-semibold uppercase leading-6 tracking-[0.08em]">{t.guideLabel}</p>
              <h2 className="t-h4 mt-2">{t.guideTitle}</h2>
              <ul className="mt-6 grid gap-3 text-[18px] leading-7 desk:text-[20px] desk:leading-[30px]">
                {t.guidePoints.map((p) => (
                  <li key={p} className="flex items-start gap-3">
                    <Check aria-hidden="true" strokeWidth={2.5} className="mt-1 size-5 shrink-0 text-dodger desk:mt-[5px]" />
                    <span>{p}</span>
                  </li>
                ))}
              </ul>
              <a
                href={GUIDE}
                className="mt-8 inline-flex min-h-14 w-full items-center justify-center rounded-lg border-2 border-navy bg-white px-6 text-[18px] font-semibold hover:underline desk:w-auto"
              >
                {t.guideLink}
              </a>
            </div>
          </div>
        </section>
      </main>

      <SiteFooter
        labels={{ blog: t.footBlog, quiz: t.footQuiz, practitioners: t.footPractitioners, rights: t.rights }}
      />
    </>
  )
}
