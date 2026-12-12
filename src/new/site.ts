// The redesign went live on 12 Dec 2026: homepage at /, coaching page at /work-with-me/. The old pages are kept
// at /old/ and /old/work-with-me/. /new/ and /new/work-with-me/ are noindex working copies of the same pages.
export const HOME = '/'
export const PROGRAMME = '/work-with-me/'
export const CALENDLY = 'https://calendly.com/adhdcoach-christopher/free-focus-audit'
// Every booking link carries tracking tags, so each booking shows which page and which button it came from.
// page = homepage, chinese, work-with-me...; button = nav, hero, how-it-works, final...
export const bookLink = (page: string, button: string) =>
  `${CALENDLY}?utm_source=website&utm_medium=${page}&utm_content=${button}`
export const INSTAGRAM = 'https://www.instagram.com/dr_nickyyy/'
export const GUIDE = 'https://drnickyyy.gumroad.com/l/adhd-survival-guide'
export const FORMSPREE = 'https://formspree.io/f/mykleewg'
