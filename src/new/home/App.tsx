import { useEffect, useState } from 'react'
import { Mail } from 'lucide-react'
import { FORMSPREE, GUIDE, PROGRAMME } from '../site'
import { BookButton, Footer, Hl, Nav, Proof, SkipLink, Steps, h1c, h2c, pad, submitClass, wrap, type Lang } from '../ui'
import { translations } from './i18n'

const field = 'w-full rounded-xl border-2 border-navy/60 bg-white px-4 text-lg text-navy placeholder:text-navy/70'
const label = 'mb-1.5 block text-base font-semibold'

export default function App() {
  const [lang, setLang] = useState<Lang>('en')
  const t = translations[lang]

  // /new/?lang=zh opens the Chinese version (the coaching page's 中文 link uses it).
  useEffect(() => {
    if (new URLSearchParams(window.location.search).get('lang') === 'zh') setLang('zh')
  }, [])

  useEffect(() => {
    document.documentElement.lang = lang === 'zh' ? 'zh-TW' : 'en'
  }, [lang])

  return (
    <>
      <SkipLink />
      <Nav lang={lang} onToggleLang={() => setLang((l) => (l === 'en' ? 'zh' : 'en'))} />

      <main id="main" tabIndex={-1} className="outline-none">
        {/* 1. Hero */}
        <section className="px-5 pb-14 pt-8 sm:px-8 lg:pb-20 lg:pt-20">
          <div className="mx-auto grid max-w-6xl items-center gap-7 lg:grid-cols-[1.35fr_1fr] lg:gap-14">
            <img
              src="/assets/new/nick-hero.webp"
              alt="Dr Nick Straw"
              width={720}
              height={720}
              fetchPriority="high"
              className="mx-auto size-36 rounded-full object-cover sm:size-56 lg:order-last lg:size-[22rem]"
            />
            <div className="text-center lg:text-left">
              <h1 className={h1c}>
                <Hl text={t.h1} />
              </h1>
              <p className="mt-5 text-xl">{t.sub}</p>
              <BookButton className="mt-7 w-full sm:w-auto">{t.cta}</BookButton>
              <p className="mt-5 text-base">{t.cred}</p>
            </div>
          </div>
        </section>

        {/* 2. Proof band */}
        <Proof items={t.proof} label={t.proofLabel} />

        {/* 3. How it works */}
        <section className={pad}>
          <div className={wrap}>
            <h2 className={h2c}>
              <Hl text={t.howTitle} />
            </h2>
            <Steps items={t.steps} />
            <BookButton className="mt-10 w-full sm:w-auto">{t.cta}</BookButton>
          </div>
        </section>

        {/* 4. About */}
        <section id="about" className="px-5 pb-16 sm:px-8 lg:pb-24">
          <div className={`${wrap} grid items-center gap-8 md:grid-cols-[auto_1fr] md:gap-14`}>
            <img
              src="/assets/new/nick-about.webp"
              alt="Dr Nick"
              width={640}
              height={640}
              loading="lazy"
              className="mx-auto size-48 rounded-full object-cover md:size-72"
            />
            <div className="text-center md:text-left">
              <h2 className={h2c}>
                <Hl text={t.aboutTitle} />
              </h2>
              <p className="mt-5 text-lg sm:text-xl">{t.aboutBody}</p>
            </div>
          </div>
        </section>

        {/* 5. Frictionless Focus: the whole card is one link */}
        <section className="px-5 pb-16 sm:px-8 lg:pb-24">
          <div className={wrap}>
            <a href={PROGRAMME} className="block rounded-3xl border-2 border-navy p-7 hover:bg-band sm:p-10">
              <h2 className={h2c}>{t.ffTitle}</h2>
              <p className="mt-4 max-w-2xl text-lg sm:text-xl">{t.ffBody}</p>
              <p className="mt-5 text-lg font-bold underline underline-offset-4">{t.ffLink}</p>
            </a>
          </div>
        </section>

        {/* 6. ADHD Survival Guide */}
        <section id="ebook" className="px-5 pb-16 sm:px-8 lg:pb-24">
          <div className={wrap}>
            <h2 className="text-2xl sm:text-3xl">{t.guideTitle}</h2>
            <p className="mt-3 max-w-2xl text-lg">{t.guideBody}</p>
            <a
              href={GUIDE}
              className="mt-2 inline-flex min-h-12 items-center text-lg font-bold underline underline-offset-4 hover:no-underline"
            >
              {t.guideLink}
            </a>
          </div>
        </section>

        {/* 7. Final CTA + contact */}
        <section id="contact" className="bg-band px-5 py-16 text-center sm:px-8 lg:py-24">
          <div className="mx-auto max-w-2xl">
            <h2 className={h2c}>
              <Hl text={t.finalTitle} />
            </h2>
            <p className="mt-5 text-lg sm:text-xl">{t.finalBody}</p>
            <BookButton className="mt-8 w-full sm:w-auto">{t.cta}</BookButton>
          </div>
        </section>

        <section id="get-in-touch" className={pad}>
          <div className="mx-auto max-w-xl">
            <h2 className="text-center text-2xl sm:text-3xl">{t.contactTitle}</h2>
            <form action={FORMSPREE} method="POST" className="mt-8 grid gap-5">
              <div>
                <label htmlFor="contact-name" className={label}>
                  {t.formName}
                </label>
                <input
                  id="contact-name"
                  name="name"
                  type="text"
                  required
                  autoComplete="name"
                  placeholder={t.phName}
                  className={`${field} min-h-14`}
                />
              </div>
              <div>
                <label htmlFor="contact-email" className={label}>
                  {t.formEmail}
                </label>
                <input
                  id="contact-email"
                  name="email"
                  type="email"
                  required
                  autoComplete="email"
                  placeholder={t.phEmail}
                  className={`${field} min-h-14`}
                />
              </div>
              <div>
                <label htmlFor="contact-message" className={label}>
                  {t.formMessage}
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={4}
                  required
                  placeholder={t.phMessage}
                  className={`${field} py-3`}
                />
              </div>
              <button type="submit" className={submitClass}>
                {t.formSend}
              </button>
            </form>
            <p className="mt-6 text-center">
              <a
                href="mailto:nick@drnickstraw.com"
                className="inline-flex min-h-12 items-center gap-2 text-lg underline underline-offset-4 hover:no-underline"
              >
                <Mail className="size-5" aria-hidden="true" />
                nick@drnickstraw.com
              </a>
            </p>
          </div>
        </section>
      </main>

      <Footer lang={lang} />
    </>
  )
}
