export interface ExperienceItem {
  id: string;
  company: string;
  role: string;
  location: string;
  period: string;
  highlights: string[];
  skills: string[];
  badge?: string;
}

export interface ProjectItem {
  id: string;
  title: string;
  year: string;
  category: 'personal' | 'professional';
  company?: string;
  summary: string;
  description: string;
  features: string[];
  technologies: string[];
  playStoreUrl?: string;
  githubUrl?: string;
  demoUrl?: string;
  statusBadge?: string;
}

export interface SkillCategory {
  name: string;
  skills: string[];
}

export interface CertificationItem {
  name: string;
  issuer: string;
  icon?: string;
}

export interface EducationItem {
  degree: string;
  institution: string;
  location: string;
  period: string;
}

export const PERSONAL_INFO = {
  fullName: "Shreeram Kumar Kushwaha",
  shortName: "Shreeram Kushwaha",
  headline: "Mobile App Developer",
  experienceYears: "3+",
  summary: "Mobile App Developer with 3+ years of experience building and deploying end-to-end mobile applications using Flutter and Kotlin (XML). Experienced in UI development, API integration, payment systems, and Play Store deployment.",
  location: "Mumbai, Maharashtra, India",
  phone: "+91 9560837525",
  phoneRaw: "+919560837525",
  email: "kshreeram813@gmail.com",
  linkedInUrl: "https://www.linkedin.com/in/kshreeram9",
  linkedInHandle: "kshreeram9",
  gitHubUrl: "https://github.com/kshreeram813",
  gitHubHandle: "kshreeram813",
  resumePath: "/assets/Shreeram-Kushwaha-Resume.pdf",
  portraitPath: "/images/shreeram-portrait.webp",
  portraitFallback: "/images/shreeram-portrait.jpg",
  stats: [
    { label: "Experience", value: "3+ Years" },
    { label: "Core Platforms", value: "Android & Flutter" },
    { label: "POS & Payments", value: "Nexgo & PAX SDKs" },
    { label: "Security", value: "JWE & Certificate Auth" }
  ]
};

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    name: "Languages",
    skills: ["Kotlin", "Java", "Dart"]
  },
  {
    name: "Mobile Development",
    skills: ["Flutter", "Android SDK", "XML (UI Design)", "MVVM Architecture"]
  },
  {
    name: "State Management",
    skills: ["BLoC", "Cubit", "setState"]
  },
  {
    name: "Networking & Integrations",
    skills: [
      "REST APIs",
      "Retrofit",
      "WebSockets",
      "gRPC",
      "Firebase",
      "JSON Parsing",
      "Google Pay Integration",
      "Payment SDKs (Nexgo, PAX)"
    ]
  },
  {
    name: "Database & Storage",
    skills: ["SQLite", "Room Database", "Firebase Firestore", "SharedPreferences"]
  },
  {
    name: "Security & Encryption",
    skills: ["JWE Encryption/Decryption", "Certificate-based Authentication", "AES Encryption"]
  },
  {
    name: "Tools & Environments",
    skills: [
      "Git",
      "GitHub",
      "Bitbucket",
      "Android Studio",
      "VS Code",
      "Postman",
      "Firebase Console",
      "SOAP UI"
    ]
  },
  {
    name: "Testing & Monitoring",
    skills: [
      "Unit Testing (JUnit, Mockito)",
      "UI Testing (Espresso)",
      "API Testing (Postman, SoapUI)",
      "App Performance Monitoring"
    ]
  }
];

export const WORK_EXPERIENCE: ExperienceItem[] = [
  {
    id: "omnipayments",
    company: "OmniPayments Software Pvt Ltd",
    role: "Software Engineer (Mobile Applications)",
    location: "Mumbai, India",
    period: "March 2025 – Present",
    badge: "Current Role",
    highlights: [
      "Developed mobile applications using Kotlin, Java (XML UI) and Flutter for enterprise banking, wallet, booking, and merchant solutions.",
      "Integrated REST APIs and hardware payment SDKs (Nexgo, PAX) for card-based payments (Swipe, Insert, Tap / Contactless NFC).",
      "Built merchant POS, wallet banking, and PaddleSport booking applications with wallet recharge, transaction management, and slot booking.",
      "Integrated third-party services including Google Pay, authentication systems, and barcode/QR scanner APIs.",
      "Implemented secure communications using JWE encryption/decryption and certificate-based authentication for sensitive financial data.",
      "Managed end-to-end app release lifecycle including production build generation, testing, and deployment to the Google Play Store."
    ],
    skills: ["Kotlin", "Java", "Flutter", "Nexgo SDK", "PAX SDK", "JWE", "Google Pay", "REST APIs", "Play Store"]
  },
  {
    id: "telestratum",
    company: "Telestratum Networks Pvt Ltd",
    role: "Software Engineer (Mobile Applications)",
    location: "Bangalore, India",
    period: "May 2023 – March 2025",
    highlights: [
      "Developed Android applications using Kotlin and Java with XML-based UI design and cross-platform Flutter solutions.",
      "Integrated RESTful APIs, Retrofit, WebSockets, and gRPC for high-throughput real-time data synchronization.",
      "Managed local and cloud persistence using Room Database, SQLite, Firestore, AES Encryption, and SharedPreferences.",
      "Optimized app performance and responsiveness using Kotlin Coroutines and background task handling with WorkManager.",
      "Designed scalable architectural frameworks for state and task execution, optimizing runtime memory and data throughput.",
      "Worked on Flutter-based UI development for cross-platform client applications."
    ],
    skills: ["Kotlin", "Java", "Flutter", "Retrofit", "WebSockets", "gRPC", "Room DB", "Coroutines", "WorkManager", "AES"]
  }
];

