export interface NavItem {
  id: string;
  label: string;
  href: string;
}

export interface TimelineMilestone {
  year: string;
  badge: string;
  title: string;
  description: string;
  takeaway: string;
  tags: string[];
  highlightedTag?: string;
  isCurrent?: boolean;
}

export interface CaseStudyData {
  id: 'dhrukymart' | 'panchal';
  category: string;
  title: string;
  overview: string;
  problem: string;
  approach: string;
  features: string[];
  contribution: string;
  lessons: string;
}

export interface SkillCategory {
  id: string;
  icon: 'code' | 'bot' | 'bar-chart' | 'layout-grid' | 'clapperboard';
  countLabel: string;
  title: string;
  skills: string[];
  spanFull?: boolean;
}

export interface ExploreTopic {
  id: string;
  number: string;
  label: string;
  cmd: string;
  title: string;
  description: string;
}

export const CONTACT_INFO = {
  name: 'Dhrumil Sharma',
  email: 'dhrumilsharma1604@gmail.com',
  phoneDisplay: '+91 8799176659',
  phoneHref: 'tel:+918799176659',
  linkedinLabel: 'in/dhrumil-sharma-1604ds',
  linkedinUrl: 'https://www.linkedin.com/in/dhrumil-sharma-1604ds/',
  whatsappUrl: 'https://wa.me/918799176659',
};

export const NAV_ITEMS: NavItem[] = [
  { id: 'home', label: 'Home', href: '#home' },
  { id: 'about', label: 'About', href: '#about' },
  { id: 'journey', label: 'Journey', href: '#journey' },
  { id: 'projects', label: 'Projects', href: '#projects' },
  { id: 'expertise', label: 'Expertise', href: '#expertise' },
  { id: 'contact', label: 'Contact', href: '#contact' },
];

export const FOOTER_NAV_ITEMS: NavItem[] = [
  { id: 'home', label: 'Home', href: '#home' },
  { id: 'about', label: 'About', href: '#about' },
  { id: 'journey', label: 'Journey', href: '#journey' },
  { id: 'projects', label: 'Projects', href: '#projects' },
  { id: 'contact', label: 'Contact', href: '#contact' },
];

export const TIMELINE_MILESTONES: TimelineMilestone[] = [
  {
    year: '2020',
    badge: '2020',
    title: 'The Beginning',
    description:
      'Started exploring the world of technology and programming. Discovered different programming languages and developed an early curiosity about how software and digital products are created.',
    takeaway:
      'Built the habit of breaking down how everyday digital tools work under the hood, laying the mental foundation for problem-solving with code.',
    tags: ['Technology Exploration', 'Programming'],
  },
  {
    year: '2021',
    badge: '2021',
    title: 'Building the Foundations',
    description:
      'Started learning HTML and CSS, taking my first steps into web development and understanding how websites are structured, styled and brought to life.',
    takeaway:
      'Focused on semantic markup, visual hierarchy, and responsive layout principles to turn static ideas into structured web pages.',
    tags: ['HTML', 'CSS', 'Web Fundamentals'],
  },
  {
    year: '2023',
    badge: '2023',
    title: 'Expanding My Programming Skills',
    description:
      'Expanded my programming knowledge by learning Python and JavaScript, strengthening my understanding of programming logic and exploring more possibilities in software development.',
    takeaway:
      'Moved from static layouts to dynamic client-side interactivity with JavaScript and general-purpose scripting with Python.',
    tags: ['Python', 'JavaScript', 'Programming'],
  },
  {
    year: '2024',
    badge: '2024',
    title: 'From Learning to Real-World Development',
    description:
      'Moved beyond the fundamentals, developed websites for real clients and gained hands-on experience turning ideas into digital solutions. Also became Co-Founder of Marketing Bishop, taking my first step into entrepreneurship and agency building.',
    takeaway:
      'Learned how to translate real stakeholder needs into structured, responsive web experiences with clear communication and reliable delivery.',
    tags: [
      'Web Development',
      'Client Projects',
      'Website Development',
      'Co-Founder — Marketing Bishop',
    ],
    highlightedTag: 'Co-Founder — Marketing Bishop',
  },
  {
    year: '2025',
    badge: '2025',
    title: 'Innovation, Hackathons & Recognition',
    description:
      'Explored the wider technology ecosystem by participating in various hackathons and technology programs. Challenged myself to think creatively, collaborate and develop new ideas. Also achieved selection as a Google Ambassador.',
    takeaway:
      'Collaborated under tight constraints to prototype solutions, sharpening rapid ideation and technical communication skills.',
    tags: ['Hackathons', 'Technology Programs', 'Google Ambassador'],
    highlightedTag: 'Google Ambassador',
  },
  {
    year: '2026',
    badge: '2026 · Current',
    title: 'Exploring the World of AI',
    description:
      'Expanded my interests into artificial intelligence and its practical applications. Explored AI automation, AI-powered research, data analytics and AI voice agents. Currently experimenting with emerging technologies and discovering new ways to solve real-world problems.',
    takeaway:
      'Connecting web engineering with intelligent automation, voice interfaces, and structured research workflows.',
    tags: [
      'Artificial Intelligence',
      'AI Automation',
      'Data Analytics',
      'AI Voice Agents',
      'Research',
    ],
    isCurrent: true,
  },
];

