export const profile = {
  name: 'Ahmed Tamer Ahmed', role: 'Mobile Developer', platforms: 'Flutter, Android & iOS', email: 'a.tamer7112002@gmail.com', phone: '+201028684980', location: 'Cairo, Egypt', linkedin: 'https://linkedin.com/in/a7medtamer7', github: 'https://github.com/atamer7112002', portfolio: 'https://atamer7112002.github.io/flutter_portfolio/',
  summary: 'I build and ship Flutter apps for Android and iOS, across travel and B2B commerce. I have freelanced on Mostaql since 2022, earning high client ratings for mobile projects with clients in Saudi Arabia, the UAE, and Qatar.',
};

export const experience = [
  {
    role: 'Mobile Developer',
    company: 'RunSoft',
    period: '02/2026 – Present',
    location: 'Cairo, Egypt',
    summary: 'Build and maintain BayToStay and Masane3 Online, both available on Google Play and the App Store.',
    bullets: [
      'Cut Android and iOS release turnaround from about three days to under one day using phased rollouts and Shorebird.',
      'Used production crash reports from live users to diagnose and fix an iOS 27 crash tied to AppDelegate changes.',
      'Profiled Flutter rendering and resolved UI-thread and GPU rasterization jank.',
    ],
  },
  {
    role: 'Mobile Developer',
    company: 'Forsova',
    period: '01/2026 – 09/2026',
    location: 'Remote / UAE',
    summary: 'Delivered three client apps using Flutter, Clean Architecture, BLoC/Cubit, Firebase Auth, Firestore, and Cloud Functions.',
    bullets: ['Managed testing and deployment, earning five-star Mostaql ratings across all three projects.'],
  },
  {
    role: 'Flutter Developer Intern',
    company: 'RASID',
    period: '05/2024 – 09/2024',
    location: 'Giza, Egypt',
    summary: 'Worked on mobile attendance and document workflows.',
    bullets: ['Integrated fingerprint attendance, document submission, and REST APIs with Dio token refresh.'],
  },
  {
    role: 'Freelance Mobile Developer',
    company: 'Mostaql',
    period: '2022 – Present',
    location: 'Remote',
    summary: 'Deliver Flutter projects for clients in Saudi Arabia, the UAE, and Qatar.',
    bullets: ['Earn high client ratings on Mostaql.'],
  },
];

export const projects = [
  {
    title: 'BayToStay',
    eyebrow: 'Vacation Rental Marketplace · RunSoft',
    description: 'A production booking platform with 4,000+ vacation rental units and dedicated flows for guests and hosts.',
    highlights: [
      'Integrated Kashier Mobile SDK for booking payments, including partial payments and outstanding balances. Routed FCM notifications to the appropriate booking screen.',
      'Built guest QR check-in with host scanning, PIN fallback, server-side verification, and stay-date checks.',
      'Built wallet transaction history and withdrawal requests via InstaPay, mobile wallets, and bank transfers.',
      'Automated Android and iOS beta distribution with GitHub Actions, Firebase App Distribution, Xcode Cloud, and TestFlight. Matched build numbers across platforms for the same commit.',
    ],
    tech: ['Flutter', 'Kashier Mobile SDK', 'FCM', 'GitHub Actions', 'TestFlight'],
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
    tech: ['Flutter', 'BLoC', 'Monorepo', 'Envied'],
    badge: 'Production',
    date: '02/2026 – Present',
    links: [['Google Play', 'https://play.google.com/store/apps/details?id=com.ValuxApps.Masane3Online'], ['App Store', 'https://apps.apple.com/us/app/id1453506308']],
    screenshots: [
      { file: 'masane3/masane3_online.png', label: 'Masane3 Online app screens', width: 1024, height: 504 },
    ],
  },
  {
    title: '2S Sales Hub',
    eyebrow: 'Sales Operations & ERP Integration',
    description: 'A Flutter app that integrates Odoo Online for sales workflows.',
    highlights: [
      'Stored offline edits in SQLite and synced them after reconnecting.',
    ],
    tech: ['Flutter', 'Odoo Online', 'SQLite'],
    badge: 'Demo',
    date: '',
    links: [['GitHub', 'https://github.com/atamer7112002/2s-sales-hub']],
  },
  {
    title: 'Centerly',
    eyebrow: 'Tutoring Operations Platform',
    description: 'Arabic-first tutoring management with a Flutter teacher app and a React secretary dashboard. Both share a Supabase backend with tenant-scoped access, attendance, and monthly or per-session billing.',
    tech: ['Flutter', 'Dart', 'React', 'Supabase'],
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
  { title: 'FinTrackr', eyebrow: 'Fintech / Personal Finance Tracker', description: 'Connects Flutter to native Android through Method Channels to detect bank SMS in the background and categorize transactions. Biometric authentication protects transaction history.', tech: ['Flutter', 'Method Channels', 'SMS', 'Biometric Auth'], badge: 'Native Android', date: '', links: [['GitHub', 'https://github.com/atamer7112002/FinTrackr']],
    screenshots: [
      { file: 'fintrackr/1.jpg', label: 'Agent login', width: 460, height: 1024 },
      { file: 'fintrackr/2.jpg', label: 'SIM management', width: 460, height: 1024 },
      { file: 'fintrackr/3.jpg', label: 'SMS sync success', width: 460, height: 1024 },
      { file: 'fintrackr/4.jpg', label: 'SIM sync results', width: 460, height: 1024 },
    ],
  },
];

export const skillGroups = [
  { label: 'Mobile & Architecture', items: ['Flutter', 'Dart', 'Clean Architecture', 'MVVM', 'BLoC/Cubit', 'Method Channels'] },
  { label: 'APIs & Testing', items: ['REST', 'Dio', 'Retrofit', 'Firebase Auth', 'Firestore', 'Cloud Functions', 'FCM', 'Unit & Widget Testing'] },
  { label: 'Release & Quality', items: ['GitHub Actions', 'Xcode Cloud', 'TestFlight', 'Shorebird', 'Firebase App Distribution'] },
];

export const education = [
  { period: '2019 – 2024', title: 'B.Sc. in Computer Science', institution: 'Suez Canal University' },
  { period: '2022 – 2024', title: 'Mobile Development (Cross-Platform & iOS)', institution: 'Information Technology Institute (ITI)' },
];

export const certifications = [
  'CS50x, Harvard University (2022)',
  'GDSC Flutter (2023)',
  'Flutter Development Bootcamp, Udemy (2023)',
];
