import type {
  AchievementItem,
  BlogArticle,
  ChapterEvent,
  ChapterStat,
  DomainInfo,
  FaqItem,
  MemberVoice,
  TeamMember,
} from '../types/chapter'

export const CHAPTER_INFO = {
  shortName: 'GDGC MSIT',
  fullName: 'Google Developer Groups on Campus — MSIT',
  campus: 'Meghnad Saha Institute of Technology',
  location: 'Kolkata, West Bengal, India',
  chapterUrl:
    'https://gdg.community.dev/gdg-on-campus-meghnad-saha-institute-of-technology-kolkata-india/',
  socials: {
    linkedin:
      'https://www.linkedin.com/company/google-developer-group-on-campus-msit/posts/?feedView=all',
    instagram: 'https://www.instagram.com/gdgc_msit/',
    x: 'https://x.com/gdg_msit',
    github: 'https://github.com/gdgocmsit',
    facebook: 'https://www.facebook.com/GDSCMSITKol',
    linktree: 'https://linktr.ee/gdg_msit',
  },
  assets: {
    logoLight: '/assets/brand/gdgc-nav-light.png',
    logoDark: '/assets/brand/gdgc-nav-dark.png',
    aboutCollage: '/assets/brand/about-collage.png',
    gallery: [
      {
        src: '/assets/brand/community-1.png',
        alt: 'GDGC MSIT student developers collaborating during campus session',
        caption: 'Campus Study Jams',
      },
      {
        src: '/assets/brand/community-2.png',
        alt: 'GDGC MSIT workshop speakers and attendees',
        caption: 'Hands-on Workshops',
      },
      {
        src: '/assets/brand/community-3.png',
        alt: 'GDGC MSIT team and builders group frame',
        caption: 'Peer-to-Peer Mentorship',
      },
      {
        src: '/assets/brand/community-4.png',
        alt: 'GDGC MSIT community project showcase',
        caption: 'Build & Ship Culture',
      },
      {
        src: '/assets/brand/community-5.png',
        alt: 'GDGC MSIT design and developer community snapshot',
        caption: 'Designers, Coders & Writers',
      },
    ],
  },
} as const

export const CHAPTER_STATS: ChapterStat[] = [
  {
    value: '1,810+',
    label: 'Chapter Members',
    note: 'Registered on GDG Community Dev',
    accent: 'blue',
  },
  {
    value: '24+',
    label: 'Events & Workshops',
    note: 'Study jams, hackathons & open days',
    accent: 'red',
  },
  {
    value: '30+',
    label: 'Core & Extended Team',
    note: 'Student leads, engineers & designers',
    accent: 'yellow',
  },
  {
    value: '6',
    label: 'Active Domains',
    note: 'Web, AI/ML, App, Cloud, Design & Content',
    accent: 'green',
  },
]

export const TICKER_ITEMS = [
  'ANDROID & FLUTTER',
  'GENERATIVE AI & GEMINI',
  'GOOGLE CLOUD',
  'WEB ENGINEERING',
  'UI/UX & FIGMA',
  'SOLUTION CHALLENGE',
  'OPEN SOURCE & DEVFEST',
]

