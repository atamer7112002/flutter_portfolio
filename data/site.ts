export const profile = {
  name: 'Ahmed Tamer Ahmed', role: 'Mobile Software Engineer', email: 'a.tamer7112002@gmail.com', phone: '+201028684980', location: 'Cairo, Egypt', linkedin: 'https://linkedin.com/in/a7medtamer7', github: 'https://github.com/atamer7112002', portfolio: 'https://atamer7112002.github.io/flutter_portfolio/',
  summary: 'I build and ship Flutter apps for Android and iOS, from booking and payments to crash fixes and release automation. I have freelanced on Mostaql since 2022, earning high client ratings for mobile projects with clients in Saudi Arabia, the UAE, and Qatar.',
};

export const experience = [
  {
    role: 'Mobile Developer',
    company: 'RunSoft',
    period: '02/2026 – Present',
    location: 'Cairo, Egypt',
    summary: 'Build and maintain BayToStay and Masane3 Online, both available on Google Play and the App Store.',
    bullets: [
      'Cut Android and iOS release turnaround from about three days to under one day using staged rollouts and Shorebird.',
      'Used production crash reports from live users to diagnose and fix an iOS 27 crash tied to AppDelegate changes.',
      'Profiled Flutter rendering and resolved UI-thread and GPU rasterization jank.',
      'Automated Android and iOS beta distribution with GitHub Actions, Firebase App Distribution, Xcode Cloud, and TestFlight. Matched build numbers across platforms for the same commit.',
    ],
  },
  {
    role: 'Mobile Developer',
    company: 'Forsova',
    period: '01/2026 – 09/2026',
    location: 'Remote / UAE',
    summary: 'Delivered three client apps using Flutter, Clean Architecture, BLoC/Cubit, Firebase Auth, Firestore, and Cloud Functions.',
    bullets: ['Managed testing, client feedback, and deployment, earning five-star Mostaql ratings across all three projects.'],
  },
  { role: 'Flutter Developer Intern', company: 'RASID', period: '05/2024 – 09/2024', location: 'Giza, Egypt', summary: 'Contributed to an enterprise workforce management app used in production.', bullets: ['Contributed to an enterprise workforce management app that captured remote employee biometric fingerprints for clock-in/out and enabled digital submission of documents and reports, replacing paper-based workflows', 'Collaborated with backend developers and UX designers in an Agile team environment', 'Integrated RESTful APIs with Dio, implementing interceptors for token refresh and centralized error handling'] },
  {
    role: 'Freelance Mobile Developer',
    company: 'Mostaql',
    period: '2022 – Present',
    location: 'Remote',
    summary: 'Deliver Flutter projects for clients in Saudi Arabia, the UAE, and Qatar.',
    bullets: ['Work with clients from requirements and implementation through testing and handoff, earning high client ratings.'],
  },
];

