// Homepage text for the redesign (Dec 2026). "[[words]]" marks the blue highlight in big headings.
import type { Lang } from '../ui'

type Copy = {
  book: string
  h1: string
  sub: string
  cta: string
  ctaNote: string
  watch: string
  creds: string[]
  aboutTitle: string
  aboutBody: string[]
  howTitle: string
  steps: { title: string; text: string }[]
  playLabel: string
  closeLabel: string
  result: string
  resultWho: string
  result2: string
  result2Who: string
  jaredQuote: string
  jaredWho: string
  methodTitle: string
  stages: { name: string; line: string; alt: string }[]
  faqTitle: string
  faqs: { q: string; a: string }[]
  finalTitle: string
  guideTitle: string
  guideLabel: string
  guidePoints: string[]
  guideLink: string
  footBlog: string
  footQuiz: string
  footPractitioners: string
  rights: string
}

export const translations: Record<Lang, Copy> = {
  en: {
    book: 'Free Focus Audit',
    h1: 'Helping women with ADHD over 40 [[finally do the work]] they keep putting off',
    sub: 'Focus on our energy first, then build systems.',
    cta: 'Book Your Free Focus Audit',
    ctaNote: 'Free, 45 to 60 minutes. You leave with a plan, whether you work with me or not.',
    watch: 'Watch how it works (3 min)',
    creds: [
      'MBChB, University of Edinburgh',
      'Registered doctor in Australia',
      'ADHD Coaches Organization',
      '78K on Instagram',
    ],
    aboutTitle: "I'm Dr Nick and I have [[ADHD]]",
    aboutBody: [
      "In medical school I kept thinking: I know I'm capable, so why does everything feel this hard? At 26 I was diagnosed with ADHD.",
      'I stopped forcing my brain into systems built for other people, and now I help others do the same.',
    ],
    howTitle: 'How it [[works]]',
    steps: [
      { title: 'Free Focus Audit (45 to 60 minutes).', text: "We find what's keeping you stuck." },
      { title: 'Your plan.', text: 'You leave with a plan for your goal, whether you work with me or not.' },
      { title: 'Monthly 1:1 coaching.', text: 'Stop at the end of any month.' },
    ],
    playLabel: "Play Zainab's video",
    closeLabel: 'Close video',
    result: '14 hours a day on Instagram down to 3, in two weeks',
    resultWho: 'Zainab, self-employed HR consultant',
    result2: 'From 70-hour weeks to 9 to 6, earning more.',
    result2Who: 'Emma, nail salon owner',
    jaredQuote: "I'd put Nick Straw on my short list of coaches I'd recommend to a woman over 40 with ADHD.",
    jaredWho: 'Jared Kallen, ADHD coach for 35 years',
    methodTitle: 'The [[Fuel, Focus, Finish]] Method',
    stages: [
      { name: 'Fuel.', line: 'Get your energy back first.', alt: 'Dr Nick boxing at the gym' },
      { name: 'Focus.', line: 'Choose what matters, then start and finish your work.', alt: 'Dr Nick writing at a desk' },
      { name: 'Finish.', line: 'One bad week no longer sends you back to zero.', alt: 'Dr Nick sitting on a rooftop' },
    ],
    faqTitle: 'Common [[questions]]',
    faqs: [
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
    ],
    finalTitle: 'Ready to get [[unstuck]]?',
    guideLabel: 'Free ADHD Survival Guide',
    guideTitle: "The Manual That Should've Come With Your Brain",
    guidePoints: [
      'The "just 5 minutes" rule for the work we keep putting off',
      'A phone plan: no social media for the first 3 to 4 hours of the day',
      'Bonus tools: a habit tracker and a Dopamine Audit',
    ],
    guideLink: 'Get the free guide',
    footBlog: 'Blog',
    footQuiz: 'Focus Quiz',
    footPractitioners: 'Recommended practitioners',
    rights: '© 2026 Dr Nick. All rights reserved.',
  },
  zh: {
    book: '免費 Focus Audit',
    h1: '幫助 40 歲以上有 ADHD 的女性[[終於完成]]一直拖著沒做的事',
    sub: '先照顧好我們的能量，再建立系統。',
    cta: '預約免費 Focus Audit',
    ctaNote: '免費，45 到 60 分鐘。不管之後有沒有跟我合作，你都會帶著一份計畫離開。',
    watch: '看看怎麼進行（3 分鐘）',
    creds: ['MBChB，愛丁堡大學', '澳洲註冊醫師', 'ADHD Coaches Organization', 'Instagram 78K 追蹤'],
    aboutTitle: '我是 Dr Nick，我也有 [[ADHD]]',
    aboutBody: [
      '在醫學院的時候我一直想：我知道自己有能力，但為什麼每件事都這麼難？26 歲那年，我被診斷出有 ADHD。',
      '我不再硬逼自己去適應那些為別人設計的系統，現在我幫其他人做到一樣的事。',
    ],
    howTitle: '怎麼[[進行]]',
    steps: [
      { title: '免費 Focus Audit（45 到 60 分鐘）。', text: '一起找出是什麼讓你卡住。' },
      { title: '你的計畫。', text: '不管之後有沒有跟我合作，你都會帶著一份達成目標的計畫離開。' },
      { title: '每月一對一教練。', text: '任何一個月結束都可以停。' },
    ],
    playLabel: '播放 Zainab 的影片',
    closeLabel: '關閉影片',
    result: '每天滑 14 小時 Instagram，兩週內降到 3 小時',
    resultWho: 'Zainab，自雇人資顧問',
    result2: '從每週工作 70 小時，到朝九晚六，收入還更高。',
    result2Who: 'Emma，美甲店老闆',
    jaredQuote: '如果要推薦教練給 40 歲以上有 ADHD 的女性，Nick Straw 一定在我的名單上。',
    jaredWho: 'Jared Kallen，35 年資歷的 ADHD 教練',
    methodTitle: '[[Fuel、Focus、Finish]] 方法',
    stages: [
      { name: 'Fuel。', line: '先把能量找回來。', alt: 'Dr Nick 在健身房打拳' },
      { name: 'Focus。', line: '選出重要的事，然後開始、做完。', alt: 'Dr Nick 在書桌前寫字' },
      { name: 'Finish。', line: '一個糟糕的禮拜，不會再讓你回到原點。', alt: 'Dr Nick 坐在頂樓' },
    ],
    faqTitle: '常見[[問題]]',
    faqs: [
      {
        q: '教練計畫要多久？',
        a: '按月進行，任何一個月結束都可以停。大多數人兩週內就感覺到第一個改變。達成目標後，大多數人會再設下一個目標。',
      },
      {
        q: '我已經在吃 ADHD 的藥了，這還適合我嗎？',
        a: '藥物幫大腦專注，但不會幫你建立系統。教練是幫你建立工作需要的系統，不管有沒有吃藥都一樣。任何用藥上的調整，都要跟你的醫師討論。',
      },
      {
        q: '免費的 Focus Audit 會做什麼？',
        a: '不到一小時，我們一起找出是什麼讓你卡住。不管之後有沒有跟我合作，你都會帶著一份達成目標的計畫離開。',
      },
    ],
    finalTitle: '準備好[[突破]]了嗎？',
    guideLabel: '免費 ADHD 生存指南',
    guideTitle: '你的大腦早該附上的使用說明書',
    guidePoints: [
      '「只要 5 分鐘」法則，搞定一直拖著沒做的事',
      '手機計畫：起床後 3 到 4 小時不碰社群媒體',
      '加碼工具：習慣追蹤表跟多巴胺檢查表 (Dopamine Audit)',
    ],
    guideLink: '免費領取指南',
    footBlog: '部落格',
    footQuiz: '專注力測驗',
    footPractitioners: '推薦的專業人士',
    rights: '© 2026 Dr Nick. 版權所有。',
  },
}
