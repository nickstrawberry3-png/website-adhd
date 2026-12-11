import { Check, ChevronDown, X } from 'lucide-react'
import Quiz from '../Quiz'
import { BookButton, Footer, Hl, Nav, Proof, SkipLink, Steps, h1c, h2c, pad, wrap, type Quote } from '../ui'
import Vsl from './Vsl'

// Coaching page text for the redesign. Shortened from the old /work-with-me wording (Dec 2026).

const img = (name: string) => `/assets/new/${name}.webp`

const STRIP: Quote[] = [
  {
    img: img('zainab'),
    quote: '"I couldn\'t get out of bed. I couldn\'t set goals… This has helped my life tremendously."',
    who: 'Zainab',
    role: 'Self-employed HR consultant',
  },
  {
    img: img('almila'),
    quote: '"My ADHD symptoms are just getting lower and lower, so it makes me really happy."',
    who: 'Almila',
    role: 'Business owner in Belgium',
  },
  {
    img: img('jared'),
    quote:
      '"I\'ve coached for more than 35 years, and I\'d put Nick Straw on my short list of coaches I\'d recommend to a woman over 40 with ADHD."',
    who: 'Jared Kallen',
    role: 'ADHD coach for 35 years',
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

// Their quotes sit in the strip under the VSL, so they are not repeated here.
const VIDEO_RESULTS = [
  {
    video: '/assets/zainab-testimonial.mp4',
    poster: '/assets/zainab-testimonial-poster.jpg',
    heading: '14 hours a day on Instagram → 3, in two weeks',
    who: 'Zainab, self-employed HR consultant',
  },
  {
    video: '/assets/almila-testimonial.mp4',
    poster: '/assets/almila-testimonial-poster.jpg',
    heading: 'From months of burnout to working consistently',
    who: 'Almila, business owner in Belgium',
  },
]

const IN_THEIR_WORDS: Quote[] = [
  {
    quote: '"Having someone keep reminding me and holding me accountable made all the difference."',
    who: 'Emma',
    role: 'Nail salon owner',
  },
  { quote: '"I don\'t let one bad day convince me that I\'m failing."', who: 'Sarah', role: 'Coaching client' },
  {
    quote:
      '"It felt like a gentle form of accountability that pushed me to stay focused on solving my issues in daily life."',
    who: 'Eric',
    role: 'Engineer, Taiwan',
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

const h3c = 'text-2xl sm:text-3xl'
const body = 'text-lg sm:text-xl'
const icon = 'flex size-10 shrink-0 items-center justify-center rounded-full bg-sky text-navy'

export default function App() {
  return (
    <>
      <SkipLink />
      <Nav />

      <main id="main" tabIndex={-1} className="outline-none">
        {/* Hero: short headline, button, then the VSL */}
        <section className="px-5 pb-14 pt-8 sm:px-8 lg:pb-20 lg:pt-16">
          <div className="mx-auto grid max-w-6xl items-center gap-10 lg:grid-cols-[1.3fr_1fr] lg:gap-14">
            <div className="text-center lg:text-left">
              <h1 className={h1c}>
                <Hl text="Break the [[Burnout Loop]]" />
              </h1>
              <p className="mt-5 text-xl">
                Frictionless Focus: monthly 1:1 ADHD coaching. We fix your energy first, then your systems.
              </p>
              <BookButton className="mt-7 w-full sm:w-auto" />
              <p className="mt-5 text-base">
                UK-trained doctor with ADHD · Listed coach, ADHD Coaches Organization (ACO)
              </p>
            </div>
            <div className="mx-auto w-full max-w-[320px]">
              <h2 className="mb-4 text-center text-xl">How we finally do the work we keep putting off (3 min)</h2>
              <Vsl />
            </div>
          </div>
        </section>

        {/* Testimonial strip, right under the VSL */}
        <Proof items={STRIP} label="What people say" />

        {/* The Burnout Loop */}
        <section className={pad}>
          <div className={wrap}>
            <h2 className={h2c}>
              <Hl text="The [[Burnout Loop]]" />
            </h2>
            <p className={`${body} mt-5`}>Most of us with ADHD know this loop:</p>
            <Steps items={LOOP} />

            <h3 className={`${h3c} mt-14`}>Sound familiar?</h3>
            <ul className="mt-6 divide-y divide-navy/20 rounded-3xl bg-band px-6 sm:px-8">
              {PROBLEMS.map((p) => (
                <li key={p} className={`${body} py-5`}>
                  {p}
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Reframe */}
        <section className="px-5 pb-16 text-center sm:px-8 lg:pb-24">
          <div className="mx-auto max-w-3xl">
            <h2 className={h2c}>
              <Hl text="Trying harder will [[never work]]." />
            </h2>
            <p className={`${body} mt-5`}>
              Most of us try to fix ADHD with apps, planners and timers. We boost energy first.
            </p>
          </div>
        </section>

        {/* Quiz */}
        <section aria-labelledby="quiz-heading" className="bg-band px-5 py-16 text-center sm:px-8 lg:py-24">
          <div className="mx-auto mb-8 max-w-xl">
            <h2 id="quiz-heading" className={h2c}>
              <Hl text="What's blocking your [[focus]]?" />
            </h2>
            <p className={`${body} mt-5`}>7 quick questions. Find your focus type and 1 thing to try today.</p>
          </div>
          <Quiz />
          <p className="mt-5 text-base">This quiz is not a diagnosis.</p>
        </section>

        {/* Fuel, Focus, Finish */}
        <section className={pad}>
          <div className={wrap}>
            <h2 className={h2c}>
              <Hl text="The [[Fuel, Focus, Finish]] Method" />
            </h2>
            <p className={`${body} mt-5`}>We work 1:1. There are 3 stages, always in this order:</p>
            <Steps items={STAGES} />
            <p className={`${body} mt-10 max-w-3xl`}>
              1:1 accountability runs through every month. It's monthly, and you can stop at the end of any month.
            </p>
            <BookButton className="mt-8 w-full sm:w-auto" />
          </div>
        </section>

        {/* Results */}
        <section className="px-5 pb-16 sm:px-8 lg:pb-24">
          <div className={wrap}>
            <h2 className={h2c}>
              <Hl text="[[Results]]" />
            </h2>

            <div className="mt-10 grid gap-14 lg:gap-20">
              {VIDEO_RESULTS.map((r) => (
                <article key={r.who} className="grid items-center gap-7 md:grid-cols-[260px_1fr] md:gap-14">
                  <video
                    src={r.video}
                    poster={r.poster}
                    controls
                    playsInline
                    preload="none"
                    width={720}
                    height={1280}
                    className="mx-auto h-auto w-full max-w-[260px] rounded-3xl bg-band"
                  >
                    Your browser does not support video.
                  </video>
                  <div>
                    <h3 className={h3c}>{r.heading}</h3>
                    <p className="mt-4 text-base font-bold">{r.who}</p>
                  </div>
                </article>
              ))}

              <article className="grid items-center gap-7 md:grid-cols-[260px_1fr] md:gap-14">
                <img
                  src={img('emma')}
                  alt="Emma, nail salon owner"
                  width={480}
                  height={480}
                  loading="lazy"
                  className="mx-auto size-52 rounded-full object-cover"
                />
                <div>
                  <h3 className={h3c}>
                    From burnout and overwhelm to working less, earning more, and getting her energy back
                  </h3>
                  <p className={`${body} mt-5`}>
                    A nail salon owner came in working 60+ hours a week, feeling lost and unable to act on the
                    opportunities she could see. With the Fuel, Focus, Finish Method she got her priorities straight,
                    raised her prices, hired help, moved to a 9 to 6 schedule, and now works fewer hours while earning
                    more.
                  </p>
                  <p className="mt-4 text-base font-bold">Emma, nail salon owner</p>
                </div>
              </article>

              <article className="grid md:grid-cols-[260px_1fr] md:gap-14">
                <div className="md:col-start-2">
                  <h3 className={h3c}>From failing a module to top marks</h3>
                  <p className={`${body} mt-5`}>
                    She was getting D grades and close to dropping out. Now she gets mostly As and Bs.
                  </p>
                  <p className="mt-4 text-base font-bold">Medical student</p>
                </div>
              </article>
            </div>
          </div>
        </section>

        <Proof items={IN_THEIR_WORDS} label="In their words" />

        {/* Who I am */}
        <section className={pad}>
          <div className={`${wrap} grid items-center gap-8 md:grid-cols-[auto_1fr] md:gap-14`}>
            <img
              src={img('nick-about')}
              alt="Dr Nick"
              width={640}
              height={640}
              loading="lazy"
              className="mx-auto size-48 rounded-full object-cover md:size-72"
            />
            <div className="text-center md:text-left">
              <h2 className={h2c}>Who I am</h2>
              <p className={`${body} mt-5`}>
                I'm Dr Nick Straw, a doctor with ADHD. I got through six years of medical school by building systems
                around how my brain works. Now I help women with ADHD over 40 break the loop.
              </p>
            </div>
          </div>
        </section>

        {/* Who this is for */}
        <section className="px-5 pb-16 sm:px-8 lg:pb-24">
          <div className={wrap}>
            <h2 className={h2c}>Who this is for</h2>
            <ul className="mt-8 grid gap-6">
              <li className="flex items-start gap-4">
                <span aria-hidden="true" className={icon}>
                  <Check className="size-6" strokeWidth={3} />
                </span>
                <p className={`${body} pt-0.5`}>
                  <strong className="font-semibold">For you</strong> if you're working on something that matters to
                  you and you're ready to spend time on it with me every week.
                </p>
              </li>
              <li className="flex items-start gap-4">
                <span aria-hidden="true" className={icon}>
                  <X className="size-6" strokeWidth={3} />
                </span>
                <p className={`${body} pt-0.5`}>
                  <strong className="font-semibold">Not for you</strong> if you want a quick hack or an app to fix it
                  for you.
                </p>
              </li>
            </ul>
          </div>
        </section>

        {/* FAQ */}
        <section className="px-5 pb-16 sm:px-8 lg:pb-24">
          <div className={wrap}>
            <h2 className={h2c}>Common questions</h2>
            <div className="mt-8 divide-y divide-navy/20 rounded-3xl bg-band px-6 sm:px-8">
              {FAQS.map((f) => (
                <details key={f.q} className="group">
                  <summary className="flex min-h-16 cursor-pointer list-none items-center justify-between gap-4 py-4 text-lg font-semibold sm:text-xl">
                    {f.q}
                    <ChevronDown className="size-6 shrink-0 group-open:rotate-180" aria-hidden="true" />
                  </summary>
                  <p className="pb-6 text-lg">{f.a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        {/* Final CTA */}
        <section className="bg-band px-5 py-16 text-center sm:px-8 lg:py-24">
          <div className="mx-auto max-w-2xl">
            <h2 className={h2c}>
              <Hl text="Let's see what's keeping you [[stuck]]." />
            </h2>
            <p className={`${body} mt-5`}>
              Book your free Focus Audit (45 to 60 minutes). You'll leave with a clear next step.
            </p>
            <BookButton className="mt-8 w-full sm:w-auto" />
          </div>
        </section>
      </main>

      <Footer />
    </>
  )
}
