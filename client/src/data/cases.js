// Case studies shown in the Cases section and on /cases/:slug.
//
// Keep everything here factual. No made-up metrics: if a number isn't
// measured, leave it out. Client projects never name the client and never
// show their data.
//
// `screenshots[].src` is optional. Without it the case page shows a framed
// placeholder with the caption, so the layout is ready before the images are.
// Put real images in client/public/cases/<slug>/ and set src to
// '/cases/<slug>/<file>.png'.

export const CASES = [
  {
    slug: 'protego',
    title: 'Protego',
    accent: 'text-red',
    animation: 'grid',
    kind: 'Our product',
    status: 'Proof of concept, live on its first site',
    preview: 'AI reads a building plan and puts every device on the map',
    problem:
      'Fire-suppression crews install hundreds of devices per building, working from PDF floor plans and phone calls. Setting up a new site meant marking every device on the plan by hand, and the office only knew what was done when someone called in.',
    built: [
      'An admin uploads the floor-plan PDF. A separate Python service splits it into floors, reads the legend with Claude vision, and places a pin for every device it finds. The admin reviews the pins and commits them.',
      'Each worker then gets their own branch of the map, like a floor or a zone, and works it from their phone. The owner sees every branch on one dashboard and merges finished work into the main map, which is the version handed over for approval.',
      'Sites lose signal all the time, so every action a phone makes is queued offline and replayed safely when it reconnects. The interface runs in Hebrew, Russian and English, right-to-left included.',
    ],
    stack: ['Next.js 14', 'PostgreSQL', 'Python', 'Claude vision', 'PDF.js', 'Konva', 'Docker', 'Railway', 'Playwright'],
    results: [
      'Running as a proof of concept on its first real building.',
      'Site setup goes from marking every device by hand to reviewing pins the AI placed.',
      'Workers keep logging progress with no signal, and nothing gets counted twice.',
      'Public interactive demo and a 20-second video walkthrough.',
    ],
    screenshots: [
      { caption: 'Floor plan after AI map generation, pins ready for review' },
      { caption: 'Owner dashboard with each worker’s branch of the map' },
      { caption: 'Worker’s Today screen on a phone' },
    ],
  },
  {
    slug: 'kapi',
    title: 'Kapi',
    accent: 'text-gold',
    animation: 'cards',
    kind: 'Our product',
    status: 'Live at kapi.today',
    preview: 'Online booking for small service businesses, synced with Google Calendar',
    problem:
      'Salons, therapists and consultants still take bookings over WhatsApp and keep them in a diary or a calendar app. Slots get double-booked, and the calendar and the booking list drift apart.',
    built: [
      'A multi-tenant booking system. Clients pick a service and a free slot on a public page. The business manages services, working hours, days off, bookings and clients from its own dashboard.',
      'Two-way Google Calendar sync: a booking becomes a calendar event, and anything added to the calendar blocks that time for booking. It runs on OAuth and Google push notifications, with background jobs in Celery.',
      'Booking is atomic. A Redis lock plus an overlap check in PostgreSQL means two people grabbing the same slot at the same moment can’t both get it.',
    ],
    stack: ['FastAPI', 'SQLAlchemy', 'PostgreSQL', 'Redis', 'Celery', 'Next.js 14', 'TanStack Query', 'Tailwind', 'Docker', 'Railway'],
    results: [
      'Live at kapi.today.',
      'One codebase serves any number of businesses, each with its own data.',
      'Built so a slot can never be sold twice, even under load.',
      'Mobile apps for the App Store and Google Play are planned next.',
    ],
    links: [{ label: 'kapi.today', href: 'https://kapi.today' }],
    screenshots: [
      { caption: 'Public booking page: pick a service and a time' },
      { caption: 'Business dashboard with the week’s bookings' },
      { caption: 'Google Calendar connected in settings' },
    ],
  },
  {
    slug: 'home-services-marketplace',
    title: 'Home-Services Lead Marketplace',
    accent: 'text-red',
    animation: 'network',
    kind: 'Client project',
    status: 'In progress: backend done, frontend being built',
    preview: 'Two-sided marketplace with payments, payouts and disputes, built as eight services',
    problem:
      'Lead generators book more home-service appointments than they can serve. Contractors want more jobs. The client needed a marketplace where one side lists booked appointments and the other buys them, with payments, payouts and disputes handled properly.',
    built: [
      'Eight backend services: six in Java and Spring Boot (accounts, listings, marketplace, payments, disputes, admin) and two in Python and FastAPI (lead intake and notifications). Each service owns its own MongoDB database and they talk through RabbitMQ events.',
      'Payments run on Stripe Connect, with a ledger, payouts and a dispute flow that can freeze or refund money. Leads come in from CRM webhooks, Zapier, API keys or spreadsheets and are normalised on the way in.',
      'Every API is an OpenAPI contract, and the React frontend’s clients are generated from it, so a mismatch between frontend and backend fails the build instead of failing in production. Every merge runs the full test suite and deploys automatically, with a health check before it goes live.',
    ],
    stack: ['Java', 'Spring Boot', 'Python', 'FastAPI', 'MongoDB', 'RabbitMQ', 'Stripe Connect', 'React 19', 'TypeScript', 'Docker', 'AWS EC2', 'GitHub Actions'],
    results: [
      'All eight backend services built and covered by tests.',
      'Card checkout works end to end in Stripe test mode.',
      'Automated deploys on every merge, with rollback if the health check fails.',
      'Client name and data kept private.',
    ],
    screenshots: [
      { caption: 'Marketplace view: listings with contact details masked until purchase' },
      { caption: 'Seller dashboard' },
      { caption: 'Architecture diagram of the eight services' },
    ],
  },
  {
    slug: 'java-docs-assistant',
    title: 'Java Docs AI Assistant',
    accent: 'text-gold',
    animation: 'stream',
    kind: 'Open-source demo',
    status: 'Deployed, code on GitHub',
    preview: 'Answers Java questions from Oracle’s specs only, with a citation for every claim',
    problem:
      'Developers ask chatbots about Java and get confident answers that are sometimes simply wrong. The goal was an assistant that only answers from Oracle’s official language and JVM specifications and shows exactly where each answer came from.',
    built: [
      'The Java Language and JVM specifications for Java 8, 17 and 21 are split into more than 2,800 chunks and indexed in ChromaDB.',
      'Search combines keyword matching (BM25) with vector search and merges the two lists with reciprocal rank fusion. Pure vector search misses exact terms like volatile or a section number; keywords alone miss paraphrases. Together they catch both.',
      'Claude writes the answer from the retrieved passages and streams it to the browser token by token, followed by the list of spec sections it used. Conversations are kept per session, so follow-ups like “show me an example” work.',
    ],
    stack: ['Python', 'FastAPI', 'Claude API', 'ChromaDB', 'Redis', 'PostgreSQL', 'React', 'Vite', 'Docker', 'Railway'],
    results: [
      'Every answer links back to the spec section it is based on.',
      'Streams answers live instead of making you wait for the whole reply.',
      'The same setup works for any company’s own documents: manuals, policies, wikis.',
    ],
    links: [{ label: 'Code on GitHub', href: 'https://github.com/SemionRutshtein/jdk-chat-agent' }],
    screenshots: [
      { caption: 'Chat answer with spec citations underneath' },
      { caption: 'Choosing the Java version' },
      { caption: 'Session history in the sidebar' },
    ],
  },
  {
    slug: 'el-voice',
    title: 'EL Voice',
    accent: 'text-red',
    animation: 'pulse',
    kind: 'Our product',
    status: 'Deployed, invite only',
    preview: 'Small text-to-speech app with invite-only access and monthly quotas',
    problem:
      'Good AI voiceovers usually mean giving everyone their own ElevenLabs account and hoping the bill stays sane. The idea here was one shared setup, with access by invite and a clear monthly limit per person.',
    built: [
      'A web app where invited users type or paste text, pick a voice and get audio back. Access is limited to an email allowlist, and each user has a monthly quota.',
      'Generated audio is stored and can be played back or downloaded later from a personal voice library. The speech provider is swappable, ElevenLabs or Gemini, through one setting.',
    ],
    stack: ['Next.js 15', 'PostgreSQL', 'Drizzle', 'ElevenLabs', 'Gemini', 'Railway'],
    results: [
      'Deployed on Railway, open to invited users only.',
      'Spending stays predictable thanks to per-user monthly quotas.',
    ],
    screenshots: [
      { caption: 'Generate screen: text, voice and settings' },
      { caption: 'Voice library with saved audio' },
    ],
  },
]

export function getCase(slug) {
  return CASES.find((c) => c.slug === slug)
}
