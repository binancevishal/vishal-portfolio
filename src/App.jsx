import React, { useState, useEffect, useRef } from 'react';
import {
  Terminal,
  Code2,
  Database,
  Server,
  ExternalLink,
  Mail,
  Phone,
  FileText,
  Check,
  Copy,
  Sun,
  Moon,
  Sparkles,
  ArrowRight,
  ChevronRight,
  ChevronLeft,
  Award,
  GraduationCap,
  ShieldCheck,
  Layers,
  Cpu,
  Globe,
  RotateCw,
  X,
  Briefcase,
  UserCheck,
  Clock,
  MapPin,
  CheckCircle2,
  FolderGit2,
  Trophy,
  BookOpen,
  Printer,
  Filter
} from 'lucide-react';

const Github = ({ className = "h-4 w-4" }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
    <path fillRule="evenodd" clipRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
  </svg>
);
const Linkedin = ({ className = "h-4 w-4" }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
    <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
  </svg>
);


// ============================================================================
// RESUME-ACCURATE DATA DEFINITIONS
// ============================================================================

const PROFILE = {
  name: 'Vishal',
  fullName: "Vishal",
  title: 'Computer Science Student & Full-Stack Software Engineer',
  summary:
    'Computer Science student with a strong foundation in DSA, DBMS, and Software Engineering. Skilled in web development and full-stack projects, with hands-on experience building efficient, scalable applications.',
  location: 'Karachi, Pakistan',
  email: 'vishaldevnani2@gmail.com',
  phoneDisplay: '+92 336-1266536',
  phoneRaw: '03361266536',
  github: 'https://github.com/binancevishal',
  linkedin: 'https://www.linkedin.com/in/vishal-govind-2991a7259',
  education: {
    institution: 'Mohammad Ali Jinnah University, Karachi',
    degree: 'Bachelor of Science in Computer Science (BSCS)',
    period: 'Aug 2024 – Present',
    cgpa: '3.32'
  }
};

const PROJECTS = [
  {
    id: 'bitekart',
    title: 'BiteKart — Full-Stack E-Commerce Platform',
    shortTitle: 'BiteKart',
    category: 'Full-Stack Web',
    badge: 'React • Supabase',
    description:
      'Developed a full-stack ByteKart e-commerce platform featuring a responsive React frontend and a scalable Supabase database. Implemented secure user authentication, product catalog browsing with dynamic search filtering, and seamless cart and checkout management. Integrated admin controls for inventory and order processing, delivering an intuitive user interface and a reliable online shopping experience.',
    engineeringHighlight:
      'Designed normalized Supabase tables with Row-Level Security (RLS) policies separating shopper workflows from admin inventory/order controls.',
    tech: ['React', 'Supabase', 'PostgreSQL', 'JavaScript', 'HTML/CSS', 'RLS Auth'],
    metrics: 'RLS Protected • Live Search & Cart State',
    repoUrl: 'https://github.com/binancevishal',
    accent: 'from-emerald-500/20 via-teal-500/10 to-transparent',
    borderHover: 'hover:border-emerald-500/50',
    icon: Globe,
    architectureFlow: [
      {
        layer: 'Frontend Client (React)',
        detail:
          'Responsive storefront with real-time search/category filtering, persistent cart state, and protected admin routes.'
      },
      {
        layer: 'Auth & Security (Supabase RLS)',
        detail:
          'Role-aware Row-Level Security policies isolating customer order histories from administrative inventory mutations.'
      },
      {
        layer: 'Database & Order Lifecycle',
        detail:
          'Relational schema linking users, product SKUs, stock counts, and multi-stage order fulfillment statuses.'
      }
    ]
  },
  {
    id: 'university-portal',
    title: 'University Portal — Desktop Academic & Campus ERP',
    shortTitle: 'University Portal',
    category: 'Desktop & DBMS',
    badge: 'C# • SQL Server • WinForms',
    description:
      'Developed a full-stack University Portal desktop application using C# WinForms and SQL Server. Built features for student registration, course enrollment, timetable management, and cafeteria management, backed by a structured relational database. Designed an intuitive graphical interface with secure user authentication, role-based access control for students and faculty, and automated reporting, strengthening practical software architecture and database design skills.',
    engineeringHighlight:
      'Implemented role-based access control (RBAC) across student and faculty views backed by a normalized SQL Server relational schema and automated reporting queries.',
    tech: ['C#', '.NET WinForms', 'SQL Server', 'T-SQL', 'RBAC', 'Relational DBMS'],
    metrics: 'Student & Faculty RBAC • Automated Reports',
    repoUrl: 'https://github.com/binancevishal/University-Portal',
    accent: 'from-blue-500/20 via-indigo-500/10 to-transparent',
    borderHover: 'hover:border-blue-500/50',
    icon: Database,
    architectureFlow: [
      {
        layer: 'Presentation Tier (C# WinForms)',
        detail:
          'Modular desktop UI routing authenticated sessions into dedicated Student, Faculty, and Campus Cafeteria workspaces.'
      },
      {
        layer: 'Access Control & Business Logic',
        detail:
          'Role-Based Access Control (RBAC) enforcing permissions across course registration, timetable scheduling, and cafeteria transactions.'
      },
      {
        layer: 'Persistence Tier (MS SQL Server)',
        detail:
          'Structured relational database with foreign-key integrity and parameterized queries powering automated academic & operational reports.'
      }
    ]
  },
  {
    id: 'spell-checker',
    title: 'Hybrid Spell Checker & Auto-Suggestion Engine',
    shortTitle: 'Hybrid Spell Checker',
    category: 'Algorithms & C++',
    badge: 'C++ • DSA',
    description:
      'Built a console-based C++ Hybrid Spell Checker that pairs an Unordered Hash Set for instant word verification with a Trie for auto-suggestions. Optimized using fixed-size arrays and custom ASCII case transformation without relying on dynamic vectors or standard character libraries, featuring an interactive loop for continuous queries until exit.',
    engineeringHighlight:
      'Eliminated dynamic allocation overhead by engineering fixed-size array Trie nodes and custom ASCII bitwise/offset case normalization.',
    tech: ['C++', 'Trie Data Structure', 'Unordered Hash Set', 'ASCII Optimization', 'DSA'],
    metrics: 'O(1) Lookup • Zero Dynamic Vector Overhead',
    repoUrl: 'https://github.com/binancevishal',
    accent: 'from-purple-500/20 via-fuchsia-500/10 to-transparent',
    borderHover: 'hover:border-purple-500/50',
    icon: Cpu,
    architectureFlow: [
      {
        layer: 'Exact Match Engine (Unordered Hash Set)',
        detail:
          'Provides average-case O(1) dictionary verification before invoking prefix traversal, avoiding unnecessary tree walks for valid words.'
      },
      {
        layer: 'Prefix Auto-Suggestion (Fixed-Array Trie)',
        detail:
          '26-branch fixed-size pointer array nodes eliminating std::vector heap reallocation overhead during dictionary ingestion and DFS traversal.'
      },
      {
        layer: 'Custom ASCII Normalization',
        detail:
          'Branch-minimal ASCII character offset normalization written from scratch without <cctype> overhead inside an interactive query loop.'
      }
    ]
  }
];

const SKILL_GROUPS = [
  {
    title: 'Programming Languages',
    subtitle: 'Core languages across systems, web & queries',
    icon: Code2,
    skills: [
      { name: 'C++', context: 'DSA & Competitive Programming' },
      { name: 'JavaScript', context: 'ES6+ & Interactive UIs' },
      { name: 'Python', context: 'Data Science & Scripting' },
      { name: 'HTML', context: 'Semantic Structure' },
      { name: 'CSS', context: 'Responsive Layouts' },
      { name: 'SQL', context: 'Relational Queries & Joins' }
    ]
  },
  {
    title: 'Libraries, Frameworks & Databases',
    subtitle: 'Application stacks & structured persistence',
    icon: Database,
    skills: [
      { name: 'React', context: 'Component Architecture & Hooks' },
      { name: 'Supabase', context: 'Auth, Postgres & RLS' },
      { name: 'C# WinForms', context: 'Desktop ERP Interfaces' },
      { name: 'MySQL', context: 'Relational Schema Design' },
      { name: 'Microsoft SQL Server', context: 'Enterprise DBMS & Reporting' }
    ]
  },
  {
    title: 'Tools, DevOps & Core CS',
    subtitle: 'Engineering fundamentals & workflow discipline',
    icon: Server,
    skills: [
      { name: 'Git & GitHub', context: 'Version Control & Collaboration' },
      { name: 'Data Structures & Algorithms (DSA)', context: 'Tries, Hashing, Complexity' },
      { name: 'DBMS', context: 'Normalization, RBAC & Integrity' },
      { name: 'DevOps Fundamentals', context: 'CI/CD & Deployment Workflows' },
      { name: 'Problem Solving & Critical Thinking', context: 'Analytical Debugging & Adaptability' }
    ]
  }
];

const ACHIEVEMENTS = [
  {
    id: 'teknofest',
    title: '1st Place — TeknoFest Competitive Programming Competition',
    issuer: 'TeknoFest • Official University Shield Recipient',
    date: 'Competition Winner',
    description:
      'Secured 1st Place in the TeknoFest Competitive Programming Competition and was awarded an official university shield for algorithmic accuracy and execution speed.',
    highlight: 'Official University Shield'
  },
  {
    id: 'iba-hackfest',
    title: 'IBA HackFest Datathon Participant',
    issuer: 'Institute of Business Administration (IBA)',
    date: 'Datathon',
    description:
      'Competed in the IBA HackFest Datathon, collaborating under tight time constraints on data-driven problem formulation, analytical modeling, and solution presentation.',
    highlight: 'Competitive Datathon'
  }
];

