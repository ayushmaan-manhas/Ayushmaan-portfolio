export const EMAIL = 'ayush0183ayush0183@gmail.com';
export const PHONE = '+918968608342';
export const PHONE_LABEL = '+91 89686 08342';
export const GITHUB = 'https://github.com/ayushmaan-manhas';
export const LINKEDIN = 'https://www.linkedin.com/in/ayushmaan-manhas-327681259/';
export const RESUME = '/Ayushmaan_Manhas_Resume.pdf';
export const BANKTECH_REPO = `${GITHUB}/Banking-Platform`;
export const SHACK_REPO = `${GITHUB}/Academic-Management-Portal`;

export const sections = [
  ['Checkout demo', 'checkout'],
  ['Experience', 'experience'],
  ['Projects', 'projects'],
  ['Skills', 'skills'],
  ['Terminal', 'terminal'],
  ['Contact', 'contact'],
] as const;

export const stats = [
  { value: '29', label: 'payment providers integrated', href: '#experience' },
  { value: '3', label: 'FinTech product areas', href: '#experience' },
  { value: '97', label: 'BankTech API endpoints', href: '#projects' },
  { value: '2.5+', label: 'years of full-time experience', href: '#experience' },
];

export const strengths = [
  { title: 'Backend systems', text: 'Building APIs and backend modules with a focus on clean workflows, predictable behaviour and maintainable code.' },
  { title: 'Payments and security', text: 'Working with provider integrations, 3-D Secure, webhooks, tokenisation, authentication and transaction recovery.' },
  { title: 'Production and DevOps', text: 'Managing deployments and Linux application operations, including workers, schedulers, HTTPS and production debugging.' },
];

/* ---------- Checkout simulator ---------- */

export type NodeId = 'customer' | 'gateway' | 'threeds' | 'provider' | 'merchant' | 'stranger';
export type Tone = 'good' | 'bad';
export type ScenarioId = 'race' | 'forged' | 'order' | 'offline';

export type Step = {
  log: string;
  moves?: [NodeId, NodeId][];
  tone?: Tone;
  status?: string;
  charges?: number;
  locked?: boolean;
  merchant?: string;
};

export type Scenario = {
  id: ScenarioId;
  name: string;
  problem: string;
  guard: string;
  start: Step[];
  guarded: Step[];
  unguarded: Step[];
  guardedResult: string;
  unguardedResult: string;
};

