// Homepage text for the redesign. Shortened from the old homepage wording (Dec 2026).
// "[[words]]" marks the blue highlight in big headings.
import type { Lang, Quote } from '../ui'

const img = (name: string) => `/assets/new/${name}.webp`

type Copy = {
  h1: string
  sub: string
  cta: string
  cred: string
  proofLabel: string
  proof: Quote[]
  howTitle: string
  steps: { title: string; text: string }[]
  aboutTitle: string
  aboutBody: string
  ffTitle: string
  ffBody: string
  ffLink: string
  guideTitle: string
  guideBody: string
  guideLink: string
  finalTitle: string
  finalBody: string
  contactTitle: string
  formName: string
  formEmail: string
  formMessage: string
  formSend: string
  phName: string
  phEmail: string
  phMessage: string
}

export const translations: Record<Lang, Copy> = {
  en: {
    h1: 'Helping women with ADHD over 40 [[finally do the work]] they keep putting off',
    sub: 'Focus on our energy first, then build systems. Your first call, the Focus Audit, is free.',
    cta: 'Book Your Free Focus Audit',
    cred: 'UK-trained doctor with ADHD · Listed coach, ADHD Coaches Organization (ACO)',
    proofLabel: 'What people say',
    proof: [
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
    ],
    howTitle: 'How it [[works]]',
    steps: [
      { title: 'Free Focus Audit (45 to 60 minutes)', text: "We find what's keeping you stuck." },
      { title: 'Your plan', text: 'You leave with a plan for your goal, whether you work with me or not.' },
      { title: 'Monthly 1:1 coaching', text: 'Stop at the end of any month.' },
    ],
    aboutTitle: "I'm Dr Nick and I have [[ADHD]]",
    aboutBody:
      "In medical school I kept thinking: I know I'm capable, so why does everything feel this hard? At 26 I was diagnosed with ADHD. I stopped forcing my brain into systems built for other people, and now I help others do the same.",
    ffTitle: 'Frictionless Focus',
    ffBody:
      'Monthly 1:1 ADHD coaching built on the Fuel, Focus, Finish Method. Most people feel the first change within two weeks.',
    ffLink: 'See how it works →',
    guideTitle: 'ADHD Survival Guide',
    guideBody:
      "The practical guide I wish I had when I was first diagnosed. Real strategies for adults with ADHD, from someone who's lived it.",
    guideLink: 'Get the free guide →',
    finalTitle: 'Ready to get [[unstuck]]?',
    finalBody: 'Your Focus Audit is free, so no pressure.',
    contactTitle: 'Or send me a message',
    formName: 'Name',
    formEmail: 'Email',
    formMessage: 'Message',
    formSend: 'Send',
    phName: 'Your name',
    phEmail: 'your@email.com',
    phMessage: "What's on your mind?",
  },
  zh: {
    h1: '幫助 40 歲以上有 ADHD 的女性[[終於完成]]一直拖著沒做的事',
    sub: '先照顧好我們的能量，再建立系統。第一次通話「Focus Audit 專注力健檢」完全免費。',
    cta: '預約免費 Focus Audit',
    cred: '英國受訓、有 ADHD 的醫師 · ADHD Coaches Organization（ACO）名錄教練',
    proofLabel: '大家怎麼說',
    proof: [
      {
        img: img('zainab'),
        quote: '「我之前連床都下不了，也沒辦法設目標…這真的對我的生活幫助超大。」',
        who: 'Zainab',
        role: '自雇人資顧問',
      },
      {
        img: img('almila'),
        quote: '「我的 ADHD 症狀越來越輕，真的讓我很開心。」',
        who: 'Almila',
        role: '比利時創業者',
      },
      {
        img: img('jared'),
        quote: '「我當教練超過 35 年了，如果要推薦教練給 40 歲以上有 ADHD 的女性，Nick Straw 一定在我的名單上。」',
        who: 'Jared Kallen',
        role: '35 年資歷的 ADHD 教練',
      },
    ],
    howTitle: '怎麼[[進行]]',
    steps: [
      { title: '免費 Focus Audit（45 到 60 分鐘）', text: '一起找出是什麼讓你卡住。' },
      { title: '你的計畫', text: '不管之後有沒有跟我合作，你都會帶著一份達成目標的計畫離開。' },
      { title: '每月一對一教練', text: '任何一個月結束都可以停。' },
    ],
    aboutTitle: '我是 Dr Nick，我也有 [[ADHD]]',
    aboutBody:
      '在醫學院的時候我一直想：我知道自己有能力，但為什麼每件事都這麼難？26 歲那年，我被診斷出有 ADHD。我不再硬逼自己去適應那些為別人設計的系統，現在我幫其他人做到一樣的事。',
    ffTitle: '無摩擦專注計畫',
    ffBody: '以 Fuel、Focus、Finish 方法為基礎的每月一對一 ADHD 教練。大多數人兩週內就感覺到第一個改變。',
    ffLink: '看看怎麼進行 →',
    guideTitle: 'ADHD 生存指南',
    guideBody: '我希望確診時就有這本指南。給有 ADHD 的大人的實用策略，來自一個親身走過的人。',
    guideLink: '免費拿指南 →',
    finalTitle: '準備好[[突破]]了嗎？',
    finalBody: '你的 Focus Audit 免費，不用有壓力。',
    contactTitle: '或是留言給我',
    formName: '姓名',
    formEmail: '電子郵件',
    formMessage: '訊息',
    formSend: '送出',
    phName: '你的姓名',
    phEmail: '你的信箱',
    phMessage: '有什麼想說的嗎？',
  },
}
