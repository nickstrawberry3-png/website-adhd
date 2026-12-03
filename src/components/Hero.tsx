import { useEffect, useRef, useState } from 'react'
import { Play, Volume2, VolumeX } from 'lucide-react'
import BookButton from '@/components/BookButton'

// New VSL (Dec 2026). Captions are burned into the video; the .vtt is the same text for screen readers and search.
const VSL_SRC = '/assets/vsl-dec.mp4'
const VSL_POSTER = '/assets/vsl-dec-poster.jpg'
const VSL_CAPTIONS = '/assets/vsl-dec-captions.vtt'
// BACKUP, old VSL (kept, not deleted):
// https://pub-233d270a885f4fc3831fa6f418a2d596.r2.dev/VSL.mov
// https://pub-233d270a885f4fc3831fa6f418a2d596.r2.dev/WhatsApp%20Image%202026-06-03%20at%2021.33.19.jpeg

const TRUST = [
  ['1:1', 'Private Coaching'],
  ['1×', 'Weekly Check-in'],
] as const

/**
 * VSL: starts playing silently as soon as it is on screen (browsers only allow silent autoplay; the captions are
 * burned in, so it still reads). One tap restarts it from the beginning with sound. No timeline shown.
 */
function VslPlayer() {
  const ref = useRef<HTMLVideoElement>(null)
  const [playing, setPlaying] = useState(false)
  const [soundOn, setSoundOn] = useState(false)
  const [muted, setMuted] = useState(false)
  const [rate, setRate] = useState(1)
  const SPEEDS = [1, 1.25, 1.5, 2]

  // silent preview: play while at least half the video is on screen, pause when scrolled away
  useEffect(() => {
    const v = ref.current
    if (!v) return
    v.muted = true
    const io = new IntersectionObserver(
      ([e]) => {
        if (v.dataset.sound === '1') return
        if (e.isIntersecting) v.play().catch(() => {})
        else v.pause()
      },
      { threshold: 0.5 },
    )
    io.observe(v)
    return () => io.disconnect()
  }, [])

  const startWithSound = () => {
    const v = ref.current!
    v.dataset.sound = '1'
    v.loop = false
    v.currentTime = 0
    v.muted = false
    v.playbackRate = rate
    v.play().catch(() => {})
    setMuted(false)
    setSoundOn(true)
  }

  const toggle = () => {
    const v = ref.current!
    if (!soundOn) return startWithSound()
    if (v.paused) v.play().catch(() => {})
    else v.pause()
  }

  const toggleSound = () => {
    const v = ref.current!
    v.muted = !v.muted
    setMuted(v.muted)
  }

  const nextSpeed = () => {
    const v = ref.current!
    const r = SPEEDS[(SPEEDS.indexOf(rate) + 1) % SPEEDS.length]
    v.playbackRate = r
    setRate(r)
  }

  // the middle of the video, just under the chin and above the captions
  const middle = 'absolute left-1/2 top-[49%] -translate-x-1/2 -translate-y-1/2'

  return (
    <>
      <video
        ref={ref}
        className="absolute inset-0 h-full w-full cursor-pointer object-cover"
        src={VSL_SRC}
        poster={VSL_POSTER}
        muted
        loop
        playsInline
        preload="metadata"
        onClick={toggle}
        onPlay={() => setPlaying(true)}
        onPlaying={() => setPlaying(true)}
        onTimeUpdate={(e) => { if (!e.currentTarget.paused && !playing) setPlaying(true) }}
        onPause={() => setPlaying(false)}
        onEnded={() => setPlaying(false)}
        aria-label="How to Get Unstuck, video by Dr Nick Straw"
      >
        <track kind="captions" src={VSL_CAPTIONS} srcLang="en" label="English" />
      </video>
      {!soundOn && (
        <button type="button" onClick={startWithSound} aria-label="Play the video with sound from the start" className="absolute inset-0">
          <span className={`${middle} flex items-center gap-2 whitespace-nowrap rounded-full bg-gold px-5 py-3 text-base font-bold text-ink shadow-[0_10px_40px_-6px_rgba(255,215,0,0.7)] transition-transform hover:scale-105`}>
            <Volume2 className="size-5" aria-hidden="true" />
            Tap for sound
          </span>
        </button>
      )}
      {soundOn && !playing && (
        <button type="button" onClick={toggle} aria-label="Play video" className="absolute inset-0 bg-black/10">
          <span className={`${middle} flex size-16 items-center justify-center rounded-full bg-gold text-ink shadow-[0_10px_40px_-6px_rgba(255,215,0,0.7)] transition-transform hover:scale-105`}>
            <Play className="ml-1 size-7 fill-current" aria-hidden="true" />
          </span>
        </button>
      )}
      {soundOn && (
        <button
          type="button"
          onClick={nextSpeed}
          aria-label={`Playback speed ${rate}x, tap to change`}
          className="absolute bottom-4 left-4 flex h-11 min-w-11 items-center justify-center rounded-full bg-black/55 px-3 text-sm font-semibold text-white backdrop-blur hover:bg-black/70"
        >
          {rate}x
        </button>
      )}
      {soundOn && playing && (
        <button
          type="button"
          onClick={toggleSound}
          aria-label={muted ? 'Turn sound on' : 'Turn sound off'}
          className="absolute bottom-4 right-4 flex size-11 items-center justify-center rounded-full bg-black/55 text-white backdrop-blur hover:bg-black/70"
        >
          {muted ? <VolumeX className="size-5" aria-hidden="true" /> : <Volume2 className="size-5" aria-hidden="true" />}
        </button>
      )}
    </>
  )
}