export const DOMAINS: DomainInfo[] = [
  {
    id: 'web',
    name: 'Web Development',
    shortTag: '01 / WEB',
    accent: 'blue',
    summary:
      'Building fast, accessible full-stack web apps with modern TypeScript, React, Next.js, Firebase, and Web standards.',
    stack: ['React & TypeScript', 'Next.js', 'Firebase Hosting & Auth', 'Tailwind CSS', 'FastAPI'],
    leadName: 'Sreejita Chakraborty & Aditya Dey',
    leadRole: 'Web Lead & Co-Lead (2024–25 Showcase)',
    recentHighlight: 'React Unpacked: Basics to Beyond & Prompt To Production',
  },
  {
    id: 'aiml',
    name: 'AI & ML',
    shortTag: '02 / AI • ML',
    accent: 'red',
    summary:
      'Exploring neural architectures, LLM pipelines, model drift, and applied AI agents powered by Gemini and open tooling.',
    stack: ['Gemini API', 'PyTorch & TensorFlow', 'RAG & Agent Pipelines', 'Vertex AI', 'Python'],
    leadName: 'Aditya Dixit',
    leadRole: 'AI/ML Lead (2024–25 Showcase)',
    recentHighlight: 'Tokenized: One Job, Billions of Parameters & Think in Pipelines',
  },
  {
    id: 'app',
    name: 'App & Flutter',
    shortTag: '03 / MOBILE',
    accent: 'green',
    summary:
      'Crafting native-feel Android and cross-platform mobile apps with Flutter, Dart, Jetpack Compose, and Firebase.',
    stack: ['Flutter & Dart', 'Kotlin & Compose', 'Firebase Firestore', 'State Management', 'Play Console'],
    leadName: 'Shebom Sarkar & Sahil Kumar Singh',
    leadRole: 'App Lead & Co-Lead (2024–25 Showcase)',
    recentHighlight: 'Mobile architecture tracks for Google Solution Challenge teams',
  },
  {
    id: 'cloud',
    name: 'Google Cloud',
    shortTag: '04 / CLOUD',
    accent: 'yellow',
    summary:
      'Deploying scalable containers, serverless backends, CI/CD pipelines, and cloud infrastructure through hands-on labs.',
    stack: ['Google Cloud Run', 'Docker & Kubernetes', 'Cloud Functions', 'IAM & Security', 'Study Jams'],
    leadName: 'Rohan Mandal',
    leadRole: 'Cloud Lead (2024–25 Showcase)',
    recentHighlight: "CLOUDVERSE '26 & Workshop Cloud ft. Web",
  },
  {
    id: 'design',
    name: 'UI/UX Design',
    shortTag: '05 / DESIGN',
    accent: 'yellow',
    summary:
      'Designing human-centered interfaces, design systems, and rapid prototypes in partnership with Friends of Figma Kolkata.',
    stack: ['Figma & Auto Layout', 'Material Design 3', 'Design Systems', 'Prototyping', 'UX Research'],
    leadName: 'Sarthaak Pal',
    leadRole: 'Design Lead (2024–25 Showcase)',
    recentHighlight: 'Campus JAMS #4 Make-a-thon & Intro to Figma',
  },
  {
    id: 'content',
    name: 'Content & Management',
    shortTag: '06 / COMMUNITY',
    accent: 'blue',
    summary:
      'Documenting technical breakthroughs, running campus operations, coordinating hackathons, and mentoring incoming cohorts.',
    stack: ['Technical Writing', 'Event Operations', 'Community Growth', 'Medium Publications', 'Outreach'],
    leadName: 'Ishika Das & Munazeer Siddique',
    leadRole: 'Content & Management Leads (2024–25 Showcase)',
    recentHighlight: 'GDGoC MSIT Open Day 2026 & Tech Winter Break Editorial',
  },
]