export const PERSONAL_PROJECTS: ProjectItem[] = [
  {
    id: "money-calc",
    title: "MoneyCalc",
    year: "2026",
    category: "personal",
    summary: "Comprehensive cross-platform financial calculator published on the Google Play Store for loan, investment, and tax planning.",
    description: "A production financial utility application engineered with Flutter for rapid financial calculations. Empowers users with loan planning, investment analysis, and tax modeling through a streamlined user experience.",
    features: [
      "Multi-module calculators: EMI, loan eligibility, SIP, Fixed Deposit (FD), inflation impact, income tax, GST, and age calculations",
      "Side-by-side comparison engine to analyze different loan tenures and investment yields",
      "Clean, user-centric Flutter UI designed for high-precision arithmetic and instant responsive calculations",
      "Published on Google Play Store for public use"
    ],
    technologies: ["Flutter", "Dart", "Git", "Play Store"],
    playStoreUrl: "https://play.google.com/store/apps/details?id=com.kushwaha.moneycalc",
    statusBadge: "Published on Google Play"
  },
  {
    id: "brain-trainer",
    title: "BrainTrainer: Brain Games",
    year: "2026",
    category: "personal",
    summary: "Offline-first cognitive training and puzzle application published on the Google Play Store with daily challenges and performance tracking.",
    description: "An interactive educational and cognitive puzzle application designed for all age groups to sharpen memory, mental arithmetic, reflexes, and pattern recognition without requiring an account or internet connection.",
    features: [
      "Interactive mini-games including Memory Game, Math Puzzle, Reaction Test, and Pattern Match across multiple difficulty levels",
      "Daily Challenges to encourage consistent cognitive practice and track day-to-day improvement",
      "Detailed local performance tracking monitoring scores, accuracy, wins/losses, average response time, and daily streaks",
      "Customizable local user profiles with full offline support on Google Play Store"
    ],
    technologies: ["Android", "Google Play", "Offline Storage"],
    playStoreUrl: "https://play.google.com/store/apps/details?id=com.kushwaha.braintrainer",
    statusBadge: "Published on Google Play"
  },
  {
    id: "image-toolkit",
    title: "ImageToolkit",
    year: "2025",
    category: "personal",
    summary: "Cross-platform mobile utility published on Google Play for on-device image processing, conversion, compression, and document generation.",
    description: "A high-performance mobile utility suite designed with Flutter and modern image processing APIs, delivering everyday image editing and conversion tools directly on the user's device.",
    features: [
      "High-speed image resizing, cropping, compression, and format conversion (PNG and JPG)",
      "Automated background removal and image enhancement powered by image processing APIs",
      "Direct Image-to-PDF conversion for document scanning and generation",
      "Preset dimension formatting tailored for major social media platforms and standard photo aspect ratios"
    ],
    technologies: ["Flutter", "Dart", "Image Processing APIs", "Play Store"],
    playStoreUrl: "https://play.google.com/store/apps/details?id=com.kushwaha.image_toolkit",
    statusBadge: "Published on Google Play"
  },
  {
    id: "split-money",
    title: "Split Money App",
    year: "2024",
    category: "personal",
    summary: "Group expense management and money-splitting Android app with real-time WebSocket group chat and QR contact addition.",
    description: "An intuitive group expense management application that eliminates awkward bill-splitting discussions. Supports seamless group ledger accounting, contact discovery via profile QR scanning, real-time WebSocket messaging for expense discussions, and push notifications.",
    features: [
      "Group expense splitting with automated balance calculations and member account management",
      "Dynamic user profile with personalized QR code generation for quick contact addition via scanner",
      "Real-time group chat powered by WebSockets to discuss specific expense amounts and descriptions",
      "Firebase Cloud Messaging (FCM) integration delivering instant push notifications for transactions and group updates",
      "Reliable offline data caching and local persistence powered by Room Database"
    ],
    technologies: ["Kotlin", "Java", "Android SDK", "Firebase", "WebSockets", "Room DB", "XML UI"]
  }
];