const CERTIFICATIONS = [
  {
    id: 'ibm-python',
    title: 'Python for Data Science, AI & Development',
    issuer: 'IBM',
    date: 'Aug 2026',
    category: 'IBM',
    focus: 'Python data structures, NumPy/Pandas workflows, APIs, and foundational AI development practices.'
  },
  {
    id: 'ibm-git',
    title: 'Getting Started with Git and GitHub',
    issuer: 'IBM',
    date: 'July 2026',
    category: 'IBM',
    focus: 'Distributed version control, branching strategies, pull requests, and collaborative repository workflows.'
  },
  {
    id: 'ibm-devops',
    title: 'Introduction to DevOps',
    issuer: 'IBM',
    date: 'July 2026',
    category: 'IBM',
    focus: 'Continuous integration, continuous delivery (CI/CD), agile engineering culture, and automated pipelines.'
  },
  {
    id: 'saylor-dbms',
    title: 'Modern Database Systems',
    issuer: 'Saylor University',
    date: 'Jun 2026',
    category: 'Database & CS',
    focus: 'Relational modeling, normalization, transaction management, indexing, and structured SQL query optimization.'
  },
  {
    id: 'maju-cp',
    title: 'Competitive Programming',
    issuer: 'MAJU',
    date: 'Feb 2026',
    category: 'Database & CS',
    focus: 'Algorithmic problem solving, time/space complexity analysis, trees, hashing, and C++ optimization.'
  }
];

// ============================================================================
// MAIN PORTFOLIO APPLICATION
// ============================================================================

