import { useRef, useState } from 'react'
import { Check, ChevronDown, Play, X } from 'lucide-react'
import { Book, Hl, SiteFooter, SiteNav, SkipLink, who } from '../ui'
import Vsl from './Vsl'

// Coaching page of the redesign, in the same style as the homepage (sizes in new.css: .wrap2, .t-*, .btn2).
// Phone values first, "desk:" = 1200px and wider. Text shortened from the old /work-with-me wording (Dec 2026).

const img = (name: string) => `/assets/new/${name}.webp`

type Quote = { img?: string; quote: string; who: string }

const STRIP: Quote[] = [
  {
    img: img('zainab'),
    quote: '"I couldn\'t get out of bed. I couldn\'t set goals… This has helped my life tremendously."',
    who: 'Zainab, self-employed HR consultant',
  },
  {
    img: img('almila'),
    quote: '"My ADHD symptoms are just getting lower and lower, so it makes me really happy."',
    who: 'Almila, business owner in Belgium',
  },
  {
    img: img('jared'),
    quote:
      '"I\'ve coached for more than 35 years, and I\'d put Nick Straw on my short list of coaches I\'d recommend to a woman over 40 with ADHD."',
    who: 'Jared Kallen, ADHD coach for 35 years',
  },
]

const LOOP = [
  { text: "Push hard with systems that don't fit our brains." },
  { text: 'Crash.' },
  { text: "Feel exhausted and guilty, even on days we're not busy." },
  { text: 'Start over.' },
]

const PROBLEMS = [
  '"When there\'s a deadline, I get it all done. But the next day, I\'m depleted."',
  '"The admin keeps piling up, and I keep putting it off."',
  '"I know I\'m smart and capable. But I\'m just tired of fighting myself to get things done."',
]

const STAGES = [
  { title: 'Fuel', text: 'Get your energy back first. Sleep, environment and the first hour of your day.' },
  { title: 'Focus', text: 'Capture everything, choose what matters, then start and finish your work.' },
  { title: 'Finish', text: 'Your Bad Week Plan means one bad week no longer sends you back to zero.' },
]

const EMMA_NUMBERS = [
  { big: '4 → 7', label: 'Focus out of 10' },
  { big: 'Prices up', label: 'Earning more' },
  { big: '9 to 6', label: 'Five days a week' },
]

type VideoResult = { name: string; thumb: string; video: string; poster: string; heading: string; who: string }

// Karen's card waits for Nick's OK on her line and her thumbnail (12 Dec 2026). Her video and picture go in
// public/assets at the same time.
const SHOW_KAREN = false

const VIDEO_RESULTS: VideoResult[] = [
  {
    name: 'Zainab',
    thumb: img('zainab'),
    video: '/assets/zainab-testimonial.mp4',
    poster: '/assets/zainab-testimonial-poster.jpg',
    heading: '14 hours a day on Instagram → 3, in two weeks',
    who: 'Zainab, self-employed HR consultant',
  },
  {
    name: 'Almila',
    thumb: img('almila'),
    video: '/assets/almila-testimonial.mp4',
    poster: '/assets/almila-testimonial-poster.jpg',
    heading: 'From months of burnout to working consistently',
    who: 'Almila, business owner in Belgium',
  },
  ...(SHOW_KAREN
    ? [
        {
          name: 'Karen',
          thumb: img('karen'),
          video: '/assets/karen-testimonial.mp4',
          poster: '/assets/karen-testimonial-poster.jpg',
          heading: '"One single post brought over 80 active users to my website in one day."',
          who: 'Karen, teaches AI and content creation',
        },
      ]
    : []),
]

const IN_THEIR_WORDS: Quote[] = [
  {
    quote: '"Having someone keep reminding me and holding me accountable made all the difference."',
    who: 'Emma, nail salon owner',
  },
  { quote: '"I don\'t let one bad day convince me that I\'m failing."', who: 'Sarah, coaching client' },
  {
    quote:
      '"It felt like a gentle form of accountability that pushed me to stay focused on solving my issues in daily life."',
    who: 'Eric, engineer, Taiwan',
  },
]

