import { useRef, useState } from 'react'
import { Play } from 'lucide-react'

// Same VSL as the live page (Dec 2026). Captions are burned into the video; the .vtt is the same text for
// screen readers and search.
const VSL_SRC = '/assets/vsl-dec.mp4'
const VSL_POSTER = '/assets/vsl-dec-poster.jpg'
const VSL_CAPTIONS = '/assets/vsl-dec-captions.vtt'

/** Nothing moves until the visitor taps play: a still cover first, then the video with normal controls.
    The play button sits at the bottom centre, 24px from the edge (a little smaller on desktop, where the video
    can be as narrow as 146px). */
export default function Vsl({ className = '' }: { className?: string }) {
  const ref = useRef<HTMLVideoElement>(null)
  const [started, setStarted] = useState(false)

  const start = () => {
    setStarted(true)
    ref.current?.play().catch(() => {})
  }

  return (
    <div className={`relative aspect-[9/16] overflow-hidden rounded-3xl bg-ice ${className}`}>
      <video
        ref={ref}
        className="absolute inset-0 h-full w-full object-cover"
        src={VSL_SRC}
        poster={VSL_POSTER}
        controls={started}
        playsInline
        preload="none"
        aria-label="How we finally do the work we keep putting off, video by Dr Nick Straw"
      >
        <track kind="captions" src={VSL_CAPTIONS} srcLang="en" label="English" />
      </video>
      {!started && (
        <button
          type="button"
          onClick={start}
          aria-label="Play the video (3 minutes)"
          className="absolute inset-0 flex items-end justify-center pb-6"
        >
          <span className="flex min-h-14 items-center gap-2 whitespace-nowrap rounded-lg bg-sun px-6 text-[18px] font-semibold text-navy hover:bg-[#f5b800] desk:min-h-11 desk:px-3 desk:text-[15px]">
            <Play className="size-5 fill-current" aria-hidden="true" />
            Play video
          </span>
        </button>
      )}
    </div>
  )
}