export default function App() {
  // Default to sleek dark mode inspired by Vercel/Linear
  const [darkMode, setDarkMode] = useState(true);

  // Live Karachi (PKT) clock state
  const [pktClock, setPktClock] = useState('');

  // Interactive 3D Engineer Profile Card state
  const [isCardFlipped, setIsCardFlipped] = useState(false);
  const [cardTilt, setCardTilt] = useState({ x: 0, y: 0 });
  const cardRef = useRef(null);

  // Featured Projects category filter & Architecture Modal state
  const [projectFilter, setProjectFilter] = useState('All');
  const [activeArchitectureProject, setActiveArchitectureProject] = useState(null);

  // Certifications filter & detail state
  const [certFilter, setCertFilter] = useState('All');
  const [selectedCert, setSelectedCert] = useState(null);

  // Interactive Printable Resume Modal state
  const [isResumeOpen, setIsResumeOpen] = useState(false);

  // Dual-Mode Contact Section state ('recruiter' | 'freelance')
  const [contactTab, setContactTab] = useState('recruiter');
  const [copiedField, setCopiedField] = useState('');

  // 3-Step Freelance Inquiry Wizard state
  const [freelanceStep, setFreelanceStep] = useState(1);
  const [freelanceForm, setFreelanceForm] = useState({
    projectType: 'Full-Stack Web Application (React + Supabase)',
    timeline: '2 – 4 Weeks',
    clientName: '',
    clientEmail: '',
    notes: ''
  });

  // Live PKT Clock Effect
  useEffect(() => {
    const updatePktTime = () => {
      try {
        const formatted = new Intl.DateTimeFormat('en-US', {
          timeZone: 'Asia/Karachi',
          hour: '2-digit',
          minute: '2-digit',
          second: '2-digit',
          hour12: true
        }).format(new Date());
        setPktClock(`${formatted} PKT`);
      } catch {
        setPktClock('Karachi, PK (UTC+5)');
      }
    };
    updatePktTime();
    const interval = setInterval(updatePktTime, 1000);
    return () => clearInterval(interval);
  }, []);

  // 3D Tilt Handlers
  const handleCardMove = (e) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const relX = (e.clientX - rect.left) / rect.width - 0.5;
    const relY = (e.clientY - rect.top) / rect.height - 0.5;
    setCardTilt({
      x: -relY * 14,
      y: relX * 14
    });
  };

  const handleCardLeave = () => {
    setCardTilt({ x: 0, y: 0 });
  };

  // Clipboard Copy Helper
  const copyToClipboard = (value, fieldKey) => {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(value).catch(() => {});
    }
    setCopiedField(fieldKey);
    setTimeout(() => setCopiedField(''), 2200);
  };

  // Smooth Scroll Helper
  const scrollToId = (id) => {
    const target = document.getElementById(id);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  // Filtered Projects
  const visibleProjects =
    projectFilter === 'All'
      ? PROJECTS
      : PROJECTS.filter((p) => p.category === projectFilter);

  // Filtered Certifications
  const visibleCerts =
    certFilter === 'All'
      ? CERTIFICATIONS
      : CERTIFICATIONS.filter((c) => c.category === certFilter);

  // Compose Freelance Mailto Link
  const composeFreelanceMailto = () => {
    const subject = encodeURIComponent(
      `[Freelance Inquiry] ${freelanceForm.projectType} — ${
        freelanceForm.clientName || 'Prospective Client'
      }`
    );
    const body = encodeURIComponent(
      `Hi Vishal,\n\nI would like to discuss a software project with you:\n\n` +
        `• Project Type: ${freelanceForm.projectType}\n` +
        `• Target Timeline: ${freelanceForm.timeline}\n` +
        `• Name: ${freelanceForm.clientName || 'Not specified'}\n` +
        `• Email: ${freelanceForm.clientEmail || 'Not specified'}\n\n` +
        `Project Overview:\n${
          freelanceForm.notes || 'Looking forward to sharing further details.'
        }\n\nBest regards,\n${freelanceForm.clientName || ''}`
    );
    return `mailto:${PROFILE.email}?subject=${subject}&body=${body}`;
  };

  return (
    <div
      className={`min-h-screen transition-colors duration-300 selection:bg-emerald-500/30 ${
        darkMode
          ? 'bg-[#09090B] text-zinc-100'
          : 'bg-[#FAFAFA] text-zinc-900'
      }`}
    >
      {/* Subtle Ambient Dot Matrix */}
      <div
        className="pointer-events-none fixed inset-0 z-0 opacity-[0.035]"
        style={{
          backgroundImage: `radial-gradient(${
            darkMode ? '#ffffff' : '#000000'
          } 1px, transparent 1px)`,
          backgroundSize: '24px 24px'
        }}
      />

      {/* =====================================================================
          1. STICKY NAVIGATION BAR
      ===================================================================== */}
      <header
        className={`sticky top-0 z-40 border-b backdrop-blur-md transition-colors duration-300 ${
          darkMode
            ? 'border-zinc-800/80 bg-[#09090B]/85'
            : 'border-zinc-200/80 bg-white/85'
        }`}
      >
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3.5 sm:px-6">
          {/* Brand Logo & Name */}
          <a
            href="#hero"
            onClick={(e) => {
              e.preventDefault();
              scrollToId('hero');
            }}
            className="group flex items-center gap-2.5 focus:outline-none"
          >
            <img src="./profile.jpg" alt="Vishal" className="h-8 w-8 rounded-lg object-cover ring-1 ring-emerald-500/40 transition-transform group-hover:scale-105" />
            <div className="flex flex-col">
              <span className="text-sm font-bold tracking-tight">
                {PROFILE.name}
              </span>
              <span
                className={`hidden text-[11px] sm:inline ${
                  darkMode ? 'text-zinc-500' : 'text-zinc-500'
                }`}
              >
                BSCS • Full-Stack & Systems
              </span>
            </div>
          </a>

          {/* Smooth Anchor Navigation */}
          <nav className="hidden items-center gap-7 md:flex">
            {[
              { label: 'Projects', id: 'projects' },
              { label: 'Skills', id: 'skills' },
              { label: 'Journey & Certs', id: 'journey' },
              { label: 'Contact', id: 'contact' }
            ].map((nav) => (
              <button
                key={nav.id}
                onClick={() => scrollToId(nav.id)}
                className={`text-sm font-medium transition-colors ${
                  darkMode
                    ? 'text-zinc-400 hover:text-zinc-100'
                    : 'text-zinc-600 hover:text-zinc-950'
                }`}
              >
                {nav.label}
              </button>
            ))}
          </nav>

          {/* Right Controls: Live PKT Clock, Resume & Theme Switcher */}
          <div className="flex items-center gap-2.5">
            <div
              className={`hidden items-center gap-1.5 rounded-full border px-3 py-1 font-mono text-xs lg:flex ${
                darkMode
                  ? 'border-zinc-800 bg-zinc-900/90 text-zinc-400'
                  : 'border-zinc-200 bg-zinc-100 text-zinc-600'
              }`}
              title="Local Time in Karachi, Pakistan"
            >
              <Clock className="h-3 w-3 text-emerald-500" />
              <span>{pktClock || 'Karachi, PK'}</span>
            </div>

            <button
              onClick={() => setIsResumeOpen(true)}
              className={`hidden items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-medium transition-all sm:inline-flex ${
                darkMode
                  ? 'border-zinc-800 bg-zinc-900 text-zinc-200 hover:border-zinc-700 hover:bg-zinc-800'
                  : 'border-zinc-200 bg-white text-zinc-800 hover:border-zinc-300 hover:bg-zinc-50'
              }`}
            >
              <FileText className="h-3.5 w-3.5 text-emerald-500" />
              Resume
            </button>

            <button
              onClick={() => setDarkMode(!darkMode)}
              aria-label="Toggle theme"
              className={`flex h-9 w-9 items-center justify-center rounded-lg border transition-colors ${
                darkMode
                  ? 'border-zinc-800 bg-zinc-900 text-zinc-300 hover:border-zinc-700 hover:text-white'
                  : 'border-zinc-200 bg-white text-zinc-700 hover:border-zinc-300 hover:text-black'
              }`}
            >
              {darkMode ? (
                <Sun className="h-4 w-4 text-amber-400" />
              ) : (
                <Moon className="h-4 w-4 text-zinc-700" />
              )}
            </button>
          </div>
        </div>
      </header>

      <main id="hero" className="relative z-10">
        {/* ===================================================================
            2. HERO SECTION + INTERACTIVE 3D FLIPPABLE ENGINEER CARD
        =================================================================== */}
        <section className="mx-auto max-w-6xl px-4 pb-20 pt-12 sm:px-6 md:pb-28 md:pt-20">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
            {/* Left Column: Intro, Summary & Immediate CTAs */}
            <div className="lg:col-span-7">
              <div className="mb-6 flex flex-wrap items-center gap-3">
                <div
                  className={`inline-flex items-center gap-2 rounded-full border px-3.5 py-1.5 text-xs font-medium ${
                    darkMode
                      ? 'border-emerald-500/30 bg-emerald-500/10 text-emerald-300'
                      : 'border-emerald-600/25 bg-emerald-50 text-emerald-700'
                  }`}
                >
                  <span className="relative flex h-2 w-2">
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                    <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
                  </span>
                  Available for Internships & Freelance Projects
                </div>

                <span
                  className={`inline-flex items-center gap-1 text-xs ${
                    darkMode ? 'text-zinc-500' : 'text-zinc-500'
                  }`}
                >
                  <MapPin className="h-3.5 w-3.5" />
                  {PROFILE.location}
                </span>
              </div>

              <div className="mb-2 font-mono text-xs uppercase tracking-widest text-emerald-500">
                Hi, I’m {PROFILE.name}
              </div>

              <h1 className="text-3xl font-bold tracking-tight sm:text-4xl lg:text-[2.75rem] lg:leading-[1.15]">
                {PROFILE.title}
              </h1>

              <p
                className={`mt-5 max-w-2xl text-base leading-relaxed sm:text-lg ${
                  darkMode ? 'text-zinc-400' : 'text-zinc-600'
                }`}
              >
                {PROFILE.summary}
              </p>

              {/* Immediate Call-To-Actions */}
              <div className="mt-8 flex flex-wrap items-center gap-3">
                <button
                  onClick={() => scrollToId('projects')}
                  className={`inline-flex items-center gap-2 rounded-lg px-5 py-2.5 text-sm font-semibold shadow-sm transition-all hover:-translate-y-0.5 ${
                    darkMode
                      ? 'bg-zinc-100 text-zinc-950 hover:bg-white'
                      : 'bg-zinc-900 text-white hover:bg-zinc-800'
                  }`}
                >
                  View Projects
                  <ArrowRight className="h-4 w-4" />
                </button>

                <button
                  onClick={() => {
                    setContactTab('freelance');
                    scrollToId('contact');
                  }}
                  className="inline-flex items-center gap-2 rounded-lg bg-emerald-600 px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition-all hover:-translate-y-0.5 hover:bg-emerald-500"
                >
                  Hire Me
                </button>

                <a
                  href={PROFILE.github}
                  target="_blank"
                  rel="noreferrer"
                  className={`inline-flex items-center gap-2 rounded-lg border px-4 py-2.5 text-sm font-medium transition-all ${
                    darkMode
                      ? 'border-zinc-800 bg-zinc-900/90 text-zinc-200 hover:border-zinc-700 hover:bg-zinc-800'
                      : 'border-zinc-200 bg-white text-zinc-800 hover:border-zinc-300 hover:bg-zinc-50'
                  }`}
                >
                  <Github className="h-4 w-4" />
                  GitHub
                </a>

                <a
                  href={PROFILE.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className={`inline-flex items-center gap-2 rounded-lg border px-4 py-2.5 text-sm font-medium transition-all ${
                    darkMode
                      ? 'border-zinc-800 bg-zinc-900/90 text-zinc-200 hover:border-zinc-700 hover:bg-zinc-800'
                      : 'border-zinc-200 bg-white text-zinc-800 hover:border-zinc-300 hover:bg-zinc-50'
                  }`}
                >
                  <Linkedin className="h-4 w-4 text-sky-500" />
                  LinkedIn
                </a>

                <button
                  onClick={() => setIsResumeOpen(true)}
                  className={`inline-flex items-center gap-2 rounded-lg border px-4 py-2.5 text-sm font-medium transition-all ${
                    darkMode
                      ? 'border-zinc-800 bg-zinc-900/90 text-zinc-200 hover:border-zinc-700 hover:bg-zinc-800'
                      : 'border-zinc-200 bg-white text-zinc-800 hover:border-zinc-300 hover:bg-zinc-50'
                  }`}
                >
                  <FileText className="h-4 w-4 text-emerald-500" />
                  Resume Preview
                </button>
              </div>
            </div>

            {/* Right Column: Interactive 3D-Tilting & Clickable-to-Flip Engineer Card */}
            <div className="lg:col-span-5">
              <div
                ref={cardRef}
                onMouseMove={handleCardMove}
                onMouseLeave={handleCardLeave}
                onClick={() => setIsCardFlipped(!isCardFlipped)}
                style={{ perspective: '1100px' }}
                className="cursor-pointer select-none"
                title="Move cursor to tilt • Click anywhere on card to flip"
              >
                <div
                  style={{
                    transform: `rotateX(${cardTilt.x}deg) rotateY(${
                      cardTilt.y + (isCardFlipped ? 180 : 0)
                    }deg)`,
                    transformStyle: 'preserve-3d',
                    transition:
                      cardTilt.x === 0 && cardTilt.y === 0
                        ? 'transform 0.55s cubic-bezier(0.22, 1, 0.36, 1)'
                        : 'transform 0.1s ease-out'
                  }}
                  className="relative h-[390px] w-full"
                >
                  {/* FRONT SIDE: Name, BSCS @ MAJU (CGPA 3.32), Core Focus & Quick Links */}
                  <div
                    style={{ backfaceVisibility: 'hidden' }}
                    className={`absolute inset-0 flex flex-col justify-between rounded-2xl border p-6 shadow-xl ${
                      darkMode
                        ? 'border-zinc-800 bg-gradient-to-br from-zinc-900 via-zinc-900/95 to-zinc-950'
                        : 'border-zinc-200 bg-gradient-to-br from-white via-zinc-50 to-zinc-100'
                    }`}
                  >
                    {/* Header */}
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex items-center gap-3">
                        <img src="./profile.jpg" alt="Vishal" className="h-12 w-12 rounded-xl object-cover ring-1 ring-emerald-500/40" />
                        <div>
                          <h2 className="text-base font-bold">{PROFILE.name}</h2>
                          <p
                            className={`font-mono text-xs ${
                              darkMode ? 'text-zinc-400' : 'text-zinc-600'
                            }`}
                          >
                            BSCS @ MAJU • CGPA {PROFILE.education.cgpa}
                          </p>
                        </div>
                      </div>

                      <span
                        className={`inline-flex items-center gap-1 rounded-md border px-2.5 py-1 font-mono text-[11px] ${
                          darkMode
                            ? 'border-zinc-800 bg-zinc-950 text-zinc-400'
                            : 'border-zinc-200 bg-white text-zinc-600'
                        }`}
                      >
                        <RotateCw className="h-3 w-3 text-emerald-500" />
                        Flip
                      </span>
                    </div>

                    {/* Core Focus Areas */}
                    <div className="space-y-2.5">
                      <div
                        className={`font-mono text-[11px] uppercase tracking-wider ${
                          darkMode ? 'text-zinc-500' : 'text-zinc-400'
                        }`}
                      >
                        Core Engineering Pillars
                      </div>

                      {[
                        {
                          title: 'Data Structures & Algorithms (DSA)',
                          detail: 'C++ Tries, Hash Sets & Competitive Programming',
                          dot: 'bg-purple-500'
                        },
                        {
                          title: 'Database Management Systems (DBMS)',
                          detail: 'SQL Server, MySQL, PostgreSQL, Normalization & RBAC',
                          dot: 'bg-blue-500'
                        },
                        {
                          title: 'Full-Stack Web & Desktop Systems',
                          detail: 'React + Supabase Storefronts & C# WinForms ERPs',
                          dot: 'bg-emerald-500'
                        }
                      ].map((pillar) => (
                        <div
                          key={pillar.title}
                          className={`rounded-xl border px-3.5 py-2.5 ${
                            darkMode
                              ? 'border-zinc-800/90 bg-zinc-950/60'
                              : 'border-zinc-200/80 bg-white/90'
                          }`}
                        >
                          <div className="flex items-center gap-2 text-xs font-semibold">
                            <span
                              className={`h-1.5 w-1.5 rounded-full ${pillar.dot}`}
                            />
                            {pillar.title}
                          </div>
                          <p
                            className={`mt-0.5 pl-3.5 text-[11px] ${
                              darkMode ? 'text-zinc-400' : 'text-zinc-500'
                            }`}
                          >
                            {pillar.detail}
                          </p>
                        </div>
                      ))}
                    </div>

                    {/* Quick Links Footer */}
                    <div
                      className={`flex items-center justify-between border-t pt-3 text-xs ${
                        darkMode
                          ? 'border-zinc-800/80 text-zinc-400'
                          : 'border-zinc-200 text-zinc-600'
                      }`}
                    >
                      <div
                        className="flex items-center gap-3"
                        onClick={(e) => e.stopPropagation()}
                      >
                        <a
                          href={PROFILE.github}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-1 font-mono text-[11px] hover:text-emerald-500"
                        >
                          <Github className="h-3.5 w-3.5" />
                          GitHub
                        </a>
                        <a
                          href={PROFILE.linkedin}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-1 font-mono text-[11px] hover:text-emerald-500"
                        >
                          <Linkedin className="h-3.5 w-3.5" />
                          LinkedIn
                        </a>
                      </div>
                      <span className="text-[11px] font-medium text-emerald-500">
                        Click card for achievements →
                      </span>
                    </div>
                  </div>

                  {/* BACK SIDE: Verified Milestones & Achievements */}
                  <div
                    style={{
                      backfaceVisibility: 'hidden',
                      transform: 'rotateY(180deg)'
                    }}
                    className={`absolute inset-0 flex flex-col justify-between rounded-2xl border p-6 shadow-xl ${
                      darkMode
                        ? 'border-emerald-500/35 bg-gradient-to-br from-zinc-900 via-zinc-950 to-emerald-950/20'
                        : 'border-emerald-500/35 bg-gradient-to-br from-white via-zinc-50 to-emerald-50/50'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <div>
                        <span className="font-mono text-[11px] uppercase tracking-wider text-emerald-500">
                          Verified Highlights
                        </span>
                        <h3 className="text-base font-bold">
                          Achievements & Credentials
                        </h3>
                      </div>
                      <span
                        className={`inline-flex items-center gap-1 rounded-md border px-2.5 py-1 font-mono text-[11px] ${
                          darkMode
                            ? 'border-zinc-800 bg-zinc-900 text-zinc-400'
                            : 'border-zinc-200 bg-white text-zinc-600'
                        }`}
                      >
                        <RotateCw className="h-3 w-3 text-emerald-500" />
                        Front
                      </span>
                    </div>

                    <div className="space-y-2.5">
                      <div
                        className={`flex items-start gap-3 rounded-xl border p-3 ${
                          darkMode
                            ? 'border-amber-500/25 bg-amber-500/[0.06]'
                            : 'border-amber-500/30 bg-amber-50/70'
                        }`}
                      >
                        <Trophy className="mt-0.5 h-4 w-4 shrink-0 text-amber-400" />
                        <div>
                          <div className="text-xs font-bold">
                            1st Place — TeknoFest Competitive Programming
                          </div>
                          <div
                            className={`text-[11px] ${
                              darkMode ? 'text-zinc-300' : 'text-zinc-600'
                            }`}
                          >
                            Awarded Official University Shield for algorithmic excellence
                          </div>
                        </div>
                      </div>

                      <div
                        className={`flex items-start gap-3 rounded-xl border p-3 ${
                          darkMode
                            ? 'border-zinc-800 bg-zinc-900/80'
                            : 'border-zinc-200 bg-white'
                        }`}
                      >
                        <Award className="mt-0.5 h-4 w-4 shrink-0 text-sky-400" />
                        <div>
                          <div className="text-xs font-bold">
                            IBA HackFest Datathon Participant
                          </div>
                          <div
                            className={`text-[11px] ${
                              darkMode ? 'text-zinc-400' : 'text-zinc-600'
                            }`}
                          >
                            Applied rapid data analysis & engineering under competition deadlines
                          </div>
                        </div>
                      </div>

                      <div
                        className={`flex items-start gap-3 rounded-xl border p-3 ${
                          darkMode
                            ? 'border-zinc-800 bg-zinc-900/80'
                            : 'border-zinc-200 bg-white'
                        }`}
                      >
                        <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
                        <div>
                          <div className="text-xs font-bold">
                            5 Verified Industry & Academic Certifications
                          </div>
                          <div
                            className={`text-[11px] ${
                              darkMode ? 'text-zinc-400' : 'text-zinc-600'
                            }`}
                          >
                            IBM (Python, Git/GitHub, DevOps), Saylor (Modern DBMS) & MAJU (CP)
                          </div>
                        </div>
                      </div>
                    </div>

                    <div
                      className={`flex items-center justify-between border-t pt-3 text-[11px] ${
                        darkMode
                          ? 'border-zinc-800 text-zinc-400'
                          : 'border-zinc-200 text-zinc-500'
                      }`}
                    >
                      <span className="font-mono">BSCS • CGPA 3.32</span>
                      <span className="font-medium text-emerald-500">
                        Click to flip back
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ===================================================================
            3. FEATURED PROJECTS SHOWCASE (WITH CATEGORY TABS & ARCHITECTURE MODAL)
        =================================================================== */}
        <section
          id="projects"
          className={`border-t py-20 sm:py-24 ${
            darkMode ? 'border-zinc-800/80' : 'border-zinc-200/80'
          }`}
        >
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
              <div>
                <div className="mb-2 inline-flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-emerald-500">
                  <FolderGit2 className="h-3.5 w-3.5" />
                  Engineering Portfolio
                </div>
                <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">
                  Featured Projects
                </h2>
                <p
                  className={`mt-2 max-w-xl text-sm sm:text-base ${
                    darkMode ? 'text-zinc-400' : 'text-zinc-600'
                  }`}
                >
                  Hands-on software builds spanning full-stack e-commerce, relational desktop ERPs, and low-overhead C++ data structures.
                </p>
              </div>

              {/* Category Filter Tabs */}
              <div
                className={`inline-flex flex-wrap gap-1.5 rounded-xl border p-1.5 ${
                  darkMode
                    ? 'border-zinc-800 bg-zinc-900/90'
                    : 'border-zinc-200 bg-zinc-100'
                }`}
              >
                {['All', 'Full-Stack Web', 'Desktop & DBMS', 'Algorithms & C++'].map(
                  (category) => {
                    const isSelected = projectFilter === category;
                    return (
                      <button
                        key={category}
                        onClick={() => setProjectFilter(category)}
                        className={`rounded-lg px-3.5 py-1.5 text-xs font-medium transition-all ${
                          isSelected
                            ? darkMode
                              ? 'bg-zinc-100 text-zinc-950 shadow-sm'
                              : 'bg-zinc-900 text-white shadow-sm'
                            : darkMode
                            ? 'text-zinc-400 hover:text-zinc-100'
                            : 'text-zinc-600 hover:text-zinc-950'
                        }`}
                      >
                        {category}
                      </button>
                    );
                  }
                )}
              </div>
            </div>

            {/* Project Cards Grid */}
            <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-3">
              {visibleProjects.map((project) => {
                const ProjectIcon = project.icon;
                return (
                  <article
                    key={project.id}
                    className={`group flex flex-col justify-between overflow-hidden rounded-2xl border transition-all duration-300 hover:-translate-y-1 ${
                      project.borderHover
                    } ${
                      darkMode
                        ? 'border-zinc-800/90 bg-zinc-900/50 hover:bg-zinc-900/80'
                        : 'border-zinc-200 bg-white shadow-sm hover:shadow-md'
                    }`}
                  >
                    <div>
                      {/* Card Top Banner */}
                      <div
                        className={`border-b bg-gradient-to-br p-6 ${
                          project.accent
                        } ${
                          darkMode ? 'border-zinc-800/80' : 'border-zinc-200/80'
                        }`}
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span
                            className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 font-mono text-[11px] font-medium ${
                              darkMode
                                ? 'border-zinc-700/80 bg-zinc-950/80 text-zinc-300'
                                : 'border-zinc-300/80 bg-white/90 text-zinc-700'
                            }`}
                          >
                            <ProjectIcon className="h-3 w-3 text-emerald-500" />
                            {project.category}
                          </span>
                          <span className="font-mono text-[11px] font-medium text-emerald-500">
                            {project.badge}
                          </span>
                        </div>

                        <h3 className="mt-4 text-lg font-bold tracking-tight">
                          {project.title}
                        </h3>
                        <p
                          className={`mt-1 font-mono text-[11px] ${
                            darkMode ? 'text-zinc-400' : 'text-zinc-500'
                          }`}
                        >
                          {project.metrics}
                        </p>
                      </div>

                      {/* Card Body */}
                      <div className="p-6">
                        <p
                          className={`text-sm leading-relaxed ${
                            darkMode ? 'text-zinc-300' : 'text-zinc-600'
                          }`}
                        >
                          {project.description}
                        </p>

                        {/* Engineering Highlight Callout */}
                        <div
                          className={`mt-5 rounded-xl border p-3.5 ${
                            darkMode
                              ? 'border-emerald-500/20 bg-emerald-500/[0.04]'
                              : 'border-emerald-600/20 bg-emerald-50/70'
                          }`}
                        >
                          <div className="flex items-center gap-1.5 font-mono text-[11px] font-semibold uppercase tracking-wider text-emerald-500">
                            <Sparkles className="h-3 w-3" />
                            Engineering Highlight
                          </div>
                          <p
                            className={`mt-1 text-xs leading-relaxed ${
                              darkMode ? 'text-zinc-300' : 'text-zinc-700'
                            }`}
                          >
                            {project.engineeringHighlight}
                          </p>
                        </div>

                        {/* Tech Pills */}
                        <div className="mt-4 flex flex-wrap gap-1.5">
                          {project.tech.map((tag) => (
                            <span
                              key={tag}
                              className={`rounded-md border px-2 py-0.5 font-mono text-[11px] ${
                                darkMode
                                  ? 'border-zinc-800 bg-zinc-950 text-zinc-300'
                                  : 'border-zinc-200 bg-zinc-100 text-zinc-700'
                              }`}
                            >
                              {tag}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>

                    {/* Card Footer Links */}
                    <div
                      className={`flex items-center justify-between gap-2 border-t px-6 py-4 ${
                        darkMode ? 'border-zinc-800/80' : 'border-zinc-200/80'
                      }`}
                    >
                      <button
                        onClick={() => setActiveArchitectureProject(project)}
                        className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-500 transition-colors hover:text-emerald-400"
                      >
                        Architecture Notes
                        <ChevronRight className="h-3.5 w-3.5" />
                      </button>

                      <a
                        href={project.repoUrl}
                        target="_blank"
                        rel="noreferrer"
                        className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-medium transition-colors ${
                          darkMode
                            ? 'border-zinc-800 bg-zinc-950 text-zinc-200 hover:border-zinc-700 hover:text-white'
                            : 'border-zinc-200 bg-zinc-50 text-zinc-800 hover:border-zinc-300 hover:text-black'
                        }`}
                      >
                        <Github className="h-3.5 w-3.5" />
                        GitHub Repo
                      </a>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        {/* ===================================================================
            4. CATEGORIZED SKILLS & TECH STACK (NO PERCENTAGE BARS)
        =================================================================== */}
        <section
          id="skills"
          className={`border-t py-20 sm:py-24 ${
            darkMode ? 'border-zinc-800/80' : 'border-zinc-200/80'
          }`}
        >
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <div className="max-w-2xl">
              <div className="mb-2 inline-flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-emerald-500">
                <Layers className="h-3.5 w-3.5" />
                Technical Stack
              </div>
              <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">
                Categorized Skills & Core CS
              </h2>
              <p
                className={`mt-2 text-sm sm:text-base ${
                  darkMode ? 'text-zinc-400' : 'text-zinc-600'
                }`}
              >
                Core programming languages, databases, and computer science foundations applied across my academic and full-stack projects.
              </p>
            </div>

            <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
              {SKILL_GROUPS.map((group) => {
                const IconComp = group.icon;
                return (
                  <div
                    key={group.title}
                    className={`rounded-2xl border p-6 transition-all ${
                      darkMode
                        ? 'border-zinc-800/90 bg-zinc-900/45 hover:border-zinc-700'
                        : 'border-zinc-200 bg-white shadow-sm hover:border-zinc-300'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <div
                        className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border ${
                          darkMode
                            ? 'border-zinc-800 bg-zinc-950 text-emerald-400'
                            : 'border-zinc-200 bg-zinc-50 text-emerald-600'
                        }`}
                      >
                        <IconComp className="h-5 w-5" />
                      </div>
                      <div>
                        <h3 className="text-base font-bold">{group.title}</h3>
                        <p
                          className={`text-xs ${
                            darkMode ? 'text-zinc-500' : 'text-zinc-500'
                          }`}
                        >
                          {group.subtitle}
                        </p>
                      </div>
                    </div>

                    <ul className="mt-5 space-y-2.5">
                      {group.skills.map((skill) => (
                        <li
                          key={skill.name}
                          className={`flex items-center justify-between gap-2 rounded-xl border px-3.5 py-2.5 ${
                            darkMode
                              ? 'border-zinc-800/80 bg-zinc-950/60'
                              : 'border-zinc-100 bg-zinc-50/90'
                          }`}
                        >
                          <span className="text-xs font-semibold sm:text-[13px]">
                            {skill.name}
                          </span>
                          <span
                            className={`text-right font-mono text-[10px] ${
                              darkMode ? 'text-zinc-500' : 'text-zinc-500'
                            }`}
                          >
                            {skill.context}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* ===================================================================
            5. ACHIEVEMENTS, EDUCATION & CERTIFICATIONS TIMELINE
        =================================================================== */}
        <section
          id="journey"
          className={`border-t py-20 sm:py-24 ${
            darkMode ? 'border-zinc-800/80' : 'border-zinc-200/80'
          }`}
        >
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <div className="max-w-2xl">
              <div className="mb-2 inline-flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-emerald-500">
                <BookOpen className="h-3.5 w-3.5" />
                Academic & Competitive Track Record
              </div>
              <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">
                Education, Achievements & Certifications
              </h2>
            </div>

            {/* Top Grid: Education + Achievements */}
            <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-12">
              {/* Education Card */}
              <div
                className={`flex flex-col justify-between rounded-2xl border p-6 lg:col-span-5 ${
                  darkMode
                    ? 'border-zinc-800/90 bg-zinc-900/50'
                    : 'border-zinc-200 bg-white shadow-sm'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold uppercase tracking-wider text-emerald-500">
                      <GraduationCap className="h-4 w-4" />
                      Education
                    </span>
                    <span
                      className={`rounded-full border px-2.5 py-0.5 font-mono text-xs ${
                        darkMode
                          ? 'border-zinc-800 bg-zinc-950 text-zinc-300'
                          : 'border-zinc-200 bg-zinc-100 text-zinc-700'
                      }`}
                    >
                      {PROFILE.education.period}
                    </span>
                  </div>

                  <h3 className="mt-4 text-lg font-bold">
                    {PROFILE.education.degree}
                  </h3>
                  <p
                    className={`mt-1 text-sm ${
                      darkMode ? 'text-zinc-300' : 'text-zinc-700'
                    }`}
                  >
                    {PROFILE.education.institution}
                  </p>
                </div>

                <div
                  className={`mt-6 flex items-center justify-between rounded-xl border p-4 ${
                    darkMode
                      ? 'border-emerald-500/25 bg-emerald-500/[0.06]'
                      : 'border-emerald-600/20 bg-emerald-50/70'
                  }`}
                >
                  <div>
                    <div className="font-mono text-[11px] uppercase text-emerald-500">
                      Current Standing
                    </div>
                    <div className="text-xs font-medium">
                      Core Focus: DSA, DBMS & Software Engineering
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="font-mono text-xl font-bold text-emerald-500">
                      {PROFILE.education.cgpa}
                    </div>
                    <div className="font-mono text-[10px] uppercase text-zinc-400">
                      CGPA
                    </div>
                  </div>
                </div>
              </div>

              {/* Achievements Column */}
              <div className="space-y-4 lg:col-span-7">
                {ACHIEVEMENTS.map((ach, index) => (
                  <div
                    key={ach.id}
                    className={`rounded-2xl border p-6 transition-all ${
                      index === 0
                        ? darkMode
                          ? 'border-amber-500/30 bg-gradient-to-br from-zinc-900 via-zinc-900 to-amber-950/15'
                          : 'border-amber-500/30 bg-gradient-to-br from-white to-amber-50/50 shadow-sm'
                        : darkMode
                        ? 'border-zinc-800/90 bg-zinc-900/50'
                        : 'border-zinc-200 bg-white shadow-sm'
                    }`}
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span
                        className={`inline-flex items-center gap-1.5 font-mono text-xs font-semibold ${
                          index === 0 ? 'text-amber-400' : 'text-emerald-500'
                        }`}
                      >
                        <Trophy className="h-4 w-4" />
                        {ach.highlight}
                      </span>
                      <span
                        className={`font-mono text-xs ${
                          darkMode ? 'text-zinc-400' : 'text-zinc-500'
                        }`}
                      >
                        {ach.issuer}
                      </span>
                    </div>
                    <h3 className="mt-2 text-base font-bold sm:text-lg">
                      {ach.title}
                    </h3>
                    <p
                      className={`mt-1.5 text-sm leading-relaxed ${
                        darkMode ? 'text-zinc-400' : 'text-zinc-600'
                      }`}
                    >
                      {ach.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Certifications Sub-section with Filter & Interactive Inspection */}
            <div className="mt-14">
              <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
                <div>
                  <h3 className="text-lg font-bold sm:text-xl">
                    Verified Certifications ({CERTIFICATIONS.length})
                  </h3>
                  <p
                    className={`text-xs sm:text-sm ${
                      darkMode ? 'text-zinc-400' : 'text-zinc-600'
                    }`}
                  >
                    Click any certification card to view syllabus focus areas.
                  </p>
                </div>

                {/* Filter Pills */}
                <div
                  className={`inline-flex items-center gap-1 rounded-xl border p-1 ${
                    darkMode
                      ? 'border-zinc-800 bg-zinc-900'
                      : 'border-zinc-200 bg-zinc-100'
                  }`}
                >
                  <Filter className="ml-2 h-3.5 w-3.5 text-zinc-500" />
                  {['All', 'IBM', 'Database & CS'].map((filter) => (
                    <button
                      key={filter}
                      onClick={() => setCertFilter(filter)}
                      className={`rounded-lg px-3 py-1 text-xs font-medium transition-colors ${
                        certFilter === filter
                          ? darkMode
                            ? 'bg-zinc-100 text-zinc-950'
                            : 'bg-zinc-900 text-white'
                          : darkMode
                          ? 'text-zinc-400 hover:text-zinc-100'
                          : 'text-zinc-600 hover:text-zinc-900'
                      }`}
                    >
                      {filter}
                    </button>
                  ))}
                </div>
              </div>

              <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {visibleCerts.map((cert) => {
                  const isActive = selectedCert?.id === cert.id;
                  return (
                    <button
                      key={cert.id}
                      onClick={() =>
                        setSelectedCert(isActive ? null : cert)
                      }
                      className={`flex flex-col justify-between rounded-2xl border p-5 text-left transition-all ${
                        isActive
                          ? 'border-emerald-500 bg-emerald-500/[0.07]'
                          : darkMode
                          ? 'border-zinc-800/90 bg-zinc-900/40 hover:border-zinc-700'
                          : 'border-zinc-200 bg-white shadow-sm hover:border-zinc-300'
                      }`}
                    >
                      <div>
                        <div className="flex items-center justify-between gap-2">
                          <span className="rounded-md bg-emerald-500/15 px-2.5 py-0.5 font-mono text-[11px] font-semibold text-emerald-500">
                            {cert.issuer}
                          </span>
                          <span
                            className={`font-mono text-xs ${
                              darkMode ? 'text-zinc-400' : 'text-zinc-500'
                            }`}
                          >
                            {cert.date}
                          </span>
                        </div>
                        <h4 className="mt-3 text-sm font-bold leading-snug sm:text-base">
                          {cert.title}
                        </h4>
                        <p
                          className={`mt-2 text-xs leading-relaxed ${
                            darkMode ? 'text-zinc-400' : 'text-zinc-600'
                          }`}
                        >
                          {cert.focus}
                        </p>
                      </div>

                      <div className="mt-4 flex items-center justify-between pt-2 font-mono text-[11px] text-emerald-500">
                        <span>{isActive ? 'Selected Credential' : 'Inspect Details'}</span>
                        <CheckCircle2 className="h-3.5 w-3.5" />
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </section>

        {/* ===================================================================
            6. DUAL-MODE CONTACT SECTION
        =================================================================== */}
        <section
          id="contact"
          className={`border-t py-20 sm:py-24 ${
            darkMode ? 'border-zinc-800/80' : 'border-zinc-200/80'
          }`}
        >
          <div className="mx-auto max-w-4xl px-4 sm:px-6">
            <div className="text-center">
              <div className="mb-2 inline-flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-emerald-500">
                <Mail className="h-3.5 w-3.5" />
                Connect
              </div>
              <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">
                Get In Touch
              </h2>
              <p
                className={`mx-auto mt-2 max-w-xl text-sm sm:text-base ${
                  darkMode ? 'text-zinc-400' : 'text-zinc-600'
                }`}
              >
                Whether you’re recruiting for a software engineering internship or scoping a freelance web or desktop build, pick the path that fits best.
              </p>

              {/* Tab Switcher */}
              <div
                className={`mt-7 inline-flex rounded-xl border p-1.5 ${
                  darkMode
                    ? 'border-zinc-800 bg-zinc-900'
                    : 'border-zinc-200 bg-zinc-100'
                }`}
              >
                <button
                  onClick={() => setContactTab('recruiter')}
                  className={`inline-flex items-center gap-2 rounded-lg px-4 py-2 text-xs font-semibold transition-all sm:text-sm ${
                    contactTab === 'recruiter'
                      ? darkMode
                        ? 'bg-zinc-100 text-zinc-950 shadow-sm'
                        : 'bg-zinc-900 text-white shadow-sm'
                      : darkMode
                      ? 'text-zinc-400 hover:text-zinc-100'
                      : 'text-zinc-600 hover:text-zinc-900'
                  }`}
                >
                  <UserCheck className="h-4 w-4" />
                  Recruiter / Internship
                </button>

                <button
                  onClick={() => setContactTab('freelance')}
                  className={`inline-flex items-center gap-2 rounded-lg px-4 py-2 text-xs font-semibold transition-all sm:text-sm ${
                    contactTab === 'freelance'
                      ? darkMode
                        ? 'bg-zinc-100 text-zinc-950 shadow-sm'
                        : 'bg-zinc-900 text-white shadow-sm'
                      : darkMode
                      ? 'text-zinc-400 hover:text-zinc-100'
                      : 'text-zinc-600 hover:text-zinc-900'
                  }`}
                >
                  <Briefcase className="h-4 w-4" />
                  Freelance Project Inquiry
                </button>
              </div>
            </div>

            {/* TAB 1: RECRUITER / INTERNSHIP FAST-TRACK */}
            {contactTab === 'recruiter' && (
              <div
                className={`mt-8 rounded-2xl border p-6 sm:p-8 ${
                  darkMode
                    ? 'border-zinc-800 bg-zinc-900/60'
                    : 'border-zinc-200 bg-white shadow-sm'
                }`}
              >
                <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-center">
                  <div>
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-500/10 px-3 py-1 font-mono text-xs font-medium text-emerald-500">
                      Open to Software Engineering & Full-Stack Internships
                    </span>
                    <h3 className="mt-3 text-xl font-bold">
                      Direct Contact & Resume Access
                    </h3>
                    <p
                      className={`mt-1 text-sm ${
                        darkMode ? 'text-zinc-400' : 'text-zinc-600'
                      }`}
                    >
                      Based in {PROFILE.location}. Click below to copy my direct email or phone number, or open my printable resume.
                    </p>
                  </div>

                  <button
                    onClick={() => setIsResumeOpen(true)}
                    className="inline-flex shrink-0 items-center gap-2 rounded-xl bg-emerald-600 px-5 py-3 text-xs font-semibold text-white shadow-sm transition-colors hover:bg-emerald-500 sm:text-sm"
                  >
                    <FileText className="h-4 w-4" />
                    Printable Resume
                  </button>
                </div>

                {/* One-Click Copy Email & Phone Cards */}
                <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
                  <button
                    onClick={() => copyToClipboard(PROFILE.email, 'email')}
                    className={`flex items-center justify-between rounded-xl border p-4 text-left transition-all ${
                      darkMode
                        ? 'border-zinc-800 bg-zinc-950 hover:border-emerald-500/50'
                        : 'border-zinc-200 bg-zinc-50 hover:border-emerald-500/50'
                    }`}
                  >
                    <div className="min-w-0">
                      <div className="flex items-center gap-1.5 text-xs text-zinc-500">
                        <Mail className="h-3.5 w-3.5 text-emerald-500" />
                        Email Address (Click to copy)
                      </div>
                      <div className="mt-1 truncate font-mono text-sm font-semibold">
                        {PROFILE.email}
                      </div>
                    </div>
                    {copiedField === 'email' ? (
                      <span className="inline-flex items-center gap-1 font-mono text-xs text-emerald-500">
                        <Check className="h-4 w-4" />
                        Copied
                      </span>
                    ) : (
                      <Copy className="h-4 w-4 shrink-0 text-zinc-400" />
                    )}
                  </button>

                  <button
                    onClick={() => copyToClipboard(PROFILE.phoneRaw, 'phone')}
                    className={`flex items-center justify-between rounded-xl border p-4 text-left transition-all ${
                      darkMode
                        ? 'border-zinc-800 bg-zinc-950 hover:border-emerald-500/50'
                        : 'border-zinc-200 bg-zinc-50 hover:border-emerald-500/50'
                    }`}
                  >
                    <div>
                      <div className="flex items-center gap-1.5 text-xs text-zinc-500">
                        <Phone className="h-3.5 w-3.5 text-emerald-500" />
                        Phone / WhatsApp (Click to copy)
                      </div>
                      <div className="mt-1 font-mono text-sm font-semibold">
                        {PROFILE.phoneDisplay} ({PROFILE.phoneRaw})
                      </div>
                    </div>
                    {copiedField === 'phone' ? (
                      <span className="inline-flex items-center gap-1 font-mono text-xs text-emerald-500">
                        <Check className="h-4 w-4" />
                        Copied
                      </span>
                    ) : (
                      <Copy className="h-4 w-4 shrink-0 text-zinc-400" />
                    )}
                  </button>
                </div>

                {/* Direct Social Links */}
                <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2">
                  <a
                    href={PROFILE.linkedin}
                    target="_blank"
                    rel="noreferrer"
                    className={`flex items-center justify-between rounded-xl border p-4 transition-all ${
                      darkMode
                        ? 'border-zinc-800 bg-zinc-950 hover:border-zinc-700'
                        : 'border-zinc-200 bg-zinc-50 hover:border-zinc-300'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <Linkedin className="h-4 w-4 text-sky-500" />
                      <div>
                        <div className="text-xs font-semibold">LinkedIn</div>
                        <div className="font-mono text-[11px] text-zinc-500">
                          in/vishal-govind-2991a7259
                        </div>
                      </div>
                    </div>
                    <ExternalLink className="h-4 w-4 text-zinc-400" />
                  </a>

                  <a
                    href={PROFILE.github}
                    target="_blank"
                    rel="noreferrer"
                    className={`flex items-center justify-between rounded-xl border p-4 transition-all ${
                      darkMode
                        ? 'border-zinc-800 bg-zinc-950 hover:border-zinc-700'
                        : 'border-zinc-200 bg-zinc-50 hover:border-zinc-300'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <Github className="h-4 w-4 text-emerald-500" />
                      <div>
                        <div className="text-xs font-semibold">GitHub</div>
                        <div className="font-mono text-[11px] text-zinc-500">
                          github.com/binancevishal
                        </div>
                      </div>
                    </div>
                    <ExternalLink className="h-4 w-4 text-zinc-400" />
                  </a>
                </div>
              </div>
            )}

            {/* TAB 2: 3-STEP GUIDED FREELANCE PROJECT INQUIRY */}
            {contactTab === 'freelance' && (
              <div
                className={`mt-8 rounded-2xl border p-6 sm:p-8 ${
                  darkMode
                    ? 'border-zinc-800 bg-zinc-900/60'
                    : 'border-zinc-200 bg-white shadow-sm'
                }`}
              >
                {/* Step Indicator */}
                <div className="mb-6">
                  <div className="flex items-center justify-between text-xs font-medium">
                    <span className="font-mono text-emerald-500">
                      Step {freelanceStep} of 3
                    </span>
                    <span
                      className={darkMode ? 'text-zinc-400' : 'text-zinc-500'}
                    >
                      {freelanceStep === 1 && '1. Select Project Type'}
                      {freelanceStep === 2 && '2. Target Timeline'}
                      {freelanceStep === 3 && '3. Contact Info & Send'}
                    </span>
                  </div>
                  <div
                    className={`mt-2 h-1.5 w-full overflow-hidden rounded-full ${
                      darkMode ? 'bg-zinc-800' : 'bg-zinc-200'
                    }`}
                  >
                    <div
                      style={{ width: `${(freelanceStep / 3) * 100}%` }}
                      className="h-full rounded-full bg-emerald-500 transition-all duration-300"
                    />
                  </div>
                </div>

                {/* Step 1: Project Type */}
                {freelanceStep === 1 && (
                  <div>
                    <h3 className="text-lg font-bold">
                      What would you like to build?
                    </h3>
                    <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
                      {[
                        {
                          title: 'Full-Stack Web Application (React + Supabase)',
                          desc: 'Responsive storefront, user auth, search & admin dashboard'
                        },
                        {
                          title: 'Desktop & Relational DB System (C# + SQL Server)',
                          desc: 'WinForms management portal, RBAC & automated reporting'
                        },
                        {
                          title: 'Python Scripting & Data Automation',
                          desc: 'Data processing, API integration & workflow automation'
                        },
                        {
                          title: 'C++ Algorithmic / Custom Tooling',
                          desc: 'High-efficiency data structures & console utilities'
                        }
                      ].map((item) => {
                        const active =
                          freelanceForm.projectType === item.title;
                        return (
                          <button
                            key={item.title}
                            onClick={() =>
                              setFreelanceForm({
                                ...freelanceForm,
                                projectType: item.title
                              })
                            }
                            className={`rounded-xl border p-4 text-left transition-all ${
                              active
                                ? 'border-emerald-500 bg-emerald-500/10'
                                : darkMode
                                ? 'border-zinc-800 bg-zinc-950/60 hover:border-zinc-700'
                                : 'border-zinc-200 bg-zinc-50 hover:border-zinc-300'
                            }`}
                          >
                            <div className="flex items-start justify-between gap-2">
                              <span className="text-sm font-semibold">
                                {item.title}
                              </span>
                              {active && (
                                <Check className="h-4 w-4 shrink-0 text-emerald-500" />
                              )}
                            </div>
                            <p
                              className={`mt-1 text-xs ${
                                darkMode ? 'text-zinc-400' : 'text-zinc-500'
                              }`}
                            >
                              {item.desc}
                            </p>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                )}

                {/* Step 2: Timeline */}
                {freelanceStep === 2 && (
                  <div>
                    <h3 className="text-lg font-bold">
                      What is your target timeline?
                    </h3>
                    <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-3">
                      {[
                        {
                          label: '1 – 2 Weeks',
                          desc: 'Focused MVP, feature addition, or script'
                        },
                        {
                          label: '2 – 4 Weeks',
                          desc: 'Complete full-stack web or desktop database build'
                        },
                        {
                          label: 'Flexible / 1+ Month',
                          desc: 'Multi-phase build with iterative milestones'
                        }
                      ].map((t) => {
                        const active = freelanceForm.timeline === t.label;
                        return (
                          <button
                            key={t.label}
                            onClick={() =>
                              setFreelanceForm({
                                ...freelanceForm,
                                timeline: t.label
                              })
                            }
                            className={`rounded-xl border p-4 text-left transition-all ${
                              active
                                ? 'border-emerald-500 bg-emerald-500/10'
                                : darkMode
                                ? 'border-zinc-800 bg-zinc-950/60 hover:border-zinc-700'
                                : 'border-zinc-200 bg-zinc-50 hover:border-zinc-300'
                            }`}
                          >
                            <div className="text-sm font-bold">{t.label}</div>
                            <p
                              className={`mt-1 text-xs ${
                                darkMode ? 'text-zinc-400' : 'text-zinc-500'
                              }`}
                            >
                              {t.desc}
                            </p>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                )}

                {/* Step 3: Contact Info & Composed Mailto */}
                {freelanceStep === 3 && (
                  <div className="space-y-4">
                    <h3 className="text-lg font-bold">
                      Your contact info & brief
                    </h3>

                    <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                      <div>
                        <label className="mb-1 block text-xs font-medium">
                          Your Name
                        </label>
                        <input
                          type="text"
                          placeholder="Your name"
                          value={freelanceForm.clientName}
                          onChange={(e) =>
                            setFreelanceForm({
                              ...freelanceForm,
                              clientName: e.target.value
                            })
                          }
                          className={`w-full rounded-lg border px-3.5 py-2 text-sm focus:border-emerald-500 focus:outline-none ${
                            darkMode
                              ? 'border-zinc-800 bg-zinc-950 text-zinc-100'
                              : 'border-zinc-300 bg-white text-zinc-900'
                          }`}
                        />
                      </div>

                      <div>
                        <label className="mb-1 block text-xs font-medium">
                          Your Email
                        </label>
                        <input
                          type="email"
                          placeholder="you@example.com"
                          value={freelanceForm.clientEmail}
                          onChange={(e) =>
                            setFreelanceForm({
                              ...freelanceForm,
                              clientEmail: e.target.value
                            })
                          }
                          className={`w-full rounded-lg border px-3.5 py-2 text-sm focus:border-emerald-500 focus:outline-none ${
                            darkMode
                              ? 'border-zinc-800 bg-zinc-950 text-zinc-100'
                              : 'border-zinc-300 bg-white text-zinc-900'
                          }`}
                        />
                      </div>
                    </div>

                    <div>
                      <label className="mb-1 block text-xs font-medium">
                        Project Requirements
                      </label>
                      <textarea
                        rows={3}
                        placeholder="Share key features, tech preferences, or goals..."
                        value={freelanceForm.notes}
                        onChange={(e) =>
                          setFreelanceForm({
                            ...freelanceForm,
                            notes: e.target.value
                          })
                        }
                        className={`w-full rounded-lg border px-3.5 py-2 text-sm focus:border-emerald-500 focus:outline-none ${
                          darkMode
                            ? 'border-zinc-800 bg-zinc-950 text-zinc-100'
                            : 'border-zinc-300 bg-white text-zinc-900'
                        }`}
                      />
                    </div>

                    {/* Preview Box */}
                    <div
                      className={`rounded-xl border p-3.5 font-mono text-xs ${
                        darkMode
                          ? 'border-zinc-800 bg-zinc-950 text-zinc-300'
                          : 'border-zinc-200 bg-zinc-50 text-zinc-700'
                      }`}
                    >
                      <div className="mb-1 text-[11px] uppercase text-emerald-500">
                        Pre-Filled Email Summary
                      </div>
                      <div>• Project: {freelanceForm.projectType}</div>
                      <div>• Timeline: {freelanceForm.timeline}</div>
                      <div>• To: {PROFILE.email}</div>
                    </div>
                  </div>
                )}

                {/* Navigation Footer */}
                <div
                  className={`mt-6 flex items-center justify-between border-t pt-5 ${
                    darkMode ? 'border-zinc-800' : 'border-zinc-200'
                  }`}
                >
                  <button
                    onClick={() =>
                      setFreelanceStep(Math.max(1, freelanceStep - 1))
                    }
                    disabled={freelanceStep === 1}
                    className={`inline-flex items-center gap-1.5 rounded-lg border px-4 py-2 text-xs font-medium transition-colors disabled:opacity-40 ${
                      darkMode
                        ? 'border-zinc-800 bg-zinc-950 text-zinc-300 hover:bg-zinc-800'
                        : 'border-zinc-200 bg-zinc-50 text-zinc-700 hover:bg-zinc-100'
                    }`}
                  >
                    <ChevronLeft className="h-3.5 w-3.5" />
                    Back
                  </button>

                  {freelanceStep < 3 ? (
                    <button
                      onClick={() => setFreelanceStep(freelanceStep + 1)}
                      className="inline-flex items-center gap-1.5 rounded-lg bg-emerald-600 px-5 py-2 text-xs font-semibold text-white transition-colors hover:bg-emerald-500"
                    >
                      Next Step
                      <ChevronRight className="h-3.5 w-3.5" />
                    </button>
                  ) : (
                    <a
                      href={composeFreelanceMailto()}
                      className="inline-flex items-center gap-2 rounded-lg bg-emerald-600 px-5 py-2.5 text-xs font-semibold text-white shadow-sm transition-colors hover:bg-emerald-500"
                    >
                      <Mail className="h-3.5 w-3.5" />
                      Open Email Client & Send
                    </a>
                  )}
                </div>
              </div>
            )}
          </div>
        </section>
      </main>

      {/* =====================================================================
          FOOTER
      ===================================================================== */}
      <footer
        className={`border-t py-8 ${
          darkMode
            ? 'border-zinc-800/80 bg-[#09090B] text-zinc-500'
            : 'border-zinc-200 bg-white text-zinc-500'
        }`}
      >
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-4 text-xs sm:flex-row sm:px-6">
          <div>
            © {new Date().getFullYear()} {PROFILE.name} • {PROFILE.location}
          </div>
          <div className="flex flex-wrap items-center justify-center gap-5">
            <a
              href={`mailto:${PROFILE.email}`}
              className="transition-colors hover:text-emerald-500"
            >
              {PROFILE.email}
            </a>
            <a
              href={PROFILE.github}
              target="_blank"
              rel="noreferrer"
              className="transition-colors hover:text-emerald-500"
            >
              GitHub
            </a>
            <a
              href={PROFILE.linkedin}
              target="_blank"
              rel="noreferrer"
              className="transition-colors hover:text-emerald-500"
            >
              LinkedIn
            </a>
          </div>
        </div>
      </footer>

      {/* =====================================================================
          MODAL 1: PROJECT ARCHITECTURE & SCHEMA BREAKDOWN
      ===================================================================== */}
      {activeArchitectureProject && (
        <div
          onClick={() => setActiveArchitectureProject(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className={`max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl border p-6 shadow-2xl sm:p-7 ${
              darkMode
                ? 'border-zinc-800 bg-zinc-950 text-zinc-100'
                : 'border-zinc-200 bg-white text-zinc-900'
            }`}
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <span className="font-mono text-xs font-medium text-emerald-500">
                  {activeArchitectureProject.category} •{' '}
                  {activeArchitectureProject.badge}
                </span>
                <h3 className="mt-1 text-xl font-bold">
                  {activeArchitectureProject.title}
                </h3>
              </div>

              <button
                onClick={() => setActiveArchitectureProject(null)}
                className={`rounded-lg border p-1.5 transition-colors ${
                  darkMode
                    ? 'border-zinc-800 bg-zinc-900 text-zinc-400 hover:text-white'
                    : 'border-zinc-200 bg-zinc-100 text-zinc-600 hover:text-black'
                }`}
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <p
              className={`mt-3 text-sm leading-relaxed ${
                darkMode ? 'text-zinc-300' : 'text-zinc-600'
              }`}
            >
              {activeArchitectureProject.description}
            </p>

            {/* Key Engineering Highlight */}
            <div
              className={`mt-5 rounded-xl border p-4 ${
                darkMode
                  ? 'border-emerald-500/25 bg-emerald-500/[0.06]'
                  : 'border-emerald-600/25 bg-emerald-50'
              }`}
            >
              <div className="font-mono text-xs font-semibold uppercase tracking-wider text-emerald-500">
                Engineering Highlight
              </div>
              <p
                className={`mt-1 text-sm ${
                  darkMode ? 'text-zinc-200' : 'text-zinc-800'
                }`}
              >
                {activeArchitectureProject.engineeringHighlight}
              </p>
            </div>

            {/* Layered Architecture Flow */}
            <div className="mt-5">
              <h4 className="font-mono text-xs font-bold uppercase tracking-wider text-zinc-400">
                System Architecture & Data Flow
              </h4>
              <div className="mt-3 space-y-2.5">
                {activeArchitectureProject.architectureFlow.map((node, idx) => (
                  <div
                    key={node.layer}
                    className={`rounded-xl border p-3.5 ${
                      darkMode
                        ? 'border-zinc-800 bg-zinc-900/70'
                        : 'border-zinc-200 bg-zinc-50'
                    }`}
                  >
                    <div className="flex items-center gap-2 text-xs font-bold text-emerald-500">
                      <span className="font-mono">0{idx + 1}.</span>
                      <span>{node.layer}</span>
                    </div>
                    <p
                      className={`mt-1 text-xs leading-relaxed sm:text-sm ${
                        darkMode ? 'text-zinc-300' : 'text-zinc-700'
                      }`}
                    >
                      {node.detail}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Tech Stack */}
            <div className="mt-5 flex flex-wrap gap-1.5">
              {activeArchitectureProject.tech.map((t) => (
                <span
                  key={t}
                  className={`rounded-md border px-2.5 py-1 font-mono text-xs ${
                    darkMode
                      ? 'border-zinc-800 bg-zinc-900 text-zinc-300'
                      : 'border-zinc-200 bg-zinc-100 text-zinc-700'
                  }`}
                >
                  {t}
                </span>
              ))}
            </div>

            <div
              className={`mt-6 flex items-center justify-end gap-3 border-t pt-4 ${
                darkMode ? 'border-zinc-800' : 'border-zinc-200'
              }`}
            >
              <a
                href={activeArchitectureProject.repoUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-lg bg-emerald-600 px-4 py-2 text-xs font-semibold text-white hover:bg-emerald-500"
              >
                <Github className="h-4 w-4" />
                Open Repository on GitHub
              </a>
            </div>
          </div>
        </div>
      )}

      {/* =====================================================================
          MODAL 2: INTERACTIVE PRINTABLE RESUME MODAL (EXACT CV DATA)
      ===================================================================== */}
      {isResumeOpen && (
        <div
          onClick={() => setIsResumeOpen(false)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className={`max-h-[92vh] w-full max-w-3xl overflow-y-auto rounded-2xl border p-6 shadow-2xl sm:p-8 ${
              darkMode
                ? 'border-zinc-800 bg-zinc-950 text-zinc-100'
                : 'border-zinc-200 bg-white text-zinc-900'
            }`}
          >
            {/* CV Header */}
            <div
              className={`flex items-start justify-between gap-4 border-b pb-5 ${
                darkMode ? 'border-zinc-800' : 'border-zinc-200'
              }`}
            >
              <div>
                <h3 className="text-2xl font-bold tracking-tight">
                  {PROFILE.name}
                </h3>
                <p
                  className={`mt-1 text-xs leading-relaxed sm:text-sm ${
                    darkMode ? 'text-zinc-300' : 'text-zinc-600'
                  }`}
                >
                  {PROFILE.summary}
                </p>
                <div
                  className={`mt-2.5 flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-xs ${
                    darkMode ? 'text-zinc-400' : 'text-zinc-600'
                  }`}
                >
                  <span>{PROFILE.email}</span>
                  <span>•</span>
                  <span>{PROFILE.phoneRaw}</span>
                  <span>•</span>
                  <span>{PROFILE.location}</span>
                  <span>•</span>
                  <a
                    href={PROFILE.linkedin}
                    target="_blank"
                    rel="noreferrer"
                    className="text-emerald-500 hover:underline"
                  >
                    linkedin.com/in/vishal-govind-2991a7259
                  </a>
                  <span>•</span>
                  <a
                    href={PROFILE.github}
                    target="_blank"
                    rel="noreferrer"
                    className="text-emerald-500 hover:underline"
                  >
                    github.com/binancevishal
                  </a>
                </div>
              </div>

              <button
                onClick={() => setIsResumeOpen(false)}
                className={`rounded-lg border p-1.5 ${
                  darkMode
                    ? 'border-zinc-800 bg-zinc-900 text-zinc-400 hover:text-white'
                    : 'border-zinc-200 bg-zinc-100 text-zinc-600 hover:text-black'
                }`}
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* CV Body */}
            <div className="mt-5 space-y-5 text-xs sm:text-sm">
              {/* Education */}
              <div>
                <h4 className="font-mono text-xs font-bold uppercase tracking-wider text-emerald-500">
                  Education
                </h4>
                <div className="mt-1.5 flex flex-wrap items-baseline justify-between gap-2">
                  <span className="font-bold">
                    {PROFILE.education.institution}
                  </span>
                  <span className="font-mono text-xs text-zinc-400">
                    {PROFILE.education.period}
                  </span>
                </div>
                <p
                  className={darkMode ? 'text-zinc-300' : 'text-zinc-700'}
                >
                  {PROFILE.education.degree} — CGPA: {PROFILE.education.cgpa}
                </p>
              </div>

              {/* Skills */}
              <div>
                <h4 className="font-mono text-xs font-bold uppercase tracking-wider text-emerald-500">
                  Skills
                </h4>
                <div
                  className={`mt-1.5 space-y-1 leading-relaxed ${
                    darkMode ? 'text-zinc-300' : 'text-zinc-700'
                  }`}
                >
                  <p>
                    <strong>Programming Languages:</strong> C++, JavaScript, Python, HTML, CSS, SQL
                  </p>
                  <p>
                    <strong>Libraries and Tools:</strong> Git, React, MySQL, Supabase, SQL Server, WinForms
                  </p>
                  <p>
                    <strong>Core Strengths:</strong> Data Structures, DBMS, Critical Thinking, Problem Solving, Adaptability, Communication
                  </p>
                </div>
              </div>

              {/* Projects */}
              <div>
                <h4 className="font-mono text-xs font-bold uppercase tracking-wider text-emerald-500">
                  Projects
                </h4>
                <div
                  className={`mt-2 space-y-3 ${
                    darkMode ? 'text-zinc-300' : 'text-zinc-700'
                  }`}
                >
                  <div>
                    <div className="font-bold">
                      BiteKart (React, Supabase)
                    </div>
                    <p className="text-xs leading-relaxed">
                      Developed a full-stack ByteKart e-commerce platform featuring a responsive React frontend and a scalable Supabase database. Implemented secure user authentication, product catalog browsing with dynamic search filtering, and seamless cart and checkout management with admin inventory & order controls.
                    </p>
                  </div>

                  <div>
                    <div className="font-bold">
                      University Portal (C#, SQL Server, WinForms)
                    </div>
                    <p className="text-xs leading-relaxed">
                      Developed a full-stack University Portal desktop application using C# WinForms and SQL Server with student registration, course enrollment, timetable management, cafeteria management, role-based access control (students & faculty), and automated reporting.
                    </p>
                  </div>

                  <div>
                    <div className="font-bold">
                      Spell Checker (C++, DSA)
                    </div>
                    <p className="text-xs leading-relaxed">
                      Built a console-based C++ Hybrid Spell Checker pairing an Unordered Hash Set for instant word verification with a Trie for auto-suggestions, optimized with fixed-size arrays and custom ASCII case transformation without dynamic vectors or standard character libraries.
                    </p>
                  </div>
                </div>
              </div>

              {/* Achievements & Certifications */}
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div>
                  <h4 className="font-mono text-xs font-bold uppercase tracking-wider text-emerald-500">
                    Achievements
                  </h4>
                  <ul
                    className={`mt-1.5 space-y-1.5 text-xs ${
                      darkMode ? 'text-zinc-300' : 'text-zinc-700'
                    }`}
                  >
                    <li>
                      • Secured <strong>1st Place</strong> in the TeknoFest Competitive Programming Competition and received an official university shield.
                    </li>
                    <li>• Participated in IBA HACKFEST DATATHON.</li>
                  </ul>
                </div>

                <div>
                  <h4 className="font-mono text-xs font-bold uppercase tracking-wider text-emerald-500">
                    Certifications
                  </h4>
                  <ul
                    className={`mt-1.5 space-y-1 text-xs ${
                      darkMode ? 'text-zinc-300' : 'text-zinc-700'
                    }`}
                  >
                    {CERTIFICATIONS.map((c) => (
                      <li key={c.id}>
                        • {c.title} – {c.issuer} ({c.date})
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>

            {/* Modal Footer Actions */}
            <div
              className={`mt-6 flex flex-wrap items-center justify-between gap-3 border-t pt-4 ${
                darkMode ? 'border-zinc-800' : 'border-zinc-200'
              }`}
            >
              <button
                onClick={() => copyToClipboard(PROFILE.email, 'modal-email')}
                className={`inline-flex items-center gap-2 rounded-lg border px-4 py-2 text-xs font-semibold ${
                  darkMode
                    ? 'border-zinc-800 bg-zinc-900 text-zinc-200 hover:bg-zinc-800'
                    : 'border-zinc-200 bg-zinc-100 text-zinc-800 hover:bg-zinc-200'
                }`}
              >
                {copiedField === 'modal-email' ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-emerald-500" />
                    Copied {PROFILE.email}
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5" />
                    Copy Email
                  </>
                )}
              </button>

              <button
                onClick={() => window.print()}
                className="inline-flex items-center gap-2 rounded-lg bg-emerald-600 px-4 py-2 text-xs font-semibold text-white hover:bg-emerald-500"
              >
                <Printer className="h-3.5 w-3.5" />
                Print / Save PDF
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}