export const CHAPTER_EVENTS: ChapterEvent[] = [
  {
    id: 'open-day-2026',
    title: 'GDGoC MSIT Open Day 2026',
    date: 'Dec 02, 2026',
    category: 'Cloud & Web',
    format: 'Campus Flagship',
    description:
      'Explore emerging developer domains, meet chapter leads, and discover how to build and ship with GDGC MSIT.',
    image: '/assets/events/gdgoc-msit-open-day-2026.jpg',
    eventUrl:
      'https://gdg.community.dev/events/details/google-gdg-on-campus-meghnad-saha-institute-of-technology-kolkata-india-presents-gdgoc-msit-open-day-2026/',
    featured: true,
  },
  {
    id: 'tokenized-2026',
    title: 'Tokenized: One Job, Billions of Parameters',
    date: 'Nov 06, 2026',
    category: 'AI & ML',
    format: 'Tech Deep-Dive',
    description:
      'Go beyond prompting to unpack tokenization, transformer scaling, and how modern Large Language Models actually compute.',
    image: '/assets/events/tokenized-one-job-billions-of-parameters.jpg',
    eventUrl:
      'https://gdg.community.dev/events/details/google-gdg-on-campus-meghnad-saha-institute-of-technology-kolkata-india-presents-tokenized-one-job-billions-of-parameters/',
    featured: true,
  },
  {
    id: 'cloudverse-26',
    title: "CLOUDVERSE '26",
    date: 'Nov 01, 2026',
    category: 'Cloud & Web',
    format: 'Hands-on Cloud Lab',
    description:
      'Real-world Google Cloud deployment workshop covering cloud-native hosting, scaling, and production workflows.',
    image: '/assets/events/cloudverse-26.jpg',
    eventUrl:
      'https://gdg.community.dev/events/details/google-gdg-on-campus-meghnad-saha-institute-of-technology-kolkata-india-presents-cloudverse-26/',
  },
  {
    id: 'campus-jams-4',
    title: 'Campus JAMS #4 — Make-a-thon',
    date: 'Oct 24, 2026',
    category: 'Design & Hackathons',
    format: 'Friends of Figma × GDGC',
    description:
      'Collaborative design-to-prototype make-a-thon hosted at MSIT with Friends of Figma Kolkata.',
    image: '/assets/events/campus-jams-4.jpg',
    eventUrl:
      'https://gdg.community.dev/events/details/google-gdg-on-campus-meghnad-saha-institute-of-technology-kolkata-india-presents-campus-jams-4/',
  },
  {
    id: 'prompt-to-production',
    title: 'Prompt To Production',
    date: 'May 13, 2026',
    category: 'Design & Hackathons',
    format: 'UI-to-Deploy Sprint',
    description:
      'Turning raw product concepts into polished interfaces and live deployed web apps in a single guided sprint.',
    image: '/assets/events/prompt-to-production.jpg',
    eventUrl:
      'https://gdg.community.dev/events/details/google-gdg-on-campus-meghnad-saha-institute-of-technology-kolkata-india-presents-prompt-to-production/',
  },
  {
    id: 'think-in-pipelines',
    title: 'Think in Pipelines',
    date: 'May 08, 2026',
    category: 'AI & ML',
    format: 'AI Engineering Session',
    description:
      'Moving past fragile demos by engineering observable, testable multi-step AI pipelines.',
    image: '/assets/events/think-in-pipelines.jpg',
    eventUrl:
      'https://gdg.community.dev/events/details/google-gdg-on-campus-meghnad-saha-institute-of-technology-kolkata-india-presents-think-in-pipelines/',
  },
  {
    id: 'react-unpacked',
    title: 'React Unpacked: Basics to Beyond',
    date: 'May 02, 2026',
    category: 'Cloud & Web',
    format: 'Frontend Bootcamp',
    description:
      'Component mental models, clean state architecture, and practical React patterns for student builders.',
    image: '/assets/events/react-unpacked-basics-to-beyond.jpg',
    eventUrl:
      'https://gdg.community.dev/events/details/google-gdg-on-campus-meghnad-saha-institute-of-technology-kolkata-india-presents-react-unpacked-basics-to-beyond/',
  },
  {
    id: 'cyber-skills-2026',
    title: 'Building Real World Cyber Skills',
    date: 'Jan 14, 2026',
    category: 'Cloud & Web',
    format: 'Winter Solstice Track',
    description:
      'Practical application security, threat hygiene, and defensive engineering for campus developers.',
    image: '/assets/events/building-real-world-cyber-skills-cyber-s.jpg',
    eventUrl:
      'https://gdg.community.dev/events/details/google-gdg-on-campus-meghnad-saha-institute-of-technology-kolkata-india-presents-building-real-world-cyber-skills-cyber-security-workshop/',
  },
]