export const projects = [
  {
    title: 'BayToStay',
    eyebrow: 'Vacation Rental Marketplace · RunSoft',
    description: 'A production booking platform with 4,000+ vacation rental units and dedicated flows for guests and hosts.',
    highlights: [
      'Integrated Kashier Mobile SDK for booking payments, including partial payments and outstanding balances. Routed FCM notifications to the appropriate booking screen.',
      'Built guest QR check-in with host scanning, PIN fallback, server-side verification, and availability based on stay dates.',
      'Built wallet transaction history and withdrawal requests via InstaPay, mobile wallets, and bank transfers.',
      'Implemented Smart Search flows for guest stay preferences and host listing offers, plus region-aware discovery and listing selection.',
    ],
    tech: ['Flutter', 'Kashier Mobile SDK', 'FCM', 'Google Maps', 'Shorebird'],
    badge: 'Production',
    date: '02/2026 – Present',
    links: [['Google Play', 'https://play.google.com/store/apps/details?id=com.runsoft.bay_to_stay'], ['App Store', 'https://apps.apple.com/eg/app/bay-to-stay/id6743452055']],
    screenshots: [
      { file: 'baytostay/1.webp', label: 'BayToStay screen 1', width: 230, height: 500 },
      { file: 'baytostay/2.webp', label: 'BayToStay screen 2', width: 230, height: 500 },
      { file: 'baytostay/3.webp', label: 'BayToStay screen 3', width: 230, height: 500 },
      { file: 'baytostay/4.webp', label: 'BayToStay screen 4', width: 230, height: 500 },
    ],
  },
  {
    title: 'Masane3 Online',
    eyebrow: 'B2B Marketplace · RunSoft',
    description: 'An industrial marketplace connecting factories, suppliers, and customers.',
    highlights: [
      'Built supplier and product catalog flows with BLoC across shared and feature-specific modules in a Flutter monorepo.',
      'Configured staging and production builds with type-safe environment variables using Envied.',
    ],
    tech: ['Flutter', 'Clean Architecture', 'BLoC', 'Monorepo', 'Envied'],
    badge: 'Production',
    date: '02/2026 – Present',
    links: [['Google Play', 'https://play.google.com/store/apps/details?id=com.ValuxApps.Masane3Online'], ['App Store', 'https://apps.apple.com/eg/app/id1453506308']],
    screenshots: [
      { file: 'masane3/masane3_online.png', label: 'Masane3 Online app screens', width: 1024, height: 504 },
    ],
  },
  {
    title: '2S Sales Hub',
    eyebrow: 'Sales Operations & ERP Integration',
    description: 'A Flutter sales app for 2S Homewear backed by Odoo Online. It supports customer management, sales orders, and quotation confirmation.',
    highlights: [
      'Persisted offline customer phone edits in SQLite across app restarts and synchronized them when connectivity returned.',
      'Verified the integration against a live Odoo demo, documented 43 passing tests, and tested a signed Android build on an emulator.',
    ],
    tech: ['Flutter', 'Odoo Online', 'XML-RPC', 'SQLite'],
    badge: 'Demo',
    date: '',
    links: [['GitHub', 'https://github.com/atamer7112002/2s-sales-hub']],
  },
  {
    title: 'Centerly',
    eyebrow: 'Tutoring Operations Platform',
    description: 'Arabic-first platform for independent tutoring teachers. The Flutter app brings schedules, groups, attendance, and collections into one place, while secretaries record daily operations in a React dashboard. Both apps share a Supabase backend with tenant-scoped access and monthly or per-session billing.',
    tech: ['Flutter', 'Dart', 'React', 'TypeScript', 'Supabase'],
    badge: 'Production',
    date: '',
    links: [
      ['Teacher app source', 'https://github.com/Centerly-it/Centerly_mobile'],
      ['Secretary web app', 'https://centerly-secretary.pages.dev/'],
    ],
    screenshots: [
      { file: 'centerly/splash.jpg', label: 'Splash screen' },
      { file: 'centerly/dashboard.png', label: 'Teacher dashboard' },
      { file: 'centerly/groups.png', label: 'Group directory' },
      { file: 'centerly/finance.png', label: 'Finance overview' },
    ],
  },
  { title: 'FinTrackr', eyebrow: 'Fintech / Personal Finance Tracker', description: 'Personal finance app that automatically reads and parses incoming financial SMS messages from banks and payment providers through native Android Method Channels, categorizes income, expense, and transfer transactions, detects SMS in the background, shows dual-SIM status, and protects transaction history with biometric authentication.', tech: ['Flutter', 'Clean Architecture', 'BLoC', 'Method Channels', 'SMS', 'Biometric Auth'], badge: 'Native Android', date: '01/2026 – 02/2026', links: [['GitHub', 'https://github.com/atamer7112002/FinTrackr']],
    screenshots: [
      { file: 'fintrackr/1.jpg', label: 'Agent login', width: 460, height: 1024 },
      { file: 'fintrackr/2.jpg', label: 'SIM management', width: 460, height: 1024 },
      { file: 'fintrackr/3.jpg', label: 'SMS sync success', width: 460, height: 1024 },
      { file: 'fintrackr/4.jpg', label: 'SIM sync results', width: 460, height: 1024 },
    ],
  },
  { title: 'RASID Mobile App', eyebrow: 'Enterprise Workforce Management', description: 'Enterprise workforce management application using Clean Architecture, BLoC/Cubit, REST APIs, and Firebase services for biometric clock-in/out, authentication, real-time updates, and digital document workflows.', tech: ['Flutter', 'BLoC', 'Firebase', 'REST APIs'], badge: 'Enterprise', date: '05/2024 – 09/2024', links: [] },
];

export const skillGroups = [
  { label: 'Core', items: ['Flutter', 'Dart', 'Cross-Platform Mobile Development'] },
  { label: 'Architecture & Patterns', items: ['Clean Architecture', 'MVVM', 'Repository Pattern', 'Modular / Monorepo Architecture'] },
  { label: 'State Management', items: ['BLoC', 'Cubit'] },
  { label: 'Networking & Backend', items: ['REST APIs', 'Dio', 'Retrofit', 'Firebase Auth', 'Firestore', 'Functions', 'Supabase', 'Odoo Online', 'SQLite'] },
  { label: 'Native Integration', items: ['Method Channels', 'SMS & Background Tasks', 'Biometric Authentication'] },
  { label: 'Observability & Quality', items: ['Sentry', 'Crashlytics', 'Unit & Widget Testing', 'Memory Profiling', 'Performance Optimization'] },
  { label: 'Release Engineering', items: ['GitHub Actions', 'Xcode Cloud', 'Firebase App Distribution', 'Flavor Config', 'Envied', 'Shorebird', 'TestFlight', 'Staged Rollouts', 'Build Runner'] },
  { label: 'Tools', items: ['Git', 'GitHub', 'Android Studio', 'VS Code', 'Postman', 'Cloudflare'] },
];

export const education = [
  { period: '09/2019 – 2024', title: 'Bachelor of Computer Science', institution: 'Faculty of Computers & Informatics, Suez Canal University', location: 'Ismailia, Egypt' },
  { period: '2022 – 2024', title: 'Mobile Development (Cross-Platform & iOS)', institution: 'Information Technology Institute (ITI)', location: 'Ismailia, Egypt' },
];

export const certifications = [
  'CS50x: Introduction to Computer Science — Harvard University (2022)',
  'Flutter Certification — Google Developer Student Clubs / GDSC (2023)',
  'Flutter Development Bootcamp — Udemy (2023)',
];