export const PROFESSIONAL_WORK: ProjectItem[] = [
  {
    id: "omnibank-app",
    title: "OmniBank App",
    year: "2025",
    category: "professional",
    company: "OmniPayments Software Pvt Ltd",
    summary: "Enterprise mobile banking solution delivering real-time account operations and JWE encrypted financial transactions.",
    description: "Contributed to the development of enterprise mobile banking features with real-time REST API integration, strict financial session handling, and JWE encryption/decryption for high-security transactions.",
    features: [
      "Enterprise banking architecture with secure transaction and account management",
      "JWE encryption/decryption and certificate-based authentication for sensitive payload security",
      "Real-time financial data synchronization and session management"
    ],
    technologies: ["Kotlin", "Java", "Android SDK", "XML UI", "REST APIs", "JWE"]
  },
  {
    id: "omni-wallet",
    title: "Omni Wallet",
    year: "2025",
    category: "professional",
    company: "OmniPayments Software Pvt Ltd",
    summary: "Digital wallet and money transfer mobile application with balance management and secure transaction history.",
    description: "Engineered digital wallet mobile flows enabling instant balance tracking, money transfers, and transaction ledger querying with secure backend REST endpoints.",
    features: [
      "Digital wallet balance management and wallet recharge operations",
      "Secure peer-to-peer and merchant transaction tracking with audit logs",
      "Firebase and REST API integrations for real-time transaction updates"
    ],
    technologies: ["Java", "Kotlin", "Android SDK", "Firebase", "REST APIs"]
  },
  {
    id: "omnimerchant-pos",
    title: "OmniMerchant POS",
    year: "2025",
    category: "professional",
    company: "OmniPayments Software Pvt Ltd",
    summary: "Merchant Point-of-Sale Android application supporting multi-mode card processing (NFC, Chip, Magstripe) via Nexgo & PAX SDKs.",
    description: "Developed and integrated Android merchant POS solutions interacting directly with specialized payment terminal hardware SDKs for contactless and card-based checkout workflows.",
    features: [
      "Multi-mode card payment processing: Tap (Contactless NFC), Insert (EMV Chip), and Swipe (Magnetic Stripe)",
      "Integration with Nexgo and PAX hardware payment terminal SDKs",
      "Scan-to-Pay QR code processing, bill payments, and merchant transaction settlement"
    ],
    technologies: ["Java", "Android SDK", "Nexgo SDK", "PAX SDK", "NFC", "QR APIs"]
  },
  {
    id: "paddlesport-booking",
    title: "PaddleSport Booking App",
    year: "2025",
    category: "professional",
    company: "OmniPayments Software Pvt Ltd",
    summary: "Cross-platform mobile application for sports venue court availability, slot scheduling, and integrated payment checkout.",
    description: "Built cross-platform booking flows using Flutter for PaddleSport venue scheduling, court slot reservation, and real-time checkout with integrated payment methods.",
    features: [
      "Interactive court slot browsing and real-time schedule availability",
      "Integrated checkout with card payment options and instant digital booking confirmation",
      "Cross-platform responsive UI built with Flutter"
    ],
    technologies: ["Flutter", "Dart", "Android SDK", "REST APIs"]
  },
  {
    id: "chit-chat-ai",
    title: "Chit Chat AI",
    year: "2023 – 2024",
    category: "professional",
    company: "Telestratum Networks Pvt Ltd",
    summary: "Enterprise communication and AI assistant app supporting conversational AI, receipt analysis, and real-time messaging.",
    description: "Developed Android mobile client features for Telestratum Networks integrating AI API endpoints, WebSocket-based messaging, and receipt document processing.",
    features: [
      "Conversational AI assistant interface with streaming response parsing",
      "Automated receipt capture and AI analysis extraction",
      "Real-time one-to-one and group messaging powered by WebSockets",
      "Video streaming and media synchronization"
    ],
    technologies: ["Kotlin", "Android SDK", "AI APIs", "WebSockets", "REST APIs"]
  }
];

export const EDUCATION: EducationItem[] = [
  {
    degree: "B.Tech in Electronics and Communication Engineering",
    institution: "Vel Tech Rangarajan Dr. Sagunthala R&D Institute of Science and Technology",
    location: "Chennai, India",
    period: "May 2019 – May 2023"
  }
];

export const CERTIFICATIONS: CertificationItem[] = [
  {
    name: "Kotlin for Android Development",
    issuer: "Udemy"
  },
  {
    name: "Flutter App Development",
    issuer: "Udemy"
  }
];
