export interface PhotoSlot {
  id: string;
  caption: string;
  hint: string;
  src?: string;
  fit?: 'cover' | 'contain';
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
  problem?: string;
  description: string;
  role?: string;
  architecture: string[];
  metrics?: string[];
  impact: string;
  stack: string[];
  accent: 'cyan' | 'amber';
  diagramType: 'route' | 'gaze' | 'style';
  coverPhoto?: string;
  gallerySlots: PhotoSlot[];
  repoUrl?: string;
  liveUrl?: string;
  figmaUrl?: string;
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
    title: 'Towards Safer Journeys: Crime-Aware Navigation System for Dhaka',
    category: 'Undergraduate Thesis · BRAC University',
    year: '2025',
    tagline:
      'Crime-aware pedestrian routing combining ML crime-risk scoring with a customised Dijkstra algorithm.',
    problem:
      'Conventional navigation systems prioritise travel time and distance without accounting for crime-related safety risks, leaving commuters vulnerable to theft, harassment, and unsafe routes.',
    description:
      'Developed a crime-aware navigation system featuring an interactive crime map, crime-category filters, statistical visualisations, incident reporting, and safety-weighted route recommendations. Integrated machine-learning-based crime-risk scoring with a customised Dijkstra routing algorithm to incorporate safety alongside distance, plus designed proposed SOS emergency features.',
    role:
      'Led the research methodology, spatial crime-risk modelling, machine learning pipeline, and safety-aware routing approach. Contributed to crime data collection and preprocessing, feature engineering, model evaluation, and integration of risk scores into the road-network routing framework.',
    architecture: [
      'Compiled and geocoded crime incident data from local news and public sources.',
      'Developed spatial crime-risk representations and machine-learning-based risk scoring.',
      'Integrated crime-risk information with an OpenStreetMap pedestrian road network.',
      'Designed a risk-weighted Dijkstra algorithm for safer route recommendations.',
    ],
    impact:
      'Recommended measurably safer pedestrian routes across Dhaka road networks by balancing spatial crime risk alongside travel distance.',
    stack: [
      'Python',
      'LightGBM',
      'scikit-learn',
      'React Native',
      'OpenStreetMap',
      'OSMnx',
      'NetworkX',
      "Dijkstra's Algorithm",
      'Geospatial Analysis',
    ],
    accent: 'cyan',
    diagramType: 'route',
    coverPhoto: '/assets/media/thesis1.png',
    gallerySlots: [
      {
        id: 'route-slot-1',
        caption: 'Safe Route Navigation System Preview',
        hint: 'Thesis app interface & safety-weighted route output',
        src: '/assets/media/thesis1.png',
        fit: 'contain',
      },
    ],
  },
  {
    id: 'proj-eye-chatbot',
    title: 'Chatbot with Eye Gesture Interaction',
    category: 'Assistive AI & Computer Vision',
    year: '2025',
    tagline:
      'Hands-free webcam chatbot using MediaPipe eye landmarks, pyautogui cursor control, Django, and Gemini AI.',
    problem:
      'Standard interfaces are hard for people with disabilities to use, and most eye-tracking alternatives need specialized, expensive hardware.',
    description:
      'Built a hands-free chatbot that runs on an ordinary webcam. MediaPipe tracks eye landmarks, and pyautogui turns gestures into cursor movement and clicks. A Django backend connects to Gemini AI for conversation, and text is highlighted in sync as it appears. Tested across user conditions (glasses, contact lenses, none) and lighting conditions (bright and low light).',
    architecture: [
      'Real-time webcam eye landmark tracking using MediaPipe and OpenCV.',
      'Hands-free cursor movement and click actuation powered by pyautogui gesture mapping.',
      'Django backend integrated with Gemini AI featuring synchronized text highlighting as responses appear.',
    ],
    metrics: [
      '3 task types measured: moving the cursor, selecting a letter, and asking a question.',
      'Tested across 3 user conditions (glasses, contact lenses, none) × 2 lighting conditions (bright and low light).',
      'Finding: task completion was consistently faster in bright light than in low light.',
    ],
    impact:
      'Enabled accessible, completely touch-free desktop navigation and AI conversation using only a standard laptop webcam.',
    stack: ['Python', 'MediaPipe', 'OpenCV', 'pyautogui', 'Django', 'Gemini AI'],
    accent: 'amber',
    diagramType: 'gaze',
    coverPhoto: '/assets/media/eye_gestured_controlled_mouse_4608c62d.png',
    repoUrl: 'https://github.com/maishark/CSE442',
    demoUrl: 'https://www.youtube.com/watch?v=fmP2EL8-VI8',
    gallerySlots: [
      {
        id: 'eye-slot-guide',
        caption: 'How Eye-Gesture Cursor Interaction Works',
        hint: 'Right-eye movement moves the cursor; left-eye blink triggers selection',
        src: '/assets/media/eye_gesture_guide.png',
        fit: 'contain',
      },
    ],
  },
  {
    id: 'proj-styleswap',
    title: 'StyleSwap — Rent & Swap Clothes Online',
    category: 'Full-Stack Circular Fashion',
    year: '2025',
    tagline:
      'Full-stack rental & wishlist-driven Closet Swap web app built across 3 modules with simulated local payments.',
    problem:
      "Fashion is expensive and wasteful, and budget-conscious people have few ways to access quality clothing. Renting platforms rarely help users who own clothes but can't afford to buy new ones.",
    description:
      'A full-stack web platform where users list clothes, rent them, and swap them through a wishlist-based feature called Closet Swap. Payment is simulated with bKash, Nagad, and bank options, and the system was designed against 9 business requirements across 3 modules.',
    role:
      'Designed the Figma prototype and built my share of the platform: sign-up, login and profile management with email password reset, the shopping cart, the wishlist powering Closet Swap, and the simulated payment checkout. Collaborated with two teammates via GitHub and deployed on Vercel.',
    architecture: [
      'Designed the interactive UI/UX prototype in Figma before implementing full-stack modules.',
      'Built authentication and profile management (including email password reset), cart, and wishlist-based Closet Swap flows.',
      'Implemented simulated checkout supporting bKash, Nagad, and bank payment options on MongoDB, Express.js, and Node.js.',
    ],
    metrics: [
      'Selected Best Project in our course section (CSE471).',
      'Presented at the BRACU CSE471 Project Showcase.',
      '3-person team · 3 modules · 9 business requirements · 3 payment methods (bKash, Nagad, Bank).',
    ],
    impact:
      'Selected Best Project in our CSE471 section and showcased at the BRACU CSE471 Project Showcase.',
    stack: ['React', 'Express.js', 'Node.js', 'MongoDB', 'Tailwind CSS', 'Figma', 'Vercel'],
    accent: 'cyan',
    diagramType: 'style',
    coverPhoto: '/assets/media/styleswap_showcase_1cfd4492.jpg',
    liveUrl: 'https://styleswap-frontendui.vercel.app/',
    figmaUrl: 'https://www.figma.com/design/VawdHCpH88enhmuKqxmOMB/StyleSwap?node-id=0-1&p=f',
    gallerySlots: [
      {
        id: 'style-slot-ui',
        caption: 'StyleSwap Web Interface — Landing Page',
        hint: 'Online clothing rental & Closet Swap storefront UI',
        src: '/assets/media/styleswap_ui.jpg',
        fit: 'contain',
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