export const CASE_STUDIES: Record<'dhrukymart' | 'panchal', CaseStudyData> = {
  dhrukymart: {
    id: 'dhrukymart',
    category: 'Startup Concept / Hyperlocal Delivery Platform · Founder / Project Builder',
    title: 'DhrukyMart — Case Study',
    overview:
      'DhrukyMart is a hyperlocal delivery platform concept designed to connect customers with local neighbourhood stores through one unified digital experience.',
    problem:
      'Local neighbourhood businesses often lack unified digital storefronts and delivery coordination, while customers have to visit multiple shops or rely on fragmented messaging.',
    approach:
      'Structured the concept around three interconnected workflows: local merchant catalog onboarding, a multi-store customer ordering interface, and a clear delivery partner dispatch loop.',
    features: [
      'Local merchant integration',
      'Multi-store shopping experience',
      'Customer ordering flow',
      'Delivery partner workflow',
      'Local business enablement',
    ],
    contribution:
      'Defined the product concept, information architecture, user flows, and interface previews as Founder / Project Builder.',
    lessons:
      'Designing for hyperlocal commerce requires balancing simplicity for small store owners with clarity for customers ordering across multiple nearby shops.',
  },
  panchal: {
    id: 'panchal',
    category: 'Professional Website / Client Project',
    title: 'Panchal SK & Associates — Case Study',
    overview:
      'Designed and developed a professional digital presence for Panchal SK & Associates, an accounting and advisory firm.',
    problem:
      'The firm needed a structured, trustworthy online presence specifically for the UK market that communicates its accounting and advisory services clearly to prospective UK clients.',
    approach:
      'Focused on clean corporate typography, clear service categorization, straightforward navigation, and responsive layout across desktop and mobile devices.',
    features: [
      'Professional website presentation',
      'Business branding alignment',
      'Clear service communication',
      'User-friendly navigation',
      'Responsive web experience',
    ],
    contribution:
      'Built the full website end to end — handling requirements discovery, visual structure, responsive frontend implementation, and content organization.',
    lessons:
      'For professional advisory firms, clarity, restraint, and readable structure communicate credibility far better than decorative complexity.',
  },
};

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: 'programming',
    icon: 'code',
    countLabel: '4 areas',
    title: 'Programming & Web',
    skills: ['HTML', 'CSS', 'JavaScript', 'Python'],
  },
  {
    id: 'ai',
    icon: 'bot',
    countLabel: '4 areas',
    title: 'Artificial Intelligence',
    skills: ['AI Automation', 'AI Research', 'AI Voice Agents', 'AI Tools & Workflows'],
  },
  {
    id: 'data',
    icon: 'bar-chart',
    countLabel: '3 areas',
    title: 'Data & Analysis',
    skills: ['Data Analytics', 'Research', 'Data-driven Problem Solving'],
  },
  {
    id: 'development',
    icon: 'layout-grid',
    countLabel: '3 areas',
    title: 'Development',
    skills: ['Website Development', 'Responsive Design', 'Problem Solving'],
  },
  {
    id: 'content',
    icon: 'clapperboard',
    countLabel: '5 areas',
    title: 'Content & Media',
    skills: [
      'Video Editing',
      'Content Strategy',
      'Script Writing',
      'Content Creation',
      'Social Media Management',
    ],
    spanFull: true,
  },
];

export const EXPLORE_TOPICS: ExploreTopic[] = [
  {
    id: 'automation',
    number: '01',
    label: 'AI Automation',
    cmd: 'AI Automation',
    title: 'Letting software handle the repetitive work.',
    description:
      'Exploring how structured AI pipelines can automate repetitive operational tasks, connect disparate tools, and reduce manual friction in everyday workflows.',
  },
  {
    id: 'voice',
    number: '02',
    label: 'AI Voice Agents',
    cmd: 'AI Voice Agents',
    title: 'Conversational interfaces that listen and respond.',
    description:
      'Experimenting with conversational voice interfaces and real-time audio agents designed for natural, low-latency human-computer interaction.',
  },
  {
    id: 'research',
    number: '03',
    label: 'AI Research',
    cmd: 'AI Research',
    title: 'Synthesizing complex information with precision.',
    description:
      'Investigating AI-assisted synthesis, source verification, and structured information retrieval to accelerate technical discovery.',
  },
  {
    id: 'analytics',
    number: '04',
    label: 'Data Analytics',
    cmd: 'Data Analytics',
    title: 'Turning raw signals into clear decisions.',
    description:
      'Applying analytical thinking and Python-based exploration to uncover patterns and support clearer, evidence-backed decisions.',
  },
  {
    id: 'workflows',
    number: '05',
    label: 'Intelligent Workflows',
    cmd: 'Intelligent Workflows',
    title: 'Human-in-the-loop systems built for reliability.',
    description:
      'Designing human-in-the-loop systems where software and language models collaborate reliably on multi-step tasks.',
  },
  {
    id: 'emerging',
    number: '06',
    label: 'Emerging Technologies',
    cmd: 'Emerging Technologies',
    title: 'Staying curious about what comes next.',
    description:
      'Staying curious about new developer tools, web platform capabilities, and practical shifts in how software is built.',
  },
];
