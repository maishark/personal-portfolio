export interface PhotoSlot {
  id: string;
  caption: string;
  hint: string;
  src?: string;
}

export interface ExperienceItem {
  id: string;
  role: string;
  organization: string;
  department: string;
  period: string;
  location: string;
  coverPhoto?: string;
  summary: string;
  highlights: string[];
  focusAreas: string[];
  gallerySlots: PhotoSlot[];
}

export interface ProjectItem {
  id: string;
  title: string;
  category: string;
  year: string;
  tagline: string;
  description: string;
  architecture: string[];
  impact: string;
  stack: string[];
  accent: 'cyan' | 'amber';
  diagramType: 'route' | 'gaze' | 'style';
  coverPhoto?: string;
  gallerySlots: PhotoSlot[];
  repoUrl?: string;
  liveUrl?: string;
  demoUrl?: string;
}

export interface AcademicItem {
  id: string;
  title: string;
  institution: string;
  period: string;
  distinction?: string;
  kind: 'Education' | 'Award' | 'Teaching';
  details: string;
  photos?: PhotoSlot[];
}

export interface SkillCategory {
  id: string;
  name: string;
  skills: string[];
}

export interface InterestItem {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  accent: 'cyan' | 'amber';
  externalUrl?: string;
  ctaLabel?: string;
  photos?: PhotoSlot[];
  motif: 'robotics' | 'glass' | 'crochet' | 'debate' | 'science' | 'travel';
}

export const PORTFOLIO_PROFILE = {
  name: 'Maisha Tasnim',
  brandMark: 'Maisha Tasnim',
  badgeText: 'CSE Graduate (Highest Distinction) · AI & Product',
  headline: 'Building thoughtful AI systems & customer-focused products.',
  bio: 'Computer Science graduate from BRAC University (CGPA 3.97/4.00, Highest Distinction) with hands-on experience in product research, digital campaigns, and brand partnerships from the Skitto product team at Grameenphone, and Adjunct Faculty in the CSE Department at BRAC University.',
  location: 'Dhaka, Bangladesh',
  email: 'maishazm16@gmail.com',
  phone: '+880 1795 380453',
  cvPdfPath: '/assets/media/Maisha_Tasnim_CV__3__2e2382e6.pdf',
  cvPreviewPages: [
    '/assets/media/cv_page_1.png',
    '/assets/media/cv_page_2.png',
  ],
  socials: {
    linkedin: 'https://www.linkedin.com/in/maisha-tasnim-b507a82b1',
    github: 'https://github.com/maishark',
    sns: 'https://www.facebook.com/maisha.tasnim.3532',
  },
};

