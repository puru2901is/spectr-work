// The whole guide, in the order a founder meets it. An item goes live when src/content/guides/<slug>.md exists.
// `day` is the study day in the GTM Engineer workbook that the guide comes from. `learn` is shown at the end of the
// finished guide as further reading, so the people we learned from get the credit.
export type Source = { name: string; url: string };
export type Item = { slug: string; title: string; day?: number; learn?: Source[] };
export type Stage = { id: string; name: string; line: string; finish: string; color: string; glow: string; items: Item[] };

const momTest = { name: 'The Mom Test, Rob Fitzpatrick', url: 'https://www.momtestbook.com/' };
const foundingSales = { name: 'Founding Sales, Pete Kazanjy', url: 'https://www.foundingsales.com/table-of-contents' };
const clay101 = { name: 'Clay 101, Clay University', url: 'https://university.clay.com/courses/clay-101' };

export const stages: Stage[] = [
  {
    id: 'know-the-customer', name: 'Know the customer', color: '#5b48d6', glow: '#9a8cff',
    line: 'Work out who has the problem and what they do about it today.',
    finish: 'A one-page customer brief',
    items: [
      { slug: 'customer-interview-questions', title: 'Ask questions that get honest answers', day: 1, learn: [momTest] },
      { slug: 'talk-to-users', title: 'Run your first customer interviews', day: 2, learn: [momTest, { name: 'How to Talk to Users, Y Combinator', url: 'https://www.youtube.com/watch?v=MT4Ig2uqjTc' }] },
      { slug: 'jobs-to-be-done', title: 'Find out what makes people buy', day: 3, learn: [{ name: 'The ultimate guide to JTBD, Bob Moesta', url: 'https://www.lennysnewsletter.com/p/the-ultimate-guide-to-jtbd-bob-moesta' }] },
      { slug: 'choose-a-narrow-customer', title: 'Choose one narrow customer to start with', day: 4, learn: [{ name: 'Understanding your ICP, Clay University', url: 'https://university.clay.com/lessons/understanding-your-icp-tam-sourcing' }] },
      { slug: 'check-people-will-pay', title: 'Check that people will pay' },
    ],
  },
  {
    id: 'build', name: 'Build the first version', color: '#2f5fd0', glow: '#6f9bff',
    line: 'Ship something small enough to finish and useful enough to charge for.',
    finish: 'A product 10 people use',
    items: [
      { slug: 'scope-an-mvp', title: 'Cut your first version down to one job' },
      { slug: 'build-with-ai-tools', title: 'Build it with AI tools when you work alone' },
      { slug: 'find-a-co-founder', title: 'Find a co-founder, or decide you don\'t need one' },
      { slug: 'set-up-domain-and-email', title: 'Set up your domain, email and payments' },
      { slug: 'find-beta-users', title: 'Find your first 10 beta users' },
    ],
  },
  {
    id: 'position-and-price', name: 'Position and price', color: '#0f7fae', glow: '#3fc4f0',
    line: 'Say what it is in one sentence and put a number next to it.',
    finish: 'A one-page go-to-market strategy',
    items: [
      { slug: 'sales-led-or-product-led', title: 'Sell it yourself or let the product sell?', day: 5, learn: [{ name: 'Sales-led vs product-led growth, General Catalyst', url: 'https://www.generalcatalyst.com/perspectives/sales-led-vs-product-led-growth' }] },
      { slug: 'what-customers-use-instead', title: 'List what customers would use instead of you', day: 7, learn: [{ name: 'April Dunford on Lenny\'s Podcast', url: 'https://www.youtube.com/watch?v=hdjlCLb9Hl8' }] },
      { slug: 'positioning', title: 'Explain your product in one sentence', day: 8, learn: [{ name: 'Positioning, April Dunford', url: 'https://www.lennysnewsletter.com/p/positioning' }] },
      { slug: 'price-for-first-customers', title: 'Set a price for your first 10 customers', day: 9, learn: [{ name: 'Pricing your AI product, Madhavan Ramanujam', url: 'https://www.lennysnewsletter.com/p/pricing-and-scaling-your-ai-product-madhavan-ramanujam' }] },
      { slug: 'write-a-landing-page', title: 'Write a landing page that gets signups' },
    ],
  },
  {
    id: 'launch', name: 'Launch', color: '#0b8a73', glow: '#33d6b3',
    line: 'Launch more than once, in places where your customers already are.',
    finish: 'A launch plan with dates',
    items: [
      { slug: 'product-launch-strategy', title: 'Plan a launch you can run alone', day: 10 },
      { slug: 'product-hunt-launch', title: 'Launch on Product Hunt, step by step' },
      { slug: 'startup-directories', title: 'Startup directories worth submitting to' },
      { slug: 'build-a-waitlist', title: 'Build a waitlist people remember joining' },
      { slug: 'after-the-launch', title: 'What to do the week after' },
    ],
  },
  {
    id: 'outbound', name: 'Outbound: go to customers', color: '#4d7f1b', glow: '#a3d94a',
    line: 'Start the conversation yourself, one person at a time.',
    finish: 'A sales playbook',
    items: [
      { slug: 'build-a-prospect-list', title: 'Build a list of people worth contacting', day: 13, learn: [{ name: 'The sales playbook for founders, Y Combinator', url: 'https://www.youtube.com/watch?v=DH7REvnQ1y4' }, foundingSales] },
      { slug: 'cold-email-for-founders', title: 'Write cold emails people answer', day: 14, learn: [foundingSales, { name: 'Email sequencer course, Clay University', url: 'https://university.clay.com/courses/email-sequencer' }] },
      { slug: 'email-deliverability', title: 'Keep your emails out of spam', day: 18, learn: [{ name: 'Email sequencer course, Clay University', url: 'https://university.clay.com/courses/email-sequencer' }] },
      { slug: 'linkedin-outreach', title: 'LinkedIn outreach without annoying people' },
      { slug: 'discovery-calls', title: 'Run your first sales call', day: 15, learn: [foundingSales] },
      { slug: 'product-demo', title: 'Give a demo about them, not you', day: 17, learn: [foundingSales] },
      { slug: 'objections-and-closing', title: 'Answer objections and ask for the sale', day: 16, learn: [foundingSales] },
    ],
  },
  {
    id: 'inbound', name: 'Inbound: help customers find you', color: '#9a6a00', glow: '#ffc94a',
    line: 'Be there when someone is already looking.',
    finish: 'Two channels that bring visitors each week',
    items: [
      { slug: 'seo-for-a-new-website', title: 'SEO for a brand new website' },
      { slug: 'get-mentioned-by-chatgpt', title: 'Get mentioned in ChatGPT and AI answers' },
      { slug: 'find-customers-on-reddit', title: 'Find customers on Reddit without getting banned' },
      { slug: 'post-on-x-and-linkedin', title: 'Post on X and LinkedIn when nobody follows you' },
      { slug: 'youtube-for-startups', title: 'YouTube and short video for a small product' },
      { slug: 'when-to-pay-for-ads', title: 'When to start paying for ads' },
    ],
  },
  {
    id: 'activate-and-keep', name: 'Turn users into customers', color: '#b84a12', glow: '#ff9a57',
    line: 'Find out why people sign up and then leave.',
    finish: 'A first five minutes that works',
    items: [
      { slug: 'activation-rate', title: 'Find the moment your product clicks', day: 23, learn: [{ name: 'What is a good activation rate?, Lenny Rachitsky', url: 'https://www.lennysnewsletter.com/p/what-is-a-good-activation-rate' }] },
      { slug: 'follow-up-with-signups', title: 'Follow up with every signup' },
      { slug: 'why-trials-do-not-convert', title: 'Why trials do not turn into payments' },
      { slug: 'get-your-first-testimonial', title: 'Get your first testimonial' },
      { slug: 'reduce-cancellations', title: 'Keep customers from cancelling' },
    ],
  },
  {
    id: 'automate', name: 'Automate the routine', color: '#b3263f', glow: '#ff6f86',
    line: 'Hand the repeated work to tools once you know it by heart.',
    finish: 'A 90-day plan and one running workflow',
    items: [
      { slug: 'saas-metrics', title: 'The few numbers to check each week', day: 11, learn: [{ name: 'SaaS Metrics 2.0, David Skok', url: 'https://www.forentrepreneurs.com/saas-metrics-2/' }] },
      { slug: 'what-to-automate', title: 'What to automate and what to keep doing by hand', day: 19, learn: [{ name: 'GTM engineering guide, Clay', url: 'https://www.clay.com/guides/gtm-engineering' }, clay101] },
      { slug: 'score-your-leads', title: 'Score 25 companies before you contact any', day: 20, learn: [clay101] },
      { slug: 'buying-signals', title: 'Spot the signs that someone is ready to buy', day: 21, learn: [{ name: 'Signals and ABM, Clay University', url: 'https://university.clay.com/courses/signals-abm' }, { name: 'Building effective agents, Anthropic', url: 'https://www.anthropic.com/engineering/building-effective-agents' }] },
      { slug: 'reply-workflow', title: 'Build a reply workflow with a human in it', day: 22, learn: [{ name: 'n8n courses', url: 'https://n8n.io/education/' }] },
      { slug: 'ninety-day-plan', title: 'Write a 90-day plan with a stop rule', day: 24 },
    ],
  },
  {
    id: 'run-the-company', name: 'Run the company', color: '#8a2f86', glow: '#e07ddb',
    line: 'The paperwork, money and habits behind the product.',
    finish: 'A company that can send an invoice',
    items: [
      { slug: 'build-beside-a-job', title: 'Build a company beside a full-time job' },
      { slug: 'register-a-company-in-india', title: 'Register a company in India: LLP or private limited' },
      { slug: 'startup-credits', title: 'Free startup credits and how to apply' },
      { slug: 'when-to-raise-money', title: 'When to raise money, and when not to' },
    ],
  },
];

// Every product in the family. Add the next one here.
export const tools = [
  { name: 'UpCite', url: 'https://www.upcite.co/', line: 'Finds what your customers search for, writes the articles and publishes them to your site.', stage: 'Inbound' },
  { name: 'RunByte', url: 'https://runbyte.tech/', line: 'Watches Reddit and shows you the posts where people are asking for what you sell.', stage: 'Outbound and inbound' },
];

export const toolLink = (url: string, where: string) => `${url}?utm_source=spectr&utm_medium=${where}`;