const FAQS = [
  {
    q: 'How long is the program?',
    a: "It's monthly, and you can stop at the end of any month. Most people feel the first change within two weeks. When you hit your goal, most people set the next one.",
  },
  {
    q: 'I already take ADHD meds. Is this still for me?',
    a: "Meds help the brain focus. They don't build the systems. Coaching builds the systems your work runs on, with or without meds. Any change to your meds is something to talk to your doctor about.",
  },
  {
    q: 'What happens on the free Focus Audit?',
    a: "In under an hour we find what's keeping you stuck and you leave with a plan for your goal, whether you work with me or not.",
  },
]

// 64px between sections on phones, 140px on desktop.
const gap = 'mt-16 desk:mt-[140px]'
const band = `${gap} bg-ice py-[60px] desk:py-24`
const circle = 'flex size-12 shrink-0 items-center justify-center rounded-full bg-sky text-navy'

/** Light blue band of short quotes, with round photos when there are any. */
function Quotes({ items, label, className }: { items: Quote[]; label: string; className: string }) {
  return (
    <section aria-label={label} className={className}>
      <div className="wrap2 grid gap-12 md:grid-cols-3 md:gap-8">
        {items.map((q) => (
          <figure key={q.who} className="flex flex-col items-center text-center">
            {q.img && (
              <img src={q.img} alt="" width={112} height={112} loading="lazy" className="mb-5 size-28 rounded-full object-cover" />
            )}
            <blockquote className="text-[20px] font-medium leading-[30px] text-navy">{q.quote}</blockquote>
            <figcaption className={who}>{q.who}</figcaption>
          </figure>
        ))}
      </div>
    </section>
  )
}

/** Numbered steps, same circles as the homepage. */
function Steps({ items }: { items: { title?: string; text: string }[] }) {
  return (
    <ol className="mt-10 grid gap-8 desk:mt-14 desk:gap-12">
      {items.map((s, i) => (
        <li key={i} className="flex items-center">
          <span aria-hidden="true" className={`${circle} text-[32px] font-semibold leading-9`}>
            {i + 1}
          </span>
          <p className="t-list ml-6">
            {s.title && <strong className="block font-semibold">{s.title}</strong>}
            {s.text}
          </p>
        </li>
      ))}
    </ol>
  )
}