export const scenarios: Scenario[] = [
  {
    id: 'race',
    name: 'Two arrivals at once',
    problem: 'The customer returns from 3-\u2060D Secure at the same moment as the webhook. Both want to take the payment.',
    guard: 'Row-level lock',
    start: [
      { log: 'Customer pays €49.00', moves: [['customer', 'gateway']], status: 'Created' },
      { log: 'Bank asks for 3-D Secure', moves: [['gateway', 'threeds']], status: 'Awaiting 3DS' },
      { log: 'Return and webhook arrive together', moves: [['threeds', 'gateway'], ['customer', 'gateway']] },
    ],
    guarded: [
      { log: 'First arrival locks the row', locked: true, status: 'Processing', tone: 'good' },
      { log: 'One charge goes to the provider', moves: [['gateway', 'provider']] },
      { log: 'Provider approves', moves: [['provider', 'gateway']], status: 'Completed', charges: 1 },
      { log: 'Second arrival sees Completed, stops', locked: false, tone: 'good' },
      { log: 'Merchant is notified', moves: [['gateway', 'merchant']], merchant: 'Told: paid' },
    ],
    unguarded: [
      { log: 'Both arrivals read “Awaiting 3DS”', status: 'Processing', tone: 'bad' },
      { log: 'Two charges go to the provider', moves: [['gateway', 'provider'], ['gateway', 'provider']], tone: 'bad' },
      { log: 'Provider approves both', moves: [['provider', 'gateway'], ['provider', 'gateway']], status: 'Completed', charges: 2, tone: 'bad' },
      { log: 'Merchant is notified', moves: [['gateway', 'merchant']], merchant: 'Told: paid' },
    ],
    guardedResult: 'Charged once. The second arrival waited for the lock, then found nothing left to do.',
    unguardedResult: 'Charged twice. The customer paid €98.00 for a €49.00 order.',
  },
  {
    id: 'forged',
    name: 'Forged webhook',
    problem: 'Someone who found the webhook address posts a fake “payment completed” message.',
    guard: 'HMAC signature check',
    start: [
      { log: 'Customer opens a €49.00 checkout', moves: [['customer', 'gateway']], status: 'Created' },
      { log: 'Unknown sender posts “completed”', moves: [['stranger', 'gateway']], tone: 'bad' },
    ],
    guarded: [
      { log: 'Signature is checked on the raw body', tone: 'good' },
      { log: 'No match, so the webhook is refused', moves: [['gateway', 'stranger']], tone: 'good' },
      { log: 'The transaction is left unchanged', tone: 'good' },
    ],
    unguarded: [
      { log: 'The message is taken at its word', status: 'Completed', tone: 'bad' },
      { log: 'Merchant is told the order is paid', moves: [['gateway', 'merchant']], merchant: 'Told: paid', tone: 'bad' },
    ],
    guardedResult: 'Refused. The order stays unpaid until a genuine payment arrives.',
    unguardedResult: 'The merchant ships an order nobody paid for.',
  },
  {
    id: 'order',
    name: 'Events out of order',
    problem: 'The provider sends “pending” then “completed”, but the network delivers them the other way round.',
    guard: 'Transaction state machine',
    start: [
      { log: 'Customer pays €49.00', moves: [['customer', 'gateway']], status: 'Created' },
      { log: 'Charge goes to the provider', moves: [['gateway', 'provider']], status: 'Processing' },
      { log: '“Completed” arrives first', moves: [['provider', 'gateway']], status: 'Completed', charges: 1 },
      { log: 'Merchant is notified', moves: [['gateway', 'merchant']], merchant: 'Told: paid' },
      { log: '“Pending” arrives late', moves: [['provider', 'gateway']] },
    ],
    guarded: [
      { log: 'Completed is final: late event ignored', tone: 'good' },
    ],
    unguarded: [
      { log: 'The status is overwritten', status: 'Pending', tone: 'bad' },
      { log: 'Merchant is told it is pending', moves: [['gateway', 'merchant']], merchant: 'Told: pending', tone: 'bad' },
    ],
    guardedResult: 'Still completed. A finished payment never moves back to an earlier state.',
    unguardedResult: 'A paid order now shows as pending, and the merchant holds the delivery.',
  },
  {
    id: 'offline',
    name: 'Merchant is offline',
    problem: 'The payment succeeds, but the merchant’s server is down when we call it with the result.',
    guard: 'Callback retries',
    start: [
      { log: 'Customer pays €49.00', moves: [['customer', 'gateway']], status: 'Created' },
      { log: 'Charge goes to the provider', moves: [['gateway', 'provider']], status: 'Processing' },
      { log: 'Provider approves', moves: [['provider', 'gateway']], status: 'Completed', charges: 1 },
      { log: 'Callback sent: no answer', moves: [['gateway', 'merchant']], merchant: 'Offline', tone: 'bad' },
    ],
    guarded: [
      { log: 'Callback is queued for another try', tone: 'good' },
      { log: 'Second try: still offline', moves: [['gateway', 'merchant']] },
      { log: 'Third try: 200 OK', moves: [['gateway', 'merchant']], merchant: 'Told: paid', tone: 'good' },
    ],
    unguarded: [
      { log: 'Nothing tries again', merchant: 'Never told', tone: 'bad' },
    ],
    guardedResult: 'Delivered on the third try. The merchant’s records match ours.',
    unguardedResult: 'The customer paid, and the merchant never finds out.',
  },
];

/* ---------- Experience ---------- */

export const workStack = ['Laravel', 'PHP', 'MySQL', 'REST / GraphQL', 'WebSockets', 'JWT / Sanctum', 'Linux', 'PHPUnit'];

export const work: { title: string; text: string; stack: string[]; play?: { id: ScenarioId; label: string } }[] = [
  {
    title: 'Payment gateway',
    text: 'Build and maintain a high-volume checkout platform integrating 29 providers across cards, 3-D Secure, open banking, crypto wallets, ACH payouts and subscriptions.',
    stack: ['Laravel', 'PHP', 'MySQL', 'REST / GraphQL'],
    play: { id: 'order', label: 'Play: events out of order' },
  },
  {
    title: 'Transaction integrity and security',
    text: 'Implement HMAC-verified webhooks, callback retries, tokenisation, fraud scoring and OTP authentication; use row-level locking to prevent duplicate charges during 3-D Secure recovery.',
    stack: ['Laravel', 'PHP', 'MySQL'],
    play: { id: 'race', label: 'Play: the duplicate charge' },
  },
  {
    title: 'Product APIs and integrations',
    text: 'Develop JWT/Sanctum-secured APIs and merchant, admin and agent portals; build a custom TLS WebSocket, HMAC and RFQ trading integration for card-to-USDT flows.',
    stack: ['Laravel', 'PHP', 'REST / GraphQL', 'WebSockets', 'JWT / Sanctum'],
  },
  {
    title: 'Production operations and mentoring',
    text: 'Personally manage Linux/cPanel deployments, queue workers, cron, HTTPS, environment secrets and production debugging. Mentor interns and junior developers through technical guidance and implementation support.',
    stack: ['Linux', 'MySQL', 'PHPUnit'],
  },
];