export const ACHIEVEMENTS: AchievementItem[] = [
  {
    code: 'MILESTONE // 01',
    title: '1,810+ Verified Chapter Builders',
    subtitle:
      'One of Kolkata’s active student developer chapters on GDG Community Dev, spanning CSE, IT, ECE, and allied branches.',
    year: '2026',
    accent: 'blue',
  },
  {
    code: 'MILESTONE // 02',
    title: 'Winter Solstice & Solution Challenge Prep',
    subtitle:
      'Structured multi-week tracks guiding student squads from problem discovery to UN SDG prototypes.',
    year: '2025–26',
    accent: 'green',
  },
  {
    code: 'MILESTONE // 03',
    title: 'Friends of Figma Campus Jams Host',
    subtitle:
      'Cross-community design make-a-thons bringing product designers and engineers together at MSIT.',
    year: '2026',
    accent: 'yellow',
  },
  {
    code: 'MILESTONE // 04',
    title: '24+ Technical Workshops Delivered',
    subtitle:
      'Consistent hands-on sessions across React, FastAPI, Google Cloud, Cybersecurity, AI Agents, and Model Drift.',
    year: '2024–26',
    accent: 'red',
  },
]

export const TEAM_MEMBERS: TeamMember[] = [
  {
    id: 'kaustav',
    name: 'Kaustav Ray',
    designation: 'GDGC Organizer',
    team: 'Leadership',
    accent: 'blue',
    image: '/assets/team/kaustav-ray.jpg',
    xUrl: 'https://x.com/kaustavrayx',
    linkedinUrl: 'https://www.linkedin.com/in/kaustav-ray-990ab628a',
  },
  {
    id: 'sreejita',
    name: 'Sreejita Chakraborty',
    designation: 'Web Dev Lead',
    team: 'Web Dev',
    accent: 'blue',
    image: '/assets/team/sreejita-chakraborty.jpg',
    linkedinUrl: 'https://www.linkedin.com/in/sreejita-chakraborty-9829b7273',
  },
  {
    id: 'aditya-dey',
    name: 'Aditya Dey',
    designation: 'Web Co-Lead',
    team: 'Web Dev',
    accent: 'blue',
    image: '/assets/team/aditya-dey.jpg',
    xUrl: 'https://x.com/13AdityaDey',
    linkedinUrl: 'https://www.linkedin.com/in/aditya-dey-a4a53828a/',
  },
  {
    id: 'aditya-dixit',
    name: 'Aditya Dixit',
    designation: 'AI / ML Lead',
    team: 'AI & ML',
    accent: 'red',
    image: '/assets/team/aditya-dixit.jpg',
    xUrl: 'https://twitter.com/AdityaD88842666',
    linkedinUrl: 'https://www.linkedin.com/in/aditya-dixit-4552b627b',
  },
  {
    id: 'shebom',
    name: 'Shebom Sarkar',
    designation: 'App Dev Lead',
    team: 'App Dev',
    accent: 'green',
    image: '/assets/team/shebom-sarkar.jpg',
    xUrl: 'https://x.com/xanbiam',
    linkedinUrl: 'https://www.linkedin.com/in/shebom640',
  },
  {
    id: 'sahil',
    name: 'Sahil Kumar Singh',
    designation: 'App Co-Lead',
    team: 'App Dev',
    accent: 'green',
    image: '/assets/team/sahil-kumar-singh.jpg',
    linkedinUrl: 'https://www.linkedin.com/in/sahil-kumar-singh-664549244',
  },
  {
    id: 'rohan',
    name: 'Rohan Mandal',
    designation: 'Cloud Lead',
    team: 'Cloud',
    accent: 'yellow',
    image: '/assets/team/rohan-mandal.jpg',
    linkedinUrl: 'https://www.linkedin.com/rohan-trdt',
  },
  {
    id: 'sarthaak',
    name: 'Sarthaak Pal',
    designation: 'Design Lead',
    team: 'Design',
    accent: 'yellow',
    image: '/assets/team/sarthaak-pal.jpg',
    xUrl: 'https://x.com/sarthaxk03',
    linkedinUrl: 'https://www.linkedin.com/in/sarthaak-pal-7b2061278/',
  },
  {
    id: 'ishika',
    name: 'Ishika Das',
    designation: 'Content Lead',
    team: 'Content',
    accent: 'red',
    image: '/assets/team/ishika-das.jpg',
    xUrl: 'https://x.com/Das_Ishikaa/',
    linkedinUrl: 'https://www.linkedin.com/in/ishika-d03',
  },
  {
    id: 'munazeer',
    name: 'Munazeer Siddique',
    designation: 'Management Lead',
    team: 'Management',
    accent: 'green',
    image: '/assets/team/munazeer-siddique.jpg',
    xUrl: 'https://x.com/MunazeerSiddiq3',
    linkedinUrl: 'https://www.linkedin.com/in/munazeer-siddiquie-40224b238',
  },
]