export const EXPERIENCES: ExperienceItem[] = [
  {
    id: 'exp-bracu-faculty',
    role: 'Adjunct Faculty (Contractual), CSE Department',
    organization: 'BRAC University',
    department: 'Department of Computer Science and Engineering',
    period: 'Jun 2026 – Sep 2026',
    location: 'Dhaka, Bangladesh',
    coverPhoto: '/assets/media/brac1.jpeg',
    summary:
      'Delivered undergraduate lab sessions in System Analysis and Design and Database Systems, translating software architecture and SQL concepts into hands-on student projects.',
    highlights: [
      'Delivered undergraduate lab sessions in System Analysis and Design and Database Systems, translating software architecture and SQL concepts into hands-on student projects.',
      'Mentored student teams through full software development lifecycles, sharpening technical communication and structured problem-solving skills.',
      'Came full circle from student to faculty at the department’s project showcase, where my own project was first selected.',
    ],
    focusAreas: ['System Analysis & Design', 'Database Systems & SQL', 'SDLC Mentorship', 'CSE Labs'],
    gallerySlots: [
      {
        id: 'bracu-full-circle',
        caption: 'Full-Circle Moment — CSE471 Project Showcase 4.0',
        hint: 'Returning to the department project showcase as faculty where my own project was once selected',
        src: '/assets/media/full_circle_moment_c6a91cd6.jpg',
      },
    ],
  },
  {
    id: 'exp-gp-skitto',
    role: 'Intern, Product Division (Skitto)',
    organization: 'Grameenphone Ltd.',
    department: 'Skitto Product & Brand Partnerships',
    period: 'Nov 2025 – Feb 2026',
    location: 'GPHouse, Dhaka',
    coverPhoto: '/assets/media/skitto0.jpeg',
    summary:
      'Led brand outreach to 200+ youth-relevant partners, conducted youth & retailer product research, ran launch UAT checks, and built automated KPI dashboards for Skitto.',
    highlights: [
      'Led outreach to 200+ youth-relevant brands, handled meetings and MOU drafting through to sign-off, and coordinated brand partnerships for What A Show Season 9.',
      'Identified bottlenecks in manual brand outreach and pitched an automated partner discovery system to streamline operations.',
      'Conducted a youth survey, a retailer visit for the new SIM offer, and Jhalmuri Mix campaign research to support product decisions; worked with cross-functional teams to validate launches through UAT, app-link testing, and feature checks.',
      'Built an automated Excel dashboard to track social media KPIs, co-authored Skitto’s monthly newsletter for 3 months, and delivered UX research for the website revamp.',
    ],
    focusAreas: ['Product Research', 'Brand Partnerships', 'UAT & App Testing', 'Automated KPI Dashboards'],
    gallerySlots: [
      {
        id: 'gp-slot-inside',
        caption: 'Inside GPHouse — Skitto Product Team',
        hint: 'Inside Grameenphone GPHouse',
        src: '/assets/media/skitto01.jpeg',
      },
      {
        id: 'gp-slot-family',
        caption: 'Skitto Family — Team & Celebration',
        hint: 'Skitto product division team',
        src: '/assets/media/skitto2.jpeg',
      },
    ],
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'proj-safe-route',
    title: 'Safe Route Navigation System',
    category: 'Undergraduate Thesis',
    year: '2025',
    tagline: 'ML crime-risk prediction integrated into a custom Dijkstra router inside a React Native mobile app.',
    description:
      'Analyzed spatial crime datasets across Dhaka to generate location-based safety scores and uncover high-risk urban patterns. Trained and evaluated machine learning models to predict crime risk, integrating scores into a custom Dijkstra routing algorithm within a React Native mobile app to recommend safer commuter routes.',
    architecture: [
      'Analyzed spatial crime datasets across Dhaka to engineer location-based safety scores and identify high-risk urban corridors.',
      'Trained and evaluated ML models to predict spatial crime risk per road segment.',
      'Integrated predicted safety penalties into a custom Dijkstra routing algorithm inside a React Native mobile app.',
    ],
    impact: 'Recommended measurably safer commuter routes across Dhaka neighborhoods while keeping detour overhead practical.',
    stack: ['Python', 'Machine Learning', 'React Native', 'Dijkstra Routing', 'Spatial Analytics'],
    accent: 'cyan',
    diagramType: 'route',
    coverPhoto: '/assets/media/thesis1.png',
    gallerySlots: [
      {
        id: 'route-slot-1',
        caption: 'Safe Route Navigation System Preview',
        hint: 'Thesis app interface & safety-weighted route output',
        src: '/assets/media/thesis1.png',
      },
    ],
  },
  {
    id: 'proj-eye-chatbot',
    title: 'Chatbot with Eye Gesture Interaction',
    category: 'Assistive AI & Computer Vision',
    year: '2025',
    tagline: 'Hands-free Django + Gemini AI assistant controlled via real-time MediaPipe eye gestures and pyautogui.',
    description:
      'Built an assistive platform bridging Computer Vision and NLP: uses MediaPipe iris & blink landmark tracking via standard webcam alongside pyautogui cursor and click control, paired with a Django backend and Gemini AI for natural hands-free conversation.',
    architecture: [
      'Real-time webcam eye and blink gesture tracking via MediaPipe with debounce smoothing.',
      'Hands-free cursor movement and click actuation powered by pyautogui eye-gesture mapping.',
      'Django backend and Gemini AI integration delivering responsive, accessible conversational support.',
    ],
    impact: 'Enabled completely touch-free desktop navigation and AI conversation using an ordinary laptop webcam.',
    stack: ['Django', 'Python', 'MediaPipe', 'pyautogui', 'Gemini AI'],
    accent: 'amber',
    diagramType: 'gaze',
    coverPhoto: '/assets/media/eye_gestured_controlled_mouse_4608c62d.png',
    repoUrl: 'https://github.com/maishark/CSE442',
    demoUrl: 'https://www.youtube.com/watch?v=fmP2EL8-VI8',
    gallerySlots: [
      {
        id: 'eye-slot-1',
        caption: 'Eye-Gesture Mouse & Tracking Overlay',
        hint: 'Real-time MediaPipe eye tracking landmark window',
        src: '/assets/media/eye_gestured_controlled_mouse_4608c62d.png',
      },
    ],
  },
  {
    id: 'proj-styleswap',
    title: 'StyleSwap (Clothing Rental Platform)',
    category: 'Full-Stack Circular Fashion',
    year: '2025',
    tagline: 'Best-in-section CSE471 project allowing users to rent and swap clothes online with wishlist matching and simulated checkout.',
    description:
      'Developed StyleSwap, a full-stack clothing rental platform, as part of my System Analysis and Design (CSE471) course project. The website allows users to rent and swap clothes online, featuring a user-friendly interface, simulated payment system, and wishlist-based Clothing Swap functionality. Selected as the best project in our section and showcased at the BRACU CSE471 Project Showcase.',
    architecture: [
      'React frontend featuring responsive wardrobe browsing, rental flows, and wishlist-based Clothing Swap matching.',
      'Node.js REST APIs supporting user authentication, listing management, and simulated payment processing.',
      'MongoDB database schemas organizing closets, rental bookings, and circular swap transactions.',
    ],
    impact: 'Selected as Best Project in our CSE471 section and presented at the BRACU CSE471 System Analysis & Design Project Showcase.',
    stack: ['React', 'Node.js', 'MongoDB', 'System Analysis & Design', 'REST APIs'],
    accent: 'cyan',
    diagramType: 'style',
    coverPhoto: '/assets/media/styleswap_showcase_1cfd4492.jpg',
    liveUrl: 'https://styleswap-frontendui.vercel.app/',
    gallerySlots: [
      {
        id: 'style-slot-1',
        caption: 'Presenting StyleSwap at CSE471 Project Showcase',
        hint: 'Showcasing StyleSwap on stage at BRAC University',
        src: '/assets/media/styleswap_showcase_1cfd4492.jpg',
      },
    ],
  },
];

