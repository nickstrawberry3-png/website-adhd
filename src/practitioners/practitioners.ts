// The practitioners on drnickstraw.com/recommended-practitioners.
// To add someone: copy one { ... } block below, paste it after the last one and change the text.
// Photo: save it in public/assets/ (about 600px wide) and set `photo` to its path and alt text. Leave `photo` out if there is none.
export type Practitioner = {
  name: string
  business: string
  location: string
  bestFor: string
  quote: string
  quoteBy: string
  photo?: { src: string; alt: string }
  links: { label: string; url: string }[]
}

export const PRACTITIONERS: Practitioner[] = [
  {
    photo: { src: '/assets/jared-kallen.jpg', alt: 'Jared Kallen, ADHD coach at Action Pact Coaching' },
    name: 'Jared Kallen, M.S. Ed',
    business: 'Action Pact Coaching',
    location: 'Wynnewood, Pennsylvania (virtual or in person)',
    bestFor: 'teens, college students and families with ADHD',
    quote:
      "I've spoken with Jared many times and always come away inspired. He has 35 years of coaching people with ADHD, from teens and college students to adults changing careers, and he has a clear system: he builds rapport first, customizes everything from a detailed intake, has clients text him their plan every day and sends parents a detailed recap after every session. He's direct and honest with families and he keeps trying new approaches until something works. If you have a teenager or college student with ADHD, I'd recommend talking to Jared.",
    quoteBy: 'Dr Nick Straw',
    links: [
      { label: 'Visit Action Pact Coaching', url: 'https://www.actionpactcoaching.com' },
      { label: 'Jared on LinkedIn', url: 'https://www.linkedin.com/in/jaredkallen/' },
    ],
  },
]