export const MEMBER_VOICES: MemberVoice[] = [
  {
    quote:
      'Attending my first Study Jam at MSIT turned scattered YouTube tutorials into an actual deployed project with teammates I still ship with.',
    author: 'Ananya Sen',
    role: '3rd Year • CSE',
    domain: 'Web Engineering',
  },
  {
    quote:
      'Campus JAMS and our Figma workshops bridged the gap between design critiques and real production handoff for student hackathons.',
    author: 'Rishi Mukherjee',
    role: '2nd Year • IT',
    domain: 'UI/UX Design',
  },
  {
    quote:
      'From building our first AI pipeline to presenting at Open Day, the peer reviews kept the bar practical instead of purely theoretical.',
    author: 'Sourav Chatterjee',
    role: '3rd Year • CSE (AIML)',
    domain: 'AI & Cloud',
  },
]

export const BLOG_ARTICLES: BlogArticle[] = [
  {
    title: 'Tech Winter Break: Empowering GDGC Members for Solution Challenges 2025',
    excerpt:
      'How GDGC MSIT structured winter build sprints, team formation, and Google technology mentorship to prepare student teams for real-world impact.',
    author: 'GDGC MSIT Content Team',
    date: 'Dec 6, 2024',
    readTime: '4 min read',
    tags: ['Solution Challenge', 'Tech Winter Break', 'Google Technologies'],
    url: 'https://medium.com/@gdgcmsit/tech-winter-break-empowering-gdgc-members-for-solution-challenges-2025-ad377c3b2d14',
  },
]

export const FAQ_ITEMS: FaqItem[] = [
  {
    question: 'What is GDGC MSIT?',
    answer:
      'GDGC stands for Google Developer Groups on Campus. At Meghnad Saha Institute of Technology (Kolkata), it is a student-run developer community supported by Google Developers to help students learn, build, and collaborate on real engineering projects.',
  },
  {
    question: 'What does GDGC MSIT actually do?',
    answer:
      'We organize hands-on workshops, study jams, hackathons (like Winter Solstice and Campus JAMS), Open Day showcases, and peer-mentored build sprints across Web, AI/ML, Mobile/Flutter, Cloud, and UI/UX Design.',
  },
  {
    question: 'Who can join as a member?',
    answer:
      'Any MSIT student curious about software engineering, AI, cloud, design, or tech writing can register as a chapter member. Extended Core and Core Team cohorts are typically selected from active 2nd and 3rd year builders.',
  },
  {
    question: 'What are the perks of being a registered member?',
    answer:
      'You get priority workshop seats, collaborative project squads for events like the Google Solution Challenge, direct mentorship from domain leads, and access to the global Google Developer community network.',
  },
]