export const ACADEMICS_AND_AWARDS: AcademicItem[] = [
  {
    id: 'acad-bracu',
    title: 'B.Sc. in Computer Science & Engineering',
    institution: 'BRAC University',
    period: '2021 – 2025',
    distinction: 'CGPA: 3.97/4.00 · Highest Distinction',
    kind: 'Education',
    details:
      'Completed undergraduate engineering studies in Machine Learning, Database Systems, System Analysis & Design, and Human-Centered Software Engineering.',
    photos: [
      {
        id: 'grad-photo-stage',
        caption: 'BRAC University 17th Convocation — Highest Distinction',
        hint: 'On stage receiving Highest Distinction',
        src: '/assets/media/grad2.jpeg',
      },
      {
        id: 'grad-photo-celebration',
        caption: 'BRACU Convocation Celebration',
        hint: 'Graduation celebration with classmates at BRAC University',
        src: '/assets/media/grad1.jpeg',
      },
    ],
  },
  {
    id: 'acad-tutor',
    title: 'Student Tutor, CSE Department',
    institution: 'BRAC University',
    period: 'Jun 2024 – Jul 2025',
    distinction: 'Mentored 50+ Undergraduate Students',
    kind: 'Teaching',
    details:
      'Mentored 50+ students through consultation sessions and academic support, collaborating with faculty to support course delivery and improve student performance.',
    photos: [
      {
        id: 'tutor-photo-1',
        caption: 'CSE Department Campus Life',
        hint: 'BRAC University CSE',
        src: '/assets/media/brac1.jpeg',
      },
    ],
  },
  {
    id: 'award-ada',
    title: '2nd Place — ADA Lovelace Mindstorm 1.0',
    institution: 'BRAC University',
    period: '2025',
    distinction: '1st Runner-Up',
    kind: 'Award',
    details:
      'Awarded 2nd place in the inaugural ADA Lovelace Mindstorm 1.0 competition at BRAC University.',
    photos: [
      {
        id: 'ada-photo-1',
        caption: 'ADA Lovelace Mindstorm 1.0 Award',
        hint: 'Award ceremony',
        src: '/assets/media/adaLovelace1.jpeg',
      },
      {
        id: 'ada-photo-2',
        caption: 'ADA Lovelace Mindstorm 1.0 Team',
        hint: 'Competition snapshot',
        src: '/assets/media/adaLovelace2.jpeg',
      },
    ],
  },
  {
    id: 'award-igpc',
    title: '2nd Place — BRACU Intra Girls Programming Contest',
    institution: 'BRAC University',
    period: '2023',
    distinction: 'Competitive Programming',
    kind: 'Award',
    details:
      'Secured 2nd place solving algorithmic optimization, graph traversal, and dynamic programming challenges under contest time pressure.',
    photos: [
      {
        id: 'igpc-photo-1',
        caption: 'BRACU Intra Girls Programming Contest',
        hint: 'Programming contest highlight',
        src: '/assets/media/bracu_intra_girls_competition.jpg',
      },
    ],
  },
  {
    id: 'acad-hsc',
    title: 'Higher Secondary Certificate (HSC)',
    institution: 'Birshreshtha Noor Mohammad Public College',
    period: '2020',
    distinction: 'GPA: 5.00',
    kind: 'Education',
    details: 'Science stream foundation in Mathematics, Physics, and Chemistry.',
  },
  {
    id: 'acad-ssc',
    title: 'Secondary School Certificate (SSC)',
    institution: 'Mohammadpur Preparatory School and College',
    period: '2018',
    distinction: 'GPA: 5.00',
    kind: 'Education',
    details: 'Science track secondary education.',
  },
];

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: 'skill-ai',
    name: 'AI, ML & Data Analytics',
    skills: [
      'Machine Learning',
      'Predictive Modeling',
      'Generative AI (Gemini API)',
      'MediaPipe & Computer Vision',
      'RAG & Autonomous Agents',
      'Data Analysis & Visualization',
      'Power BI',
      'SQL (MySQL)',
      'Microsoft Excel (Advanced)',
    ],
  },
  {
    id: 'skill-eng',
    name: 'Software Development & Tools',
    skills: [
      'Python',
      'Django',
      'FastAPI',
      'JavaScript / TypeScript',
      'React',
      'React Native',
      'Next.js',
      'Node.js',
      'Java',
      'MongoDB',
      'Git & GitHub',
    ],
  },
  {
    id: 'skill-product',
    name: 'Product & Business Strategy',
    skills: [
      'Product Research',
      'Market Research',
      'User Acceptance Testing (UAT)',
      'Campaign Support',
      'Partner Management',
      'Agile Frameworks',
      'Cross-Functional Collaboration',
      'Structured Problem-Solving',
    ],
  },
];