export const education = [
  { title: 'MSc Computer Science', place: 'Guru Nanak Dev University, Amritsar', years: '2021 to 2023' },
  { title: 'Bachelor of Computer Applications', place: 'Guru Nanak Dev University', years: '2018 to 2021' },
];

/* ---------- Projects ---------- */

export const banktech = {
  name: 'BankTech',
  kind: 'Full-stack digital banking platform',
  text: 'A portfolio banking application built around transaction integrity, secure authentication and payment workflows. I independently developed most of the application.',
  details: [
    'Double-entry ledger with transactional balance updates, holds and reversals',
    'RS256 / JWKS authentication, refresh-token rotation and session revocation',
    'Internal transfers plus SEPA, SEPA Instant and SWIFT workflows',
    '97 API endpoints with automated PHPUnit feature and unit tests',
  ],
  stack: ['Laravel 12', 'PHP', 'React 19', 'TypeScript', 'MySQL'],
  note: 'Portfolio project, not a licensed bank or live-money service.',
  link: BANKTECH_REPO,
};

export const shack = {
  name: 'The Study Shack',
  kind: 'Academic management platform',
  text: 'A full-stack platform for a multi-branch tuition academy, bringing public discovery, student services and administration into one application.',
  details: [
    'Public website, branch discovery, appointment booking and student registration',
    'Student and admin portals for attendance, courses, study material and fee workflows',
    'Socket.IO live updates, installable PWA and Web Push notifications',
    'Mobile Lighthouse: 93–100 performance and 100 accessibility',
  ],
  stack: ['MongoDB', 'Express 5', 'React 19', 'Node.js', 'TypeScript'],
  note: 'Lighthouse measurements were taken on the local production build.',
  link: SHACK_REPO,
};

/* ---------- Skills ---------- */

export type Place = 'work' | 'banktech' | 'shack';

export const places: Record<Place, string> = {
  work: 'Connect4Digital',
  banktech: 'BankTech',
  shack: 'The Study Shack',
};

/** Where each skill was used, taken from the resume. An empty list means the resume names no place. */
export const skillGroups: { title: string; items: [name: string, used: Place[]][] }[] = [
  {
    title: 'Backend',
    items: [
      ['PHP 8', ['work', 'banktech']], ['Laravel', ['work', 'banktech']], ['REST APIs', ['work', 'banktech']], ['GraphQL', ['work']],
      ['WebSockets', ['work', 'shack']], ['Node.js', ['shack']], ['Express.js', ['shack']], ['Queues and cron', ['work']], ['JWT / Sanctum', ['work']],
    ],
  },
  {
    title: 'Payments and security',
    items: [
      ['Payment integrations', ['work']], ['3-D Secure', ['work']], ['HMAC', ['work']], ['Webhooks', ['work']],
      ['Tokenisation', ['work']], ['Fraud scoring', ['work']], ['Google Pay', ['work']], ['Apple Pay', ['work']],
    ],
  },
  {
    title: 'Data and analysis',
    items: [
      ['MySQL', ['work', 'banktech']], ['MariaDB', []], ['MongoDB', ['shack']], ['Eloquent ORM', ['work', 'banktech']],
      ['Mongoose', ['shack']], ['Row-level locking', ['work']],
      ['Python', []], ['NumPy', []], ['Pandas', []], ['Microsoft Excel', []],
    ],
  },
  {
    title: 'Frontend',
    items: [
      ['React', ['banktech', 'shack']], ['TypeScript', ['banktech', 'shack']], ['JavaScript', []], ['Vue.js', []], ['Blade', []], ['Tailwind CSS', []],
    ],
  },
  {
    title: 'DevOps and testing',
    items: [
      ['Linux', ['work']], ['cPanel', ['work']], ['Apache', []], ['Production deployments', ['work']], ['Queue workers', ['work']],
      ['SSL / HTTPS', ['work']], ['Git', ['work']], ['PHPUnit', ['work', 'banktech']], ['Vitest', []], ['Supertest', []],
    ],
  },
  {
    title: 'AI-assisted engineering',
    items: [
      ['Claude Code', []], ['GitHub Copilot', []], ['OpenCode', []], ['Context engineering', []], ['Structured specifications', []], ['AI-assisted code and security review', []],
    ],
  },
];

export const learning = ['Redis', 'Docker', 'Kubernetes'];
