import PageBackground from '@/components/PageBackground'
import SimpleHeader from '@/components/SimpleHeader'
import { PRACTITIONERS } from './practitioners'

const ACCENTS = ['border-t-dodger', 'border-t-gold', 'border-t-sky', 'border-t-khaki', 'border-t-steel']

export default function App() {
  return (
    <>
      <PageBackground />
      <SimpleHeader />

      <main id="main" tabIndex={-1} className="outline-none">
        <section className="px-5 pb-12 pt-12 text-center sm:px-8 lg:pt-20">
          <div className="mx-auto max-w-2xl">
            <h1 className="text-[2.5rem] text-text sm:text-6xl">Recommended practitioners</h1>
            <p className="mt-5 text-[1.0625rem] text-muted sm:text-lg">
              I coach adults with ADHD. When someone needs support I don't offer, I send them to people I trust.
            </p>
          </div>
        </section>

        <section aria-label="Practitioners" className="px-5 pb-24 sm:px-8">
          <ul className="mx-auto grid max-w-3xl gap-6">
            {PRACTITIONERS.map((p, i) => (
              <li
                key={p.name}
                className={`glass-panel flex flex-col gap-6 rounded-3xl border-t-4 p-6 sm:p-8 ${ACCENTS[i % ACCENTS.length]}`}
              >
                {p.photo && (
                  <img
                    src={p.photo.src}
                    alt={p.photo.alt}
                    width="600"
                    height="728"
                    className="aspect-[600/728] w-40 rounded-2xl object-cover object-top sm:w-48"
                  />
                )}
                <div className="flex flex-1 flex-col">
                  <h2 className="text-[1.875rem] text-text sm:text-4xl">{p.name}</h2>
                  <p className="mt-2 font-semibold text-sky">
                    {p.business}, {p.location}
                  </p>
                  <p className="mt-4 text-[1.0625rem] text-text">
                    <span className="font-semibold text-khaki">Best for: </span>
                    {p.bestFor}
                  </p>

                  <figure className="mt-6 border-l-2 border-steel/60 pl-5">
                    <blockquote className="font-serif text-[1.1875rem] italic leading-relaxed text-text sm:text-xl">
                      <p>"{p.quote}"</p>
                    </blockquote>
                    <figcaption className="mt-3 text-[0.9375rem] font-semibold text-muted">{p.quoteBy}</figcaption>
                  </figure>

                  <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                    {p.links.map((l, j) => (
                      <a
                        key={l.url}
                        href={l.url}
                        target="_blank"
                        rel="noopener"
                        className={
                          j === 0
                            ? 'inline-flex min-h-13 items-center justify-center rounded-full bg-dodger px-6 font-semibold text-ink transition-colors [text-shadow:none] hover:bg-sky'
                            : 'inline-flex min-h-13 items-center justify-center rounded-full border border-steel/60 px-6 font-semibold text-text transition-colors hover:border-sky hover:text-sky'
                        }
                      >
                        {l.label} →
                      </a>
                    ))}
                  </div>
                </div>
              </li>
            ))}
          </ul>
        </section>
      </main>

      <footer className="px-5 py-8 text-center">
        <p className="text-[0.8125rem] text-muted">© 2026 Dr Nick. All rights reserved.</p>
        <p className="mt-1 text-[0.8125rem] text-muted">
          <a href="/recommended-practitioners/" className="hover:text-sky">
            Recommended practitioners
          </a>
        </p>
      </footer>
    </>
  )
}