export default function App() {
  const dialog = useRef<HTMLDialogElement>(null)
  const video = useRef<HTMLVideoElement>(null)
  const [playing, setPlaying] = useState<VideoResult>(VIDEO_RESULTS[0])

  const play = (r: VideoResult) => {
    setPlaying(r)
    dialog.current?.showModal()
    // Wait one frame so the video tag has the new file before it plays.
    requestAnimationFrame(() => video.current?.play().catch(() => {}))
  }

  return (
    <>
      <SkipLink />
      <SiteNav />

      <main id="main" tabIndex={-1} className="outline-none">
        {/* Hero: same pale blue wash as the homepage. Headline, button, then the VSL. On desktop the video
            shrinks with the window height so nothing is cut off by the bottom of the first screen. */}
        <section className="hero-wash pt-8 desk:flex desk:items-center desk:py-8">
          <div className="wrap2 flex flex-col items-center text-center desk:grid desk:grid-cols-[1fr_320px] desk:items-center desk:gap-x-12 desk:text-left">
            <div className="min-w-0">
              <h1 className="t-hero">
                <Hl text="Break the [[Burnout Loop]]" />
              </h1>
              <p className="t-sub mt-6 desk:text-[24px] desk:leading-9">
                Frictionless Focus: monthly 1:1 ADHD coaching. We fix your energy first, then your systems.
              </p>
              <Book className="mt-8 desk:justify-items-start" />
              <p className="mt-6 text-[16px] leading-6">
                UK-trained doctor with ADHD · Listed coach, ADHD Coaches Organization (ACO)
              </p>
            </div>
            <div className="mt-12 w-full max-w-[320px] desk:mt-0">
              <h2 className="mb-4 text-center text-[20px] font-semibold leading-[30px]">
                How we finally do the work we keep putting off (3 min)
              </h2>
              <Vsl className="mx-auto desk:h-[min(569px,calc(100svh-252px))] desk:min-h-[320px]" />
            </div>
          </div>
        </section>

        {/* Testimonial strip, right under the VSL */}
        <Quotes items={STRIP} label="What people say" className="mt-12 bg-ice py-[60px] desk:mt-24 desk:py-24" />

        {/* The Burnout Loop */}
        <section className={`wrap2 ${gap}`}>
          <h2 className="t-h">
            <Hl text="The [[Burnout Loop]]" />
          </h2>
          <p className="t-sub mt-6">Most of us with ADHD know this loop:</p>
          <Steps items={LOOP} />

          <h3 className="t-list mt-16 font-semibold desk:mt-24">Sound familiar?</h3>
          <ul className="mt-6 divide-y divide-navy/20 rounded-[32px] bg-ice desk:mt-10">
            {PROBLEMS.map((p) => (
              <li key={p} className="t-faq p-6 desk:px-10 desk:py-10">
                {p}
              </li>
            ))}
          </ul>
        </section>

        {/* Reframe */}
        <section className={`wrap2 ${gap} desk:text-center`}>
          <h2 className="t-h">
            <Hl text="Trying harder will [[never work]]." />
          </h2>
          <p className="t-sub mx-auto mt-6 max-w-[898px]">
            Most of us try to fix ADHD with apps, planners and timers. We boost energy first.
          </p>
        </section>

        {/* Fuel, Focus, Finish */}
        <section className={`wrap2 ${gap}`}>
          <h2 className="t-h">
            <Hl text="The [[Fuel, Focus, Finish]] Method" />
          </h2>
          <p className="t-sub mt-6">We work 1:1. There are 3 stages, always in this order:</p>
          <Steps items={STAGES} />
          <p className="t-sub mt-10 desk:mt-14">
            1:1 accountability runs through every month. It's monthly, and you can stop at the end of any month.
          </p>
          <Book className="mt-10 desk:mt-12 desk:justify-items-start" />
        </section>

        {/* Results: Emma's card first, then the video testimonials side by side */}
        <section className={`wrap2 ${gap}`}>
          <h2 className="t-h">
            <Hl text="[[Results]]" />
          </h2>

          <article className="mt-8 rounded-2xl bg-ice p-6 desk:mt-12 desk:p-12">
            <h3 className="text-[28px] font-semibold leading-9 desk:text-[36px] desk:leading-[48px]">
              From 70-hour weeks, 7 days a week, to 9 to 6, five days a week
            </h3>
            <dl className="mt-8 grid gap-6 md:grid-cols-3 md:gap-8">
              {EMMA_NUMBERS.map((n) => (
                <div key={n.label} className="flex flex-col-reverse justify-end">
                  <dt className="mt-1 text-[16px] leading-6">{n.label}</dt>
                  <dd className="whitespace-nowrap text-[48px] font-bold leading-[56px] text-dodger">{n.big}</dd>
                </div>
              ))}
            </dl>
            <p className="mt-8 text-[18px] leading-7 desk:text-[20px] desk:leading-8">
              A nail salon owner came in working 60+ hours a week, feeling lost and unable to act on the
              opportunities she could see. With the Fuel, Focus, Finish Method she got her priorities straight,
              raised her prices, hired help, moved to a 9 to 6 schedule, and now works fewer hours while earning
              more.
            </p>
            <p className={who}>Emma, nail salon owner</p>
          </article>

          <div className="mt-16 grid gap-12 md:grid-cols-3 md:gap-8 desk:mt-20">
            {VIDEO_RESULTS.map((r) => (
              <article key={r.name} className="flex flex-col items-center text-center">
                <button
                  type="button"
                  onClick={() => play(r)}
                  aria-label={`Play ${r.name}'s video`}
                  className="group relative size-[216px] shrink-0 rounded-full desk:size-[240px]"
                >
                  <img src={r.thumb} alt="" width={480} height={480} loading="lazy" className="size-full rounded-full object-cover" />
                  <span className="absolute bottom-1 right-1 flex size-14 items-center justify-center rounded-full bg-sun group-hover:bg-[#f5b800] desk:size-16">
                    <Play className="ml-1 size-6 fill-current" aria-hidden="true" />
                  </span>
                </button>
                <h3 className="mt-6 text-[24px] font-semibold leading-9">{r.heading}</h3>
                <p className={who}>{r.who}</p>
              </article>
            ))}
          </div>

          <article className="mt-16 desk:mt-20">
            <h3 className="t-list font-semibold">From failing a module to top marks</h3>
            <p className="t-sub mt-4">
              She was getting D grades and close to dropping out. Now she gets mostly As and Bs.
            </p>
            <p className={who}>Medical student</p>
          </article>
        </section>

        <dialog
          ref={dialog}
          onClose={() => video.current?.pause()}
          onClick={(e) => e.target === dialog.current && dialog.current?.close()}
          className="m-auto max-h-[92vh] overflow-visible bg-transparent p-0 backdrop:bg-navy/70"
        >
          <video
            ref={video}
            src={playing.video}
            poster={playing.poster}
            controls
            playsInline
            preload="none"
            className="max-h-[88vh] w-auto max-w-[92vw] rounded-2xl bg-ice"
          />
          <button
            type="button"
            onClick={() => dialog.current?.close()}
            aria-label="Close video"
            className="absolute right-2 top-2 flex size-12 items-center justify-center rounded-full bg-white text-navy"
          >
            <X className="size-6" aria-hidden="true" />
          </button>
        </dialog>

        <Quotes items={IN_THEIR_WORDS} label="In their words" className={band} />

        {/* Who I am: same cut-out photo and gradient circle as the homepage */}
        <section
          className={`wrap2 ${gap} flex flex-col items-center text-center desk:grid desk:grid-cols-[344px_1fr] desk:items-start desk:gap-x-[92px] desk:text-left`}
        >
          <img
            src={img('nick-about-cut')}
            alt="Dr Nick"
            width={720}
            height={720}
            loading="lazy"
            className="photo-grad size-[216px] rounded-full object-cover desk:mt-3 desk:size-[344px]"
          />
          <div>
            <h2 className="t-h mt-12 desk:mt-0">Who I am</h2>
            <p className="t-sub mt-6 desk:mt-8">
              I'm Dr Nick Straw, a doctor with ADHD. I got through six years of medical school by building systems
              around how my brain works. Now I help women with ADHD over 40 break the loop.
            </p>
          </div>
        </section>

        {/* Who this is for */}
        <section className={`wrap2 ${gap}`}>
          <h2 className="t-h">Who this is for</h2>
          <ul className="mt-10 grid gap-8 desk:mt-14 desk:gap-12">
            <li className="flex items-start">
              <span aria-hidden="true" className={`${circle} desk:mt-0.5`}>
                <Check className="size-6" strokeWidth={3} />
              </span>
              <p className="t-list ml-6">
                <strong className="font-semibold">For you</strong> if you're working on something that matters to you
                and you're ready to spend time on it with me every week.
              </p>
            </li>
            <li className="flex items-start">
              <span aria-hidden="true" className={`${circle} desk:mt-0.5`}>
                <X className="size-6" strokeWidth={3} />
              </span>
              <p className="t-list ml-6">
                <strong className="font-semibold">Not for you</strong> if you want a quick hack or an app to fix it for
                you.
              </p>
            </li>
          </ul>
        </section>

        {/* FAQ: same box as the homepage */}
        <section className={`wrap2 ${gap}`}>
          <h2 className="t-h mb-6 desk:mb-14">Common questions</h2>
          <div className="divide-y divide-navy/20 rounded-[32px] bg-ice">
            {FAQS.map((f) => (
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

        {/* Final CTA */}
        <section className={`${band} text-center`}>
          <div className="wrap2">
            <h2 className="t-h">
              <Hl text="Let's see what's keeping you [[stuck]]." />
            </h2>
            <p className="t-sub mx-auto mt-6 max-w-[898px]">
              Book your free Focus Audit (45 to 60 minutes). You'll leave with a clear next step.
            </p>
            <Book className="mt-8 justify-items-center desk:mt-12" />
          </div>
        </section>
      </main>

      <SiteFooter />
    </>
  )
}