export default function Hero() {
  return (
    <header className="relative isolate">

      <div className="mx-auto grid max-w-6xl items-center gap-12 px-5 pb-16 pt-[max(3.5rem,env(safe-area-inset-top))] sm:px-8 sm:pt-20 lg:grid-cols-[1.2fr_0.8fr] lg:gap-x-16 lg:gap-y-10 lg:pt-24">
        <div className="flex flex-col items-center text-center lg:items-start lg:text-left">
          <div className="mb-7 flex items-center gap-4 text-left [text-shadow:0_2px_16px_rgba(5,8,13,0.7)] lg:gap-5">
            <img src="/assets/profile-square.jpg" alt="Dr Nick Straw" width="112" height="112" className="size-18 shrink-0 rounded-2xl object-cover lg:size-24" />
            <div>
              <p className="font-serif text-[1.75rem] leading-tight text-white lg:text-[2.5rem]">Dr Nick Straw</p>
              <p className="text-sm font-semibold text-gold lg:mt-1 lg:text-lg">MBChB, BMedSci · Edinburgh Medical School</p>
              <p className="text-sm text-white/80 lg:text-[1.0625rem]">UK-trained doctor with ADHD, registered medical practitioner in Australia.</p>
              <p className="text-sm font-semibold text-gold lg:text-[1.0625rem]">Listed coach, ADHD Coaches Organization (ACO)</p>
            </div>
          </div>

          <p className="liquid-glass rounded-full px-4 py-2 text-sm font-medium text-white/90">
            Frictionless Focus: monthly 1:1 ADHD coaching
          </p>

          <h1 className="mt-6 text-[2.75rem] text-white [text-shadow:0_2px_24px_rgba(5,8,13,0.6)] sm:text-6xl lg:text-[4.25rem]">
            Break the Burnout Loop
          </h1>

          <p className="mt-4 max-w-[30rem] text-lg font-medium text-white sm:text-xl">
            Helping women with ADHD over 40 finally do the work they keep putting off.
          </p>

          <p className="mt-5 max-w-[34rem] text-[1.0625rem] text-white/85 sm:text-lg">
            Work hard when there's a deadline → Crash → Waste the day → Feel guilty → Start over. Frictionless Focus
            fixes your energy first, then your systems, to break the cycle.
          </p>

          <BookButton className="mt-8" />

        </div>

        <div className="mx-auto w-full max-w-[360px] sm:max-w-[380px] lg:col-start-2 lg:row-span-2 lg:row-start-1 lg:max-w-[400px]">
          <p className="mb-4 text-center font-serif text-[1.5rem] leading-snug text-white [text-shadow:0_2px_16px_rgba(5,8,13,0.7)] lg:text-[1.75rem]">
            How we finally do the work we keep putting off <span className="whitespace-nowrap text-gold">(3 min)</span>
          </p>
          <div className="liquid-glass rounded-[30px] p-2 shadow-[0_0_120px_-20px_rgba(30,144,255,0.45)]">
            <div className="relative aspect-[9/16] overflow-hidden rounded-[24px] bg-black">
              <VslPlayer />
            </div>
          </div>
        </div>

        <dl className="liquid-glass mx-auto grid w-full max-w-xl lg:col-start-1 lg:mx-0 lg:-mt-4 lg:self-start grid-cols-2 rounded-3xl px-2 py-5">
          {TRUST.map(([num, label]) => (
            <div key={label} className="flex flex-col-reverse items-center gap-1 px-1">
              <dt className="text-[0.8125rem] leading-snug text-white/75">{label}</dt>
              <dd className="font-serif text-[2rem] leading-none text-white">{num}</dd>
            </div>
          ))}
        </dl>
      </div>
    </header>
  )
}