export const INTERESTS_ITEMS: InterestItem[] = [
  {
    id: 'int-glass',
    title: 'Glass Painting',
    subtitle: 'Light-Catching Handcrafted Art',
    description:
      'Layering vibrant translucent glass pigments and crisp black outlines onto glass panes so natural light transforms every piece into glowing stained color.',
    accent: 'amber',
    motif: 'glass',
    photos: [
      {
        id: 'glass-1',
        caption: 'Glass Painting Study I',
        hint: 'Hand-painted glass artwork',
        src: '/assets/media/glasspainting1.jpg',
      },
      {
        id: 'glass-2',
        caption: 'Glass Painting Study II',
        hint: 'Sunlight through painted glass',
        src: '/assets/media/glasspainting2.jpg',
      },
    ],
  },
  {
    id: 'int-tarc',
    title: 'TARC Residential Semester Robotics',
    subtitle: 'BRACU Savar Campus · Embedded Systems',
    description:
      'Hands-on robotics sprints during the Savar residential semester—wiring motor drivers, tuning sensor arrays, and debugging autonomous bots late into the night.',
    accent: 'cyan',
    motif: 'robotics',
    photos: [
      {
        id: 'tarc-robotics-1',
        caption: 'Autonomous Bot Prototype — BRACU Savar',
        hint: 'Holding our custom-built bot at TARC campus',
        src: '/assets/media/robotics1_8a52d1bd.jpg',
      },
      {
        id: 'tarc-robotics-2',
        caption: 'Arduino, Motor Driver & Breadboard Wiring',
        hint: 'Hardware chassis and embedded electronics build',
        src: '/assets/media/robotics2_058dfe0e.jpg',
      },
    ],
  },
  {
    id: 'int-crochet',
    title: 'Online Crochet Journal',
    subtitle: 'Patterns, Stitch Logs & Handmade Pieces',
    description:
      'A personal digital logbook documenting yarn palettes, stitch patterns, wearable pieces, and slow tactile making away from screens.',
    accent: 'amber',
    externalUrl: 'https://maishark-crochets.vercel.app/',
    ctaLabel: 'Visit Crochet Journal',
    motif: 'crochet',
  },
  {
    id: 'int-debate',
    title: 'College Debate Club (BNMDC)',
    subtitle: 'Birshreshtha Noor Mohammad Public College · Oratory',
    description:
      'Active member of the Birshreshtha Noor Mohammad Debate Club (BNMDC) during my college years, developing clarity of thought, persuasive communication, and logical, structured speaking.',
    accent: 'cyan',
    motif: 'debate',
  },
  {
    id: 'int-science-fairs',
    title: 'School Science Fairs & Prototyping',
    subtitle: '2nd Place (Grade 6) · 4th Place (Grade 9)',
    description:
      'Rooted in an early curiosity for practical innovation—earned 2nd Place in Grade 6 with a Solar Oven build and 4th Place in Grade 9 with a House Alarm System.',
    accent: 'amber',
    motif: 'science',
  },
  {
    id: 'int-travel',
    title: 'World Travel & Cultural Exploration',
    subtitle: 'Domestic & International · Goal: Visit Every Country',
    description:
      'Passionate traveler exploring across Bangladesh and abroad with a lifelong goal to visit every country in the world—guided by the belief that discovering new cultures and meeting people shapes your thinking and mannerisms for the best.',
    accent: 'cyan',
    motif: 'travel',
  },
];
