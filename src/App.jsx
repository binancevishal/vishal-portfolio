import React, { useState, useEffect, useRef, useCallback, useMemo } from 'react';
import {
  Terminal,
  Code2,
  Cpu,
  Database,
  Layers,
  ExternalLink,
  Mail,
  Phone,
  MapPin,
  Award,
  CheckCircle2,
  Copy,
  Check,
  Sparkles,
  ChevronRight,
  FolderGit2,
  Server,
  Shield,
  X,
  Send,
  User,
  GraduationCap,
  Command,
  ArrowUpRight,
  FileText,
  Printer,
  Activity,
  Monitor,
  LayoutTemplate,
  Palette,
  Search,
  Minus,
  Maximize2,
  Minimize2,
  Trophy,
  HardDrive,
  Network,
  Globe,
  Play,
  RefreshCw,
  FolderOpen,
  Lock
} from 'lucide-react';

// Clean inline brand icons for GitHub and LinkedIn
const GithubIcon = ({ className = 'h-4 w-4' }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
    <path
      fillRule="evenodd"
      clipRule="evenodd"
      d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"
    />
  </svg>
);

const LinkedinIcon = ({ className = 'h-4 w-4' }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
    <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
  </svg>
);

// Verified Identity & Portfolio Constants
const IDENTITY = {
  name: 'Vishal',
  role: 'BSCS Undergraduate • Full-Stack & Systems Engineer',
  university: 'Mohammad Ali Jinnah University (MAJU), Karachi',
  batch: '2024–2028',
  studentId: 'FA24-BSCS-0289',
  cgpa: '3.32',
  email: 'vishaldevnani2@gmail.com',
  phone: '+92 336-1266536',
  github: 'https://github.com/binancevishal',
  linkedin: 'https://www.linkedin.com/in/vishal-govind-2991a7259',
  liveUrl: 'https://binancevishal.github.io/vishal-portfolio/'
};

// Three Switchable Wallpaper Themes
const WALLPAPERS = {
  ocean: {
    id: 'ocean',
    name: 'Deep Ocean Glass',
    shortName: 'Deep Ocean',
    isLight: false,
    bgClass: 'bg-gradient-to-br from-[#050a14] via-[#071120] to-[#091526] text-slate-100',
    menuBar: 'bg-[#071120]/75 border-white/10 text-slate-100',
    winBg: 'bg-[#0a1628]/80 border-white/15 shadow-2xl shadow-black/50 text-slate-100',
    winActiveBorder: 'ring-1 ring-emerald-400/50 border-emerald-400/40',
    winHeader: 'bg-white/[0.04] border-white/10',
    cardBg: 'bg-white/[0.04] border-white/10 hover:border-emerald-400/40',
    muted: 'text-slate-400',
    accentText: 'text-emerald-400',
    accentBg: 'bg-emerald-500/15 text-emerald-300 border-emerald-500/30',
    accentBtn: 'bg-emerald-500 hover:bg-emerald-400 text-slate-950',
    dockBg: 'bg-[#071120]/70 border-white/15 shadow-2xl shadow-black/60',
    inputBg: 'bg-[#050a14]/80 border-white/15 text-slate-100 placeholder-slate-500'
  },
  blueprint: {
    id: 'blueprint',
    name: 'Architectural Blueprint',
    shortName: 'Blueprint',
    isLight: false,
    bgClass: 'bg-[#071a33] text-cyan-50',
    menuBar: 'bg-[#051428]/85 border-cyan-400/25 text-cyan-50',
    winBg: 'bg-[#081f3d]/85 border-cyan-400/30 shadow-2xl shadow-[#020a15]/70 text-cyan-50',
    winActiveBorder: 'ring-1 ring-cyan-300/70 border-cyan-300/60',
    winHeader: 'bg-cyan-400/[0.06] border-cyan-400/20',
    cardBg: 'bg-cyan-400/[0.04] border-cyan-400/20 hover:border-cyan-300/60',
    muted: 'text-cyan-200/70',
    accentText: 'text-cyan-300',
    accentBg: 'bg-cyan-400/15 text-cyan-200 border-cyan-400/40',
    accentBtn: 'bg-cyan-400 hover:bg-cyan-300 text-slate-950',
    dockBg: 'bg-[#051428]/80 border-cyan-400/30 shadow-2xl shadow-black/60',
    inputBg: 'bg-[#041021]/90 border-cyan-400/30 text-cyan-50 placeholder-cyan-400/40'
  },
  daylight: {
    id: 'daylight',
    name: 'Studio Daylight',
    shortName: 'Daylight',
    isLight: true,
    bgClass: 'bg-gradient-to-br from-[#eef2f6] via-[#e6eef7] to-[#dce6f1] text-slate-900',
    menuBar: 'bg-white/75 border-slate-900/10 text-slate-900',
    winBg: 'bg-white/82 border-white/80 shadow-2xl shadow-slate-400/35 text-slate-900',
    winActiveBorder: 'ring-1 ring-indigo-500/45 border-indigo-400/50',
    winHeader: 'bg-slate-900/[0.04] border-slate-900/10',
    cardBg: 'bg-white/75 border-slate-900/10 hover:border-indigo-500/40 shadow-sm',
    muted: 'text-slate-600',
    accentText: 'text-indigo-600',
    accentBg: 'bg-indigo-500/10 text-indigo-700 border-indigo-500/25',
    accentBtn: 'bg-indigo-600 hover:bg-indigo-500 text-white',
    dockBg: 'bg-white/70 border-white/80 shadow-xl shadow-slate-400/40',
    inputBg: 'bg-white border-slate-300 text-slate-900 placeholder-slate-400'
  }
};

const STORY_CHAPTERS = [
  {
    id: 'foundation',
    year: '2024–Present',
    label: 'Chapter 01',
    title: 'Foundation at MAJU',
    subtitle: 'BSCS (CGPA 3.32) • Core Computer Science & Digital Logic',
    narrative:
      'Building deep intuition for how software executes close to the metal—from memory management in C++ and relational algebra in SQL to Linux kernel namespaces and digital hardware circuits.',
    points: [
      'Core coursework across DSA, DBMS, Operating Systems & Software Engineering',
      'Designed and simulated an 8-bit Arithmetic Logic Unit (ALU) in NI Multisim',
      'Engineered zero-overhead C++ dictionary engines using fixed-size arrays'
    ]
  },
  {
    id: 'arena',
    year: '2025–2026',
    label: 'Chapter 02',
    title: 'Competitive Arena',
    subtitle: '1st Place TeknoFest Champion & IBA Hackfest Competitor',
    narrative:
      'Tested algorithmic speed and problem-solving precision under strict competition clocks. Awarded 1st Place and an Official University Shield in TeknoFest C++ Competitive Programming.',
    points: [
      '1st Place & Official University Shield — TeknoFest Competitive Programming',
      'Competed in IBA Hackfest x Datathon 2.0 (Team Bugs) under tight deadlines',
      'Mastered Tries, Hash Sets, Graphs, Dynamic Programming & Big-O optimization'
    ]
  },
  {
    id: 'production',
    year: '2026–Future',
    label: 'Chapter 03',
    title: 'Production Engineering',
    subtitle: 'Full-Stack Platforms, ERPs & Containerized CI/CD',
    narrative:
      'Bridging database integrity with modern interfaces and automated DevOps pipelines. Shipping React/Supabase apps, C# SQL Server ERPs, and multi-stage Docker deployments on Ubuntu Linux.',
    points: [
      'Built BiteKart full-stack storefront with JWT auth & PostgreSQL RLS',
      'Engineered University Portal ERP with student/faculty RBAC & reporting',
      'Containerized Vite + Nginx Alpine (~29.5MB) with GitHub Actions CI/CD'
    ]
  }
];

const PROJECTS = [
  {
    id: 'bitekart',
    title: 'BiteKart — Full-Stack E-Commerce Platform',
    category: 'Full-Stack Web',
    tech: 'React • Supabase • PostgreSQL RLS',
    badge: 'RLS Protected • Live Search',
    summary:
      'Responsive full-stack storefront with secure user authentication, dynamic catalog search filtering, persistent cart checkout, and role-protected admin inventory controls.',
    architecture: [
      'React SPA frontend managing optimistic cart state and debounced catalog filtering',
      'Supabase Auth JWT sessions enforced by PostgreSQL Row-Level Security (RLS) policies',
      'Normalized relational schema tracking products, orders, users, and inventory stock'
    ],
    flow: [
      { label: 'React SPA', sub: 'UI & Cart', color: '#10b981' },
      { label: 'Supabase', sub: 'Auth & RLS', color: '#38bdf8' },
      { label: 'PostgreSQL', sub: 'Orders DB', color: '#6366f1' }
    ],
    github: 'https://github.com/binancevishal'
  },
  {
    id: 'uni-portal',
    title: 'University Portal — Academic & Campus ERP',
    category: 'Desktop & DBMS',
    tech: 'C# .NET WinForms • MS SQL Server',
    badge: 'Student & Faculty RBAC',
    summary:
      'Desktop ERP handling student registration, course enrollment, personalized timetables, marks tracking, cafeteria wallet transactions, and automated reporting.',
    architecture: [
      'Modular C# WinForms dashboard routing views cleanly by Student and Faculty roles',
      'Parameterized ADO.NET data access layer eliminating SQL injection risks',
      '3NF Microsoft SQL Server database ensuring strict ACID transactional integrity'
    ],
    flow: [
      { label: 'WinForms', sub: 'Role Views', color: '#6366f1' },
      { label: 'ADO.NET', sub: 'Safe Queries', color: '#38bdf8' },
      { label: 'SQL Server', sub: '3NF ACID', color: '#10b981' }
    ],
    github: 'https://github.com/binancevishal/University-Portal'
  },
  {
    id: 'spell-checker',
    title: 'Hybrid Spell Checker & Auto-Suggestion Engine',
    category: 'Algorithms & C++',
    tech: 'C++ • Hash Set + 26-Way Trie',
    badge: 'O(1) Lookup • Zero std::vector',
    summary:
      'Console dictionary engine pairing an Unordered Hash Set for instant O(1) word checks with a 26-way fixed-array Trie and custom ASCII case folding with zero dynamic vector overhead.',
    architecture: [
      'Branchless custom ASCII offset case folding without standard character libraries',
      'Unordered Hash Set validates exact dictionary matches in O(1) average time',
      'Fixed 26-way array Trie traverses prefix suggestions with zero std::vector overhead'
    ],
    flow: [
      { label: 'ASCII Input', sub: 'Case Fold', color: '#38bdf8' },
      { label: 'Hash / Trie', sub: 'O(1) + 26-Way', color: '#f59e0b' },
      { label: 'Suggestions', sub: 'Zero Vector', color: '#10b981' }
    ],
    github: 'https://github.com/binancevishal'
  },
  {
    id: 'docker-cicd',
    title: 'Containerized Portfolio & CI/CD Pipeline',
    category: 'Systems & DevOps',
    tech: 'Ubuntu • Docker • Nginx • Actions',
    badge: 'Multi-Stage • ~29.5MB',
    summary:
      'Multi-stage Docker build (node:20-alpine → nginx:alpine ~29.5MB content) running on Ubuntu Linux with PID/Net namespaces, cgroups, and automated GitHub Actions deployment.',
    architecture: [
      'Stage 1 (node:20-alpine) compiles Vite + React bundle into static minified dist/ files',
      'Stage 2 (nginx:alpine) serves assets inside isolated PID/Net namespaces and cgroups',
      'GitHub Actions CI/CD workflow builds and deploys automatically to GitHub Pages'
    ],
    flow: [
      { label: 'Git Push', sub: 'Main Branch', color: '#a855f7' },
      { label: 'GH Actions', sub: 'CI/CD Build', color: '#38bdf8' },
      { label: 'Nginx Alpine', sub: 'Port 8080:80', color: '#10b981' }
    ],
    github: 'https://github.com/binancevishal/vishal-portfolio'
  },
  {
    id: 'alu-8bit',
    title: '8-Bit Arithmetic Logic Unit (ALU) Simulation',
    category: 'Systems & DevOps',
    tech: 'NI Multisim • 7483 / 7486 / 74153',
    badge: '8-Bit Bus • TTL ICs',
    summary:
      'Hardware circuit simulation of an 8-bit ALU supporting binary addition, two’s complement subtraction, bitwise XOR/AND, and opcode multiplexing using 74-series TTL ICs.',
    architecture: [
      'Cascaded 7483 4-bit binary full adders handle 8-bit parallel arithmetic & carry out',
      '7486 Quad XOR gates implement conditional two’s complement subtraction and logic',
      '74153 Dual 4-to-1 multiplexers route selected ALU operations to the output bus'
    ],
    flow: [
      { label: '8-Bit Bus', sub: 'A & B Inputs', color: '#6366f1' },
      { label: '7483 / 7486', sub: 'Adder + XOR', color: '#38bdf8' },
      { label: '74153 MUX', sub: 'Opcode Out', color: '#10b981' }
    ],
    github: 'https://github.com/binancevishal'
  }
];

const SKILLS_DATA = {
  'Languages & Core CS': [
    { name: 'C++ (DSA, Tries, Hash Sets)', level: 92 },
    { name: 'SQL (T-SQL, PostgreSQL, MySQL)', level: 90 },
    { name: 'JavaScript (ES6+)', level: 88 },
    { name: 'C# (.NET WinForms)', level: 86 },
    { name: 'Python', level: 85 }
  ],
  'Web, Desktop & DBMS': [
    { name: 'React & Tailwind CSS', level: 90 },
    { name: 'MS SQL Server & 3NF Schemas', level: 89 },
    { name: 'Supabase & PostgreSQL RLS', level: 87 },
    { name: 'REST APIs & JWT Auth', level: 85 }
  ],
  'Linux, Docker & DevOps': [
    { name: 'Git, GitHub & Actions CI/CD', level: 91 },
    { name: 'Docker & Multi-Stage Builds', level: 88 },
    { name: 'Ubuntu Linux & Bash Shell', level: 86 },
    { name: 'Nginx & Kernel Isolation', level: 84 }
  ]
};

const CERTIFICATIONS = [
  {
    title: 'Python for Data Science, AI & Development',
    issuer: 'IBM',
    date: 'Aug 2026',
    focus: ['Python Data Structures', 'NumPy & Pandas', 'REST APIs', 'Jupyter'],
    desc: 'Hands-on training in Python data structures, functional programming, NumPy/Pandas workflows, and foundational AI development.'
  },
  {
    title: 'Getting Started with Git and GitHub',
    issuer: 'IBM',
    date: 'Jul 2026',
    focus: ['Distributed VCS', 'Branching', 'Pull Requests', 'Git CLI'],
    desc: 'Mastered terminal-driven Git operations, repository management, branching strategies, and collaborative pull-request workflows.'
  },
  {
    title: 'Introduction to DevOps',
    issuer: 'IBM',
    date: 'Jul 2026',
    focus: ['CI/CD Pipelines', 'Agile Culture', 'Automation', 'Containers'],
    desc: 'Covered continuous integration, continuous delivery, automated deployment pipelines, and cloud-native engineering practices.'
  },
  {
    title: 'Modern Database Systems',
    issuer: 'Saylor University',
    date: 'Jun 2026',
    focus: ['Relational Algebra', '3NF Normalization', 'ACID', 'Indexing'],
    desc: 'Comprehensive relational database engineering covering ER modeling, normalization, transaction control, and query optimization.'
  },
  {
    title: 'Competitive Programming',
    issuer: 'MAJU',
    date: 'Feb 2026',
    focus: ['C++ Optimization', 'Trees & Hashing', 'DP', 'Time Complexity'],
    desc: 'Recognized with 1st Place & Official University Shield for algorithmic accuracy and execution speed under strict time limits.'
  }
];

const APP_META = [
  { id: 'about', title: 'Welcome — Vishal', shortTitle: 'About & Story', icon: Sparkles, color: 'from-emerald-500 to-teal-400' },
  { id: 'projects', title: 'Featured Projects', shortTitle: 'Projects', icon: FolderGit2, color: 'from-indigo-500 to-violet-500' },
  { id: 'terminal', title: 'vishal@ubuntu:~/vishal-portfolio', shortTitle: 'Terminal', icon: Terminal, color: 'from-slate-700 to-slate-900' },
  { id: 'telemetry', title: 'Docker & OS Telemetry', shortTitle: 'Telemetry', icon: Activity, color: 'from-cyan-500 to-blue-500' },
  { id: 'skills', title: 'Skills & Certifications', shortTitle: 'Skills & Certs', icon: Award, color: 'from-amber-500 to-orange-500' },
  { id: 'resume', title: 'Resume — Vishal (PDF)', shortTitle: 'Resume', icon: FileText, color: 'from-rose-500 to-pink-500' },
  { id: 'contact', title: 'Contact & Dispatch', shortTitle: 'Contact', icon: Mail, color: 'from-sky-500 to-indigo-500' }
];

// Graceful Avatar with automatic fallback to gradient "V" monogram
const AvatarBadge = ({ className = 'h-12 w-12 rounded-2xl', textSize = 'text-xl' }) => {
  const [failed, setFailed] = useState(false);

  if (!failed) {
    return (
      <img
        src="./profile.jpg"
        alt="Vishal"
        onError={() => setFailed(true)}
        className={`${className} object-cover`}
      />
    );
  }
  return (
    <div
      className={`${className} bg-gradient-to-br from-emerald-500 via-cyan-500 to-indigo-600 flex items-center justify-center font-extrabold text-white select-none shadow-inner`}
    >
      <span className={textSize}>V</span>
    </div>
  );
};

// Animated SVG Architecture Data-Flow Diagram
const ArchitectureFlowSVG = ({ flow, isLight }) => (
  <div
    className={`rounded-xl border p-3 ${
      isLight ? 'bg-slate-50 border-slate-200' : 'bg-black/30 border-white/10'
    }`}
  >
    <div className="text-[10px] font-mono uppercase tracking-widest opacity-70 mb-2 flex items-center gap-1.5">
      <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-ping" />
      Animated Architecture Flow
    </div>
    <svg viewBox="0 0 540 104" className="w-full h-auto" role="img" aria-label="Architecture data flow">
      <defs>
        <linearGradient id="vFlow1" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor={flow[0].color} />
          <stop offset="100%" stopColor={flow[1].color} />
        </linearGradient>
        <linearGradient id="vFlow2" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor={flow[1].color} />
          <stop offset="100%" stopColor={flow[2].color} />
        </linearGradient>
      </defs>
      <path d="M 148 52 C 175 24, 185 24, 206 52" fill="none" stroke="url(#vFlow1)" strokeWidth="2.5" strokeDasharray="5 4" />
      <path d="M 334 52 C 358 80, 368 80, 392 52" fill="none" stroke="url(#vFlow2)" strokeWidth="2.5" strokeDasharray="5 4" />

      <circle r="4" fill={flow[0].color}>
        <animateMotion dur="1.8s" repeatCount="indefinite" path="M 148 52 C 175 24, 185 24, 206 52" />
      </circle>
      <circle r="4" fill={flow[1].color}>
        <animateMotion dur="1.8s" repeatCount="indefinite" path="M 334 52 C 358 80, 368 80, 392 52" />
      </circle>

      {flow.map((node, i) => {
        const x = i === 0 ? 12 : i === 1 ? 204 : 396;
        return (
          <g key={node.label} transform={`translate(${x}, 20)`}>
            <rect
              width="132"
              height="64"
              rx="12"
              fill={isLight ? '#ffffff' : '#0b1628'}
              stroke={node.color}
              strokeWidth="1.5"
            />
            <circle cx="16" cy="22" r="3.5" fill={node.color} />
            <text
              x="26"
              y="26"
              fontSize="11.5"
              fontWeight="700"
              fill={isLight ? '#0f172a' : '#f1f5f9'}
              fontFamily="system-ui, sans-serif"
            >
              {node.label}
            </text>
            <text
              x="14"
              y="46"
              fontSize="10"
              fill={isLight ? '#475569' : '#94a3b8'}
              fontFamily="monospace"
            >
              {node.sub}
            </text>
          </g>
        );
      })}
    </svg>
  </div>
);

// Mini Sparkline Chart for Cgroups Telemetry
const SparklineChart = ({ data, color, max = 100, height = 56 }) => {
  const points = useMemo(() => {
    const w = 240;
    return data
      .map((val, idx) => {
        const x = (idx / Math.max(data.length - 1, 1)) * w;
        const y = height - Math.min(val / max, 1) * (height - 8) - 4;
        return `${x},${y}`;
      })
      .join(' ');
  }, [data, max, height]);

  return (
    <svg viewBox={`0 0 240 ${height}`} className="w-full h-14 overflow-visible">
      <polyline
        fill="none"
        stroke={color}
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        points={points}
      />
      <polygon
        fill={color}
        fillOpacity="0.14"
        points={`0,${height} ${points} 240,${height}`}
      />
    </svg>
  );
};

// Initial balanced desktop layout
const getInitialWindows = () => ({
  about: {
    id: 'about',
    open: true,
    minimized: false,
    maximized: false,
    x: 112,
    y: 58,
    w: 500,
    h: 410,
    z: 12
  },
  terminal: {
    id: 'terminal',
    open: true,
    minimized: false,
    maximized: false,
    x: 632,
    y: 58,
    w: 520,
    h: 310,
    z: 11
  },
  telemetry: {
    id: 'telemetry',
    open: true,
    minimized: false,
    maximized: false,
    x: 632,
    y: 388,
    w: 520,
    h: 270,
    z: 10
  },
  projects: {
    id: 'projects',
    open: false,
    minimized: false,
    maximized: false,
    x: 180,
    y: 78,
    w: 760,
    h: 500,
    z: 9
  },
  skills: {
    id: 'skills',
    open: false,
    minimized: false,
    maximized: false,
    x: 220,
    y: 92,
    w: 680,
    h: 460,
    z: 8
  },
  resume: {
    id: 'resume',
    open: false,
    minimized: false,
    maximized: false,
    x: 250,
    y: 70,
    w: 660,
    h: 510,
    z: 7
  },
  contact: {
    id: 'contact',
    open: false,
    minimized: false,
    maximized: false,
    x: 280,
    y: 110,
    w: 560,
    h: 440,
    z: 6
  }
});

export default function App() {
  const [wallpaperKey, setWallpaperKey] = useState('ocean');
  const [viewMode, setViewMode] = useState('desktop'); // 'desktop' | 'editorial'
  const [singleWindowMode, setSingleWindowMode] = useState(true); // DEFAULT: strictly one window open at a time
  const [windows, setWindows] = useState(() => {
    const base = getInitialWindows();
    // In default Single-Window mode, start cleanly with only 'about' open & centered
    return {
      ...base,
      about: { ...base.about, open: true, minimized: false, maximized: false, x: 210, y: 66, w: 680, h: 480, z: 20 },
      terminal: { ...base.terminal, open: false, minimized: false },
      telemetry: { ...base.telemetry, open: false, minimized: false }
    };
  });
  const [activeWinId, setActiveWinId] = useState('about');
  const [topZ, setTopZ] = useState(25);
  const [isMobile, setIsMobile] = useState(
    typeof window !== 'undefined' ? window.innerWidth < 768 : false
  );

  // Command Palette state
  const [paletteOpen, setPaletteOpen] = useState(false);
  const [paletteQuery, setPaletteQuery] = useState('');

  // Clock & Toast
  const [pktTime, setPktTime] = useState('');
  const [toast, setToast] = useState('');
  const [copiedKey, setCopiedKey] = useState('');

  // App-specific states
  const [activeChapter, setActiveChapter] = useState('foundation');
  const [projectFilter, setProjectFilter] = useState('All');
  const [selectedProject, setSelectedProject] = useState(null);
  const [telemetryTab, setTelemetryTab] = useState('overview');
  const [skillTab, setSkillTab] = useState('Languages & Core CS');
  const [expandedCert, setExpandedCert] = useState(null);

  // Contact form
  const [msgName, setMsgName] = useState('');
  const [msgBody, setMsgBody] = useState('');
  const [msgSent, setMsgSent] = useState(false);

  // Terminal state
  const [termInput, setTermInput] = useState('');
  const [cmdHistory, setCmdHistory] = useState([]);
  const [histCursor, setHistCursor] = useState(-1);
  const [termLines, setTermLines] = useState([
    { type: 'sys', text: 'VishalOS 26 • Ubuntu 24.04 LTS • Docker Engine v29.1.3' },
    { type: 'cmd', text: 'whoami' },
    { type: 'out', text: 'Vishal | BSCS @ MAJU (CGPA 3.32) | 1st Place TeknoFest CP Champion' },
    { type: 'hint', text: "Type 'help', 'neofetch', 'docker ps', 'docker stats', or click a quick pill below." }
  ]);
  const termEndRef = useRef(null);

  // Live Telemetry Simulated Jitter (based on verified portfolio-container baseline)
  const [cpuSeries, setCpuSeries] = useState([0.02, 0.04, 0.01, 0.03, 0.02, 0.05, 0.02, 0.03, 0.01, 0.02, 0.04, 0.02]);
  const [memSeries, setMemSeries] = useState([8.11, 8.13, 8.14, 8.15, 8.14, 8.16, 8.14, 8.15, 8.145, 8.14, 8.15, 8.145]);
  const [netRx, setNetRx] = useState(6.95);
  const [netTx, setNetTx] = useState(2.61);

  const wp = WALLPAPERS[wallpaperKey];

  // Viewport tracking
  useEffect(() => {
    const onResize = () => setIsMobile(window.innerWidth < 768);
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);

  // Live Asia/Karachi Clock
  useEffect(() => {
    const tick = () => {
      try {
        const now = new Date().toLocaleTimeString('en-US', {
          timeZone: 'Asia/Karachi',
          hour: '2-digit',
          minute: '2-digit',
          second: '2-digit'
        });
        setPktTime(`${now} PKT`);
      } catch {
        setPktTime('Karachi, PKT');
      }
    };
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, []);

  // Subtle live container telemetry jitter
  useEffect(() => {
    const id = setInterval(() => {
      setCpuSeries((prev) => [...prev.slice(1), Number((Math.random() * 0.06).toFixed(2))]);
      setMemSeries((prev) => [...prev.slice(1), Number((8.12 + Math.random() * 0.06).toFixed(3))]);
      setNetRx((prev) => Number((prev + Math.random() * 0.04).toFixed(2)));
      setNetTx((prev) => Number((prev + Math.random() * 0.02).toFixed(2)));
    }, 2400);
    return () => clearInterval(id);
  }, []);

  // Keyboard shortcuts: Ctrl+K / Cmd+K and Escape
  useEffect(() => {
    const onKeyDown = (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setPaletteOpen((p) => !p);
      } else if (e.key === 'Escape') {
        setPaletteOpen(false);
        setSelectedProject(null);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  // Auto-scroll terminal output
  useEffect(() => {
    termEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [termLines]);

  const showToast = useCallback((text) => {
    setToast(text);
    setTimeout(() => setToast(''), 2500);
  }, []);

  const copyValue = useCallback(
    (value, label) => {
      try {
        navigator.clipboard?.writeText(value);
      } catch {
        // Ignore clipboard errors in restricted frames
      }
      setCopiedKey(label);
      showToast(`${label} copied to clipboard`);
      setTimeout(() => setCopiedKey(''), 1800);
    },
    [showToast]
  );

  // Window Management
  const focusWindow = useCallback((id) => {
    setTopZ((prevZ) => {
      const nextZ = prevZ + 1;
      setWindows((prev) => ({
        ...prev,
        [id]: { ...prev[id], z: nextZ }
      }));
      return nextZ;
    });
    setActiveWinId(id);
  }, []);

  const openWindow = useCallback((id) => {
    setViewMode('desktop');
    setTopZ((prevZ) => {
      const nextZ = prevZ + 1;
      setWindows((prev) => {
        const target = prev[id];
        if (singleWindowMode) {
          // If clicking the icon of the already-open active app: toggle closed (or restore if minimized)
          if (target.open && !target.minimized && activeWinId === id) {
            return {
              ...prev,
              [id]: { ...target, open: false, minimized: false, maximized: false }
            };
          }
          // Close ALL other windows immediately and cleanly center the newly clicked app
          const nextState = {};
          const vw = typeof window !== 'undefined' ? window.innerWidth : 1280;
          const vh = typeof window !== 'undefined' ? window.innerHeight : 760;
          Object.keys(prev).forEach((key) => {
            if (key === id) {
              const winW = Math.min(prev[key].w || 680, vw - 140);
              const winH = Math.min(prev[key].h || 480, vh - 146);
              const centerX = Math.max(104, Math.round((vw - winW) / 2));
              const centerY = Math.max(54, Math.round((vh - winH - 28) / 2));
              nextState[key] = {
                ...prev[key],
                open: true,
                minimized: false,
                maximized: false,
                x: centerX,
                y: centerY,
                w: winW,
                h: winH,
                z: nextZ
              };
            } else {
              nextState[key] = {
                ...prev[key],
                open: false,
                minimized: false,
                maximized: false
              };
            }
          });
          return nextState;
        }

        // Multi-window stacking mode (only when user explicitly toggles 'Multi')
        return {
          ...prev,
          [id]: { ...target, open: true, minimized: false, z: nextZ }
        };
      });
      return nextZ;
    });
    setActiveWinId((prevActive) =>
      singleWindowMode && prevActive === id && windows[id]?.open && !windows[id]?.minimized
        ? null
        : id
    );
  }, [singleWindowMode, activeWinId, windows]);

  const closeWindow = useCallback((id) => {
    setWindows((prev) => ({
      ...prev,
      [id]: { ...prev[id], open: false, minimized: false, maximized: false }
    }));
    setActiveWinId((prev) => (prev === id ? null : prev));
  }, []);

  const minimizeWindow = useCallback((id) => {
    setWindows((prev) => ({
      ...prev,
      [id]: { ...prev[id], minimized: true }
    }));
  }, []);

  const toggleMaximize = useCallback((id) => {
    setWindows((prev) => ({
      ...prev,
      [id]: { ...prev[id], maximized: !prev[id].maximized }
    }));
    focusWindow(id);
  }, [focusWindow]);

  // Smooth Dragging (Mouse & Touch) with Bounds Clamping
  const dragStateRef = useRef(null);

  const startDrag = (id, clientX, clientY) => {
    if (isMobile) return;
    const win = windows[id];
    if (!win || win.maximized) return;
    focusWindow(id);
    dragStateRef.current = {
      id,
      offsetX: clientX - win.x,
      offsetY: clientY - win.y
    };
  };

  useEffect(() => {
    const onMove = (e) => {
      const drag = dragStateRef.current;
      if (!drag) return;
      const clientX = e.touches ? e.touches[0].clientX : e.clientX;
      const clientY = e.touches ? e.touches[0].clientY : e.clientY;
      const maxX = Math.max(window.innerWidth - 200, 120);
      const maxY = Math.max(window.innerHeight - 140, 120);
      const nextX = Math.min(Math.max(clientX - drag.offsetX, 0), maxX);
      const nextY = Math.min(Math.max(clientY - drag.offsetY, 44), maxY);
      setWindows((prev) => ({
        ...prev,
        [drag.id]: { ...prev[drag.id], x: nextX, y: nextY }
      }));
    };
    const onUp = () => {
      dragStateRef.current = null;
    };
    window.addEventListener('mousemove', onMove);
    window.addEventListener('mouseup', onUp);
    window.addEventListener('touchmove', onMove, { passive: true });
    window.addEventListener('touchend', onUp);
    return () => {
      window.removeEventListener('mousemove', onMove);
      window.removeEventListener('mouseup', onUp);
      window.removeEventListener('touchmove', onMove);
      window.removeEventListener('touchend', onUp);
    };
  }, []);

  // Wallpaper Cycle
  const cycleWallpaper = () => {
    const order = ['ocean', 'blueprint', 'daylight'];
    const next = order[(order.indexOf(wallpaperKey) + 1) % order.length];
    setWallpaperKey(next);
    showToast(`Wallpaper switched to ${WALLPAPERS[next].name}`);
  };

  // Terminal Command Execution
  const runCommand = useCallback((raw) => {
    const cmd = raw.trim();
    if (!cmd) return;
    const lc = cmd.toLowerCase();

    setCmdHistory((prev) => [cmd, ...prev]);
    setHistCursor(-1);
    setTermInput('');

    if (lc === 'clear') {
      setTermLines([]);
      return;
    }

    let out = '';
    switch (lc) {
      case 'help':
        out =
          'Available commands:\n' +
          '  whoami         Identity & academic standing\n' +
          '  neofetch       System, OS & Docker overview\n' +
          '  ls projects    List all 5 engineering builds\n' +
          '  docker ps      Show running portfolio-container\n' +
          '  docker stats   Live cgroup CPU/RAM/IO snapshot\n' +
          '  ps aux         Host PID namespace nginx processes\n' +
          '  ls -la         Host vs OverlayFS permissions\n' +
          '  ss -tulpn      Listening port mapping sockets\n' +
          '  cat story      Engineering journey narrative\n' +
          '  skills         Core stack & DevOps tools\n' +
          '  contact        Direct email, phone & links\n' +
          '  clear          Clear terminal output';
        break;
      case 'whoami':
        out = 'Vishal | BSCS @ MAJU (CGPA 3.32) | 1st Place TeknoFest CP Champion | Karachi, Pakistan';
        break;
      case 'neofetch':
        out =
          '   __     ___     _           _  ___  ____  \n' +
          '   \\ \\   / (_)___| |__   __ _| |/ _ \\/ ___| \n' +
          '    \\ \\ / /| / __| \'_ \\ / _` | | | | \\___ \\ \n' +
          '     \\ V / | \\__ \\ | | | (_| | | |_| |___) |\n' +
          '      \\_/  |_|___/_| |_|\\__,_|_|\\___/|____/ \n' +
          '  OS:      VishalOS 26 (Ubuntu 24.04 LTS)\n' +
          '  Kernel:  Linux 6.x • PID/Net Namespaces\n' +
          '  Runtime: Docker Engine v29.1.3 (nginx:alpine)\n' +
          '  Stack:   C++, React, SQL Server, Supabase, CI/CD\n' +
          '  Award:   1st Place TeknoFest Official Shield';
        break;
      case 'ls projects':
        out =
          '1. BiteKart                 (React / Supabase / PostgreSQL RLS)\n' +
          '2. University-Portal-ERP    (C# WinForms / MS SQL Server RBAC)\n' +
          '3. Hybrid-Spell-Checker     (C++ / Hash Set + 26-Way Trie)\n' +
          '4. Docker-CI-CD-Portfolio   (Ubuntu / Multi-Stage Alpine / Actions)\n' +
          '5. 8-Bit-ALU-Simulation     (NI Multisim / 7483, 7486, 74153)';
        break;
      case 'docker ps':
        out =
          'CONTAINER ID   IMAGE                 COMMAND                 STATUS    PORTS                                       NAMES\n' +
          '5a7daf28ae44   vishal-portfolio:v1   "/docker-entrypoint…"   Up        0.0.0.0:8080->80/tcp, [::]:8080->80/tcp   portfolio-container';
        break;
      case 'docker stats':
        out =
          'CONTAINER ID   NAME                  CPU %   MEM USAGE / LIMIT     MEM %   NET I/O          BLOCK I/O\n' +
          `5a7daf28ae44   portfolio-container   0.00%   ${memSeries[memSeries.length - 1]}MiB / 3.761GiB   0.21%   ${netRx}kB/${netTx}kB   10.6MB/12.3kB`;
        break;
      case 'ps aux':
        out =
          'USER       PID  PPID  CMD\n' +
          'root      1258  1235  nginx: master process nginx -g daemon off;\n' +
          'nginx     1357  1258  nginx: worker process\n' +
          'nginx     1358  1258  nginx: worker process\n' +
          'nginx     1359  1258  nginx: worker process\n' +
          'nginx     1360  1258  nginx: worker process\n' +
          'nginx     1361–1364   nginx: worker processes (PID namespace isolated)';
        break;
      case 'ls -la':
        out =
          '[Host] vishal@Ubuntu:~/vishal-portfolio  (owner: vishal:vishal)\n' +
          '  drwxr-xr-x  .git   .github   src   public   Dockerfile   package.json\n\n' +
          '[Container] /usr/share/nginx/html  (OverlayFS • owner: root:root)\n' +
          '  -rw-r--r--  index.html   50x.html   assets/   profile.jpg';
        break;
      case 'ss -tulpn':
        out =
          'Netid  State   Local Address:Port   Peer Address:Port\n' +
          'tcp    LISTEN  0.0.0.0:8080         0.0.0.0:*   (docker-proxy -> 172.17.0.2:80)\n' +
          'tcp    LISTEN  [::]:8080            [::]:*      (iptables NAT bridge)';
        break;
      case 'cat story':
        out =
          'BSCS @ MAJU (2024–2028, CGPA 3.32). Won 1st Place & Official University Shield at\n' +
          'TeknoFest C++ CP, competed in IBA Hackfest x Datathon 2.0, and now shipping full-stack\n' +
          'platforms (BiteKart), SQL Server ERPs, and multi-stage Docker CI/CD pipelines.';
        break;
      case 'skills':
        out =
          'Languages: C++ (92%), SQL (90%), JS (88%), C# (86%), Python (85%)\n' +
          'Full-Stack: React, Tailwind, Supabase RLS, MS SQL Server, WinForms\n' +
          'DevOps/OS: Ubuntu Linux, Docker, Nginx, Git, GitHub Actions CI/CD';
        break;
      case 'contact':
        out =
          `Email:    ${IDENTITY.email}\n` +
          `Phone:    ${IDENTITY.phone}\n` +
          `GitHub:   ${IDENTITY.github}\n` +
          `LinkedIn: ${IDENTITY.linkedin}`;
        break;
      default:
        out = `bash: ${cmd}: command not found. Type 'help' to see available commands.`;
    }

    setTermLines((prev) => [...prev, { type: 'cmd', text: cmd }, { type: 'out', text: out }]);
  }, [memSeries, netRx, netTx]);

  const handleTermKeyDown = (e) => {
    if (e.key === 'ArrowUp') {
      e.preventDefault();
      if (cmdHistory.length === 0) return;
      const next = Math.min(histCursor + 1, cmdHistory.length - 1);
      setHistCursor(next);
      setTermInput(cmdHistory[next]);
    } else if (e.key === 'ArrowDown') {
      e.preventDefault();
      if (histCursor <= 0) {
        setHistCursor(-1);
        setTermInput('');
      } else {
        const next = histCursor - 1;
        setHistCursor(next);
        setTermInput(cmdHistory[next]);
      }
    }
  };

  // Filtered Projects
  const filteredProjects = useMemo(() => {
    if (projectFilter === 'All') return PROJECTS;
    return PROJECTS.filter((p) => p.category === projectFilter);
  }, [projectFilter]);

  // Command Palette Actions
  const paletteActions = useMemo(
    () => [
      ...APP_META.map((a) => ({
        id: `open-${a.id}`,
        group: 'Open Application',
        label: `Open ${a.shortTitle}`,
        icon: a.icon,
        action: () => {
          openWindow(a.id);
          setPaletteOpen(false);
        }
      })),
      {
        id: 'mode-toggle',
        group: 'Workspace',
        label: viewMode === 'desktop' ? 'Switch to Editorial Scroll View' : 'Switch to Desktop OS Mode',
        icon: viewMode === 'desktop' ? LayoutTemplate : Monitor,
        action: () => {
          setViewMode((m) => (m === 'desktop' ? 'editorial' : 'desktop'));
          setPaletteOpen(false);
        }
      },
      {
        id: 'wp-ocean',
        group: 'Wallpapers',
        label: 'Wallpaper: Deep Ocean Glass',
        icon: Palette,
        action: () => {
          setWallpaperKey('ocean');
          setPaletteOpen(false);
        }
      },
      {
        id: 'wp-blueprint',
        group: 'Wallpapers',
        label: 'Wallpaper: Architectural Blueprint',
        icon: Palette,
        action: () => {
          setWallpaperKey('blueprint');
          setPaletteOpen(false);
        }
      },
      {
        id: 'wp-daylight',
        group: 'Wallpapers',
        label: 'Wallpaper: Studio Daylight',
        icon: Palette,
        action: () => {
          setWallpaperKey('daylight');
          setPaletteOpen(false);
        }
      },
      {
        id: 'cmd-neofetch',
        group: 'Terminal Presets',
        label: 'Run `neofetch` in Terminal',
        icon: Terminal,
        action: () => {
          openWindow('terminal');
          runCommand('neofetch');
          setPaletteOpen(false);
        }
      },
      {
        id: 'cmd-docker',
        group: 'Terminal Presets',
        label: 'Run `docker ps` in Terminal',
        icon: Server,
        action: () => {
          openWindow('terminal');
          runCommand('docker ps');
          setPaletteOpen(false);
        }
      },
      {
        id: 'copy-email',
        group: 'Quick Contact',
        label: `Copy Email (${IDENTITY.email})`,
        icon: Copy,
        action: () => {
          copyValue(IDENTITY.email, 'Email');
          setPaletteOpen(false);
        }
      },
      {
        id: 'copy-phone',
        group: 'Quick Contact',
        label: `Copy Phone (${IDENTITY.phone})`,
        icon: Phone,
        action: () => {
          copyValue(IDENTITY.phone, 'Phone');
          setPaletteOpen(false);
        }
      }
    ],
    [openWindow, viewMode, runCommand, copyValue]
  );

  const filteredActions = useMemo(() => {
    const q = paletteQuery.trim().toLowerCase();
    if (!q) return paletteActions;
    return paletteActions.filter(
      (a) => a.label.toLowerCase().includes(q) || a.group.toLowerCase().includes(q)
    );
  }, [paletteActions, paletteQuery]);

  // Shared App Content Renderers (used in both OS Windows & Editorial Mode)
  const renderAboutContent = (compact = false) => {
    const chapter = STORY_CHAPTERS.find((c) => c.id === activeChapter) || STORY_CHAPTERS[0];
    return (
      <div className="space-y-4">
        <div className="flex flex-wrap items-center gap-4">
          <div className="relative shrink-0">
            <AvatarBadge className={`${compact ? 'h-16 w-16' : 'h-20 w-20'} rounded-2xl ring-2 ring-emerald-400/50`} textSize="text-3xl" />
            <span className="absolute -bottom-1 -right-1 h-4 w-4 rounded-full bg-emerald-400 border-2 border-[#091526]" title="Available" />
          </div>
          <div className="min-w-0 flex-1 space-y-1">
            <div className="flex flex-wrap items-center gap-2">
              <h2 className="text-xl font-extrabold tracking-tight">{IDENTITY.name}</h2>
              <span className={`text-[10px] font-mono px-2 py-0.5 rounded-full border ${wp.accentBg}`}>
                BSCS • CGPA {IDENTITY.cgpa}
              </span>
            </div>
            <p className={`text-xs ${wp.muted}`}>{IDENTITY.university} ({IDENTITY.batch})</p>
            <div className="flex flex-wrap items-center gap-1.5 pt-1">
              <span className="inline-flex items-center gap-1 text-[10px] font-mono px-2 py-0.5 rounded-md bg-amber-500/15 text-amber-500 border border-amber-500/30">
                <Trophy className="h-3 w-3" /> 1st Place TeknoFest Shield
              </span>
              <span className={`inline-flex items-center gap-1 text-[10px] font-mono px-2 py-0.5 rounded-md border ${wp.cardBg}`}>
                <MapPin className="h-3 w-3" /> Karachi, PK
              </span>
            </div>
          </div>
        </div>

        {/* Story Chapter Switcher */}
        <div className="flex flex-wrap gap-1.5">
          {STORY_CHAPTERS.map((c) => (
            <button
              key={c.id}
              onClick={() => setActiveChapter(c.id)}
              className={`px-2.5 py-1 rounded-lg text-[11px] font-mono font-semibold border transition-all cursor-pointer ${
                activeChapter === c.id ? wp.accentBtn + ' border-transparent' : wp.cardBg
              }`}
            >
              {c.label}: {c.title.split(' ')[0]}
            </button>
          ))}
        </div>

        <div className={`p-3.5 rounded-xl border space-y-2 ${wp.cardBg}`}>
          <div className="flex items-center justify-between text-[11px] font-mono">
            <span className={wp.accentText}>{chapter.subtitle}</span>
            <span className={wp.muted}>{chapter.year}</span>
          </div>
          <p className="text-xs leading-relaxed opacity-90">{chapter.narrative}</p>
          <ul className="space-y-1 pt-1">
            {chapter.points.map((pt, i) => (
              <li key={i} className="text-[11px] flex items-start gap-2">
                <CheckCircle2 className={`h-3.5 w-3.5 shrink-0 mt-0.5 ${wp.accentText}`} />
                <span>{pt}</span>
              </li>
            ))}
          </ul>
        </div>

        {compact && (
          <div className="flex flex-wrap gap-2 pt-1">
            <button onClick={() => openWindow('projects')} className={`px-3 py-1.5 rounded-lg text-xs font-semibold flex items-center gap-1.5 cursor-pointer ${wp.accentBtn}`}>
              <FolderGit2 className="h-3.5 w-3.5" /> Projects
            </button>
            <button onClick={() => openWindow('terminal')} className={`px-3 py-1.5 rounded-lg text-xs font-semibold border flex items-center gap-1.5 cursor-pointer ${wp.cardBg}`}>
              <Terminal className="h-3.5 w-3.5" /> Terminal
            </button>
            <button onClick={() => openWindow('resume')} className={`px-3 py-1.5 rounded-lg text-xs font-semibold border flex items-center gap-1.5 cursor-pointer ${wp.cardBg}`}>
              <FileText className="h-3.5 w-3.5" /> Resume
            </button>
          </div>
        )}
      </div>
    );
  };

  const renderTerminalContent = () => (
    <div className="flex flex-col h-full min-h-[240px] bg-[#050a14] text-slate-200 rounded-xl border border-white/10 overflow-hidden font-mono text-xs">
      <div className="flex-1 overflow-y-auto p-3 space-y-1.5">
        {termLines.map((line, i) => (
          <div key={i} className="leading-relaxed">
            {line.type === 'sys' && <div className="text-slate-500">{line.text}</div>}
            {line.type === 'hint' && <div className="text-cyan-400/90 italic">{line.text}</div>}
            {line.type === 'cmd' && (
              <div className="text-emerald-400">
                <span className="text-slate-500">vishal@ubuntu:~/vishal-portfolio$ </span>
                {line.text}
              </div>
            )}
            {line.type === 'out' && (
              <pre className="whitespace-pre-wrap text-slate-300 pl-2 border-l border-slate-700 font-mono text-[11px]">
                {line.text}
              </pre>
            )}
          </div>
        ))}
        <div ref={termEndRef} />
      </div>

      {/* Quick Command Pills */}
      <div className="px-2.5 py-1.5 bg-[#091220] border-t border-white/10 flex flex-wrap gap-1">
        {['neofetch', 'docker ps', 'docker stats', 'ps aux', 'ls projects', 'ss -tulpn', 'clear'].map((c) => (
          <button
            key={c}
            onClick={() => runCommand(c)}
            className="px-2 py-0.5 rounded text-[10px] bg-white/5 hover:bg-emerald-500/20 text-slate-300 hover:text-emerald-300 border border-white/10 transition-colors cursor-pointer"
          >
            {c}
          </button>
        ))}
      </div>

      <form
        onSubmit={(e) => {
          e.preventDefault();
          runCommand(termInput);
        }}
        className="px-3 py-2 bg-[#04080f] border-t border-white/10 flex items-center gap-2"
      >
        <span className="text-emerald-400 font-bold">$</span>
        <input
          type="text"
          value={termInput}
          onChange={(e) => setTermInput(e.target.value)}
          onKeyDown={handleTermKeyDown}
          placeholder="Type a command (help, neofetch, docker ps)..."
          className="w-full bg-transparent text-slate-100 placeholder-slate-600 focus:outline-none text-xs"
        />
      </form>
    </div>
  );

  const renderTelemetryContent = () => (
    <div className="space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap gap-1">
          {[
            { id: 'overview', label: 'Overview' },
            { id: 'processes', label: 'PID Tree' },
            { id: 'cgroups', label: 'Cgroups' },
            { id: 'overlay', label: 'OverlayFS' },
            { id: 'network', label: 'Network' }
          ].map((t) => (
            <button
              key={t.id}
              onClick={() => setTelemetryTab(t.id)}
              className={`px-2 py-1 rounded-md text-[10px] font-mono font-semibold border transition-colors cursor-pointer ${
                telemetryTab === t.id ? wp.accentBtn + ' border-transparent' : wp.cardBg
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>
        <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-emerald-500/15 text-emerald-400 border border-emerald-500/30 flex items-center gap-1">
          <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" />
          Simulated baseline
        </span>
      </div>

      {telemetryTab === 'overview' && (
        <div className="grid grid-cols-2 gap-2.5">
          <div className={`p-3 rounded-xl border ${wp.cardBg}`}>
            <div className={`text-[10px] font-mono ${wp.muted}`}>CPU % (portfolio-container)</div>
            <div className={`text-lg font-extrabold font-mono ${wp.accentText}`}>
              {cpuSeries[cpuSeries.length - 1].toFixed(2)}%
            </div>
            <SparklineChart data={cpuSeries} color="#10b981" max={0.12} height={42} />
          </div>
          <div className={`p-3 rounded-xl border ${wp.cardBg}`}>
            <div className={`text-[10px] font-mono ${wp.muted}`}>MEM USAGE / 3.761 GiB</div>
            <div className="text-lg font-extrabold font-mono text-cyan-400">
              {memSeries[memSeries.length - 1].toFixed(3)} MiB
            </div>
            <SparklineChart data={memSeries} color="#22d3ee" max={12} height={42} />
          </div>
          <div className={`p-2.5 rounded-xl border col-span-2 flex items-center justify-between text-[11px] font-mono ${wp.cardBg}`}>
            <span>NET I/O: {netRx}kB / {netTx}kB</span>
            <span className={wp.muted}>BLOCK: 10.6MB / 12.3kB</span>
            <span className={wp.accentText}>0.0.0.0:8080→80</span>
          </div>
        </div>
      )}

      {telemetryTab === 'processes' && (
        <div className={`p-3 rounded-xl border font-mono text-[11px] space-y-1 ${wp.cardBg}`}>
          <div className={wp.accentText}>PID Namespace Isolation (Host ↔ Container)</div>
          <div>root      PID 1258  nginx: master process (container PID 1)</div>
          <div className={wp.muted}>├── nginx PID 1357  worker process</div>
          <div className={wp.muted}>├── nginx PID 1358  worker process</div>
          <div className={wp.muted}>└── nginx PID 1359–1364  worker pool (6 workers)</div>
        </div>
      )}

      {telemetryTab === 'cgroups' && (
        <div className={`p-3 rounded-xl border space-y-2 text-[11px] font-mono ${wp.cardBg}`}>
          <div className={wp.accentText}>/sys/fs/cgroup/cgroup.controllers</div>
          <div className="flex flex-wrap gap-1.5">
            {['cpuset', 'cpu', 'io', 'memory', 'hugetlb', 'pids', 'rdma'].map((c) => (
              <span key={c} className={`px-2 py-0.5 rounded border ${wp.accentBg}`}>{c}</span>
            ))}
          </div>
          <p className={`font-sans text-[11px] ${wp.muted}`}>
            Hardware limits prevent portfolio-container from monopolizing host RAM or CPU cycles.
          </p>
        </div>
      )}

      {telemetryTab === 'overlay' && (
        <div className={`p-3 rounded-xl border font-mono text-[11px] space-y-1.5 ${wp.cardBg}`}>
          <div className={wp.accentText}>Host vs Container OverlayFS Ownership</div>
          <div>Host: ~/vishal-portfolio → <span className="text-amber-400">vishal:vishal</span> (644/755)</div>
          <div>Container: /usr/share/nginx/html → <span className="text-cyan-400">root:root</span> (RO serve)</div>
        </div>
      )}

      {telemetryTab === 'network' && (
        <div className={`p-3 rounded-xl border font-mono text-[11px] space-y-1.5 ${wp.cardBg}`}>
          <div className={wp.accentText}>Virtual Bridge & NAT Forwarding</div>
          <div>Bridge Interface: docker0 (172.17.0.2/16)</div>
          <div>Host Socket: 0.0.0.0:8080 & [::]:8080 (LISTEN)</div>
          <div className={wp.muted}>Forwarded via docker-proxy & iptables to port 80/tcp</div>
        </div>
      )}
    </div>
  );

  const renderProjectsContent = () => (
    <div className="space-y-4">
      <div className="flex flex-wrap gap-1.5">
        {['All', 'Full-Stack Web', 'Desktop & DBMS', 'Algorithms & C++', 'Systems & DevOps'].map((cat) => (
          <button
            key={cat}
            onClick={() => setProjectFilter(cat)}
            className={`px-2.5 py-1 rounded-lg text-[11px] font-semibold border transition-all cursor-pointer ${
              projectFilter === cat ? wp.accentBtn + ' border-transparent' : wp.cardBg
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {selectedProject ? (
        <div className={`p-4 rounded-xl border space-y-3 ${wp.cardBg}`}>
          <div className="flex items-start justify-between gap-2">
            <div>
              <span className={`text-[10px] font-mono ${wp.accentText}`}>{selectedProject.category}</span>
              <h3 className="text-base font-bold">{selectedProject.title}</h3>
            </div>
            <button onClick={() => setSelectedProject(null)} className={`px-2.5 py-1 rounded-lg text-[11px] border cursor-pointer ${wp.cardBg}`}>
              ← Back
            </button>
          </div>
          <p className={`text-xs leading-relaxed ${wp.muted}`}>{selectedProject.summary}</p>
          <ArchitectureFlowSVG flow={selectedProject.flow} isLight={wp.isLight} />
          <div className="space-y-1.5">
            {selectedProject.architecture.map((line, i) => (
              <div key={i} className="text-xs flex items-start gap-2">
                <ChevronRight className={`h-3.5 w-3.5 shrink-0 mt-0.5 ${wp.accentText}`} />
                <span>{line}</span>
              </div>
            ))}
          </div>
          <a
            href={selectedProject.github}
            target="_blank"
            rel="noreferrer"
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold ${wp.accentBtn}`}
          >
            View on GitHub <ExternalLink className="h-3.5 w-3.5" />
          </a>
        </div>
      ) : (
        <div className="grid sm:grid-cols-2 gap-3">
          {filteredProjects.map((p) => (
            <div key={p.id} className={`p-3.5 rounded-xl border flex flex-col justify-between gap-3 transition-all ${wp.cardBg}`}>
              <div className="space-y-1.5">
                <div className="flex items-center justify-between text-[10px] font-mono">
                  <span className={`px-1.5 py-0.5 rounded border ${wp.accentBg}`}>{p.category}</span>
                  <span className={wp.muted}>{p.badge}</span>
                </div>
                <h4 className="font-bold text-sm">{p.title}</h4>
                <p className={`text-[11px] font-mono ${wp.accentText}`}>{p.tech}</p>
                <p className={`text-xs line-clamp-3 ${wp.muted}`}>{p.summary}</p>
              </div>
              <div className="flex items-center justify-between pt-2 border-t border-current/10">
                <button
                  onClick={() => setSelectedProject(p)}
                  className={`text-xs font-semibold flex items-center gap-1 cursor-pointer ${wp.accentText}`}
                >
                  <Layers className="h-3.5 w-3.5" /> Architecture
                </button>
                <a href={p.github} target="_blank" rel="noreferrer" className={`text-xs font-mono flex items-center gap-1 ${wp.muted} hover:opacity-100`}>
                  GitHub <ArrowUpRight className="h-3 w-3" />
                </a>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );

  const renderSkillsContent = () => (
    <div className="space-y-4">
      <div className="flex flex-wrap gap-1.5">
        {Object.keys(SKILLS_DATA).map((tab) => (
          <button
            key={tab}
            onClick={() => setSkillTab(tab)}
            className={`px-2.5 py-1 rounded-lg text-[11px] font-semibold border cursor-pointer ${
              skillTab === tab ? wp.accentBtn + ' border-transparent' : wp.cardBg
            }`}
          >
            {tab}
          </button>
        ))}
      </div>

      <div className={`p-3.5 rounded-xl border space-y-2.5 ${wp.cardBg}`}>
        {SKILLS_DATA[skillTab].map((s) => (
          <div key={s.name} className="space-y-1">
            <div className="flex justify-between text-xs font-medium">
              <span>{s.name}</span>
              <span className={`font-mono ${wp.accentText}`}>{s.level}%</span>
            </div>
            <div className={`h-2 rounded-full overflow-hidden ${wp.isLight ? 'bg-slate-200' : 'bg-white/10'}`}>
              <div
                className="h-full rounded-full bg-gradient-to-r from-emerald-500 via-cyan-400 to-indigo-500 transition-all duration-700"
                style={{ width: `${s.level}%` }}
              />
            </div>
          </div>
        ))}
      </div>

      <div className="space-y-2">
        <div className="text-[11px] font-mono uppercase tracking-wider opacity-75">Verified Certifications (5)</div>
        <div className="grid sm:grid-cols-2 gap-2">
          {CERTIFICATIONS.map((cert) => {
            const isOpen = expandedCert === cert.title;
            return (
              <button
                key={cert.title}
                onClick={() => setExpandedCert(isOpen ? null : cert.title)}
                className={`text-left p-3 rounded-xl border transition-all cursor-pointer ${wp.cardBg}`}
              >
                <div className="flex items-center justify-between text-[10px] font-mono">
                  <span className={`px-1.5 py-0.5 rounded ${wp.accentBg}`}>{cert.issuer}</span>
                  <span className={wp.muted}>{cert.date}</span>
                </div>
                <div className="text-xs font-bold mt-1.5">{cert.title}</div>
                {isOpen && (
                  <div className={`mt-2 pt-2 border-t border-current/10 text-[11px] space-y-1.5 ${wp.muted}`}>
                    <p>{cert.desc}</p>
                    <div className="flex flex-wrap gap-1">
                      {cert.focus.map((f) => (
                        <span key={f} className={`px-1.5 py-0.5 rounded text-[10px] font-mono ${wp.accentBg}`}>{f}</span>
                      ))}
                    </div>
                  </div>
                )}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );

  const renderResumeContent = () => (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-current/10">
        <div>
          <h3 className="text-xl font-extrabold">{IDENTITY.name}</h3>
          <p className={`text-[11px] font-mono ${wp.accentText}`}>
            {IDENTITY.email} • {IDENTITY.phone} • Karachi, PK
          </p>
        </div>
        <button
          onClick={() => window.print()}
          className={`px-3 py-1.5 rounded-lg text-xs font-semibold flex items-center gap-1.5 cursor-pointer ${wp.accentBtn}`}
        >
          <Printer className="h-3.5 w-3.5" /> Print / Save PDF
        </button>
      </div>

      <div className="space-y-3 text-xs">
        <div>
          <div className={`font-mono uppercase text-[10px] font-bold mb-1 ${wp.accentText}`}>Education</div>
          <div className="font-bold">{IDENTITY.university}</div>
          <div className={wp.muted}>BSCS ({IDENTITY.batch}) • CGPA: {IDENTITY.cgpa} • 1st Place TeknoFest CP Shield</div>
        </div>
        <div>
          <div className={`font-mono uppercase text-[10px] font-bold mb-1 ${wp.accentText}`}>Technical Stack</div>
          <div className={wp.muted}>C++, JavaScript, Python, C# WinForms, React, Tailwind CSS, Supabase, PostgreSQL RLS, MS SQL Server, Ubuntu Linux, Docker, Nginx, Git & GitHub Actions CI/CD.</div>
        </div>
        <div>
          <div className={`font-mono uppercase text-[10px] font-bold mb-1 ${wp.accentText}`}>Key Projects</div>
          <ul className={`list-disc pl-4 space-y-1 ${wp.muted}`}>
            <li><strong>BiteKart:</strong> Full-stack React & Supabase e-commerce app with JWT auth & PostgreSQL RLS.</li>
            <li><strong>University Portal ERP:</strong> C# WinForms & MS SQL Server desktop system with student/faculty RBAC.</li>
            <li><strong>Hybrid Spell Checker:</strong> C++ Hash Set + 26-way fixed-array Trie, zero std::vector overhead.</li>
            <li><strong>Containerized Portfolio CI/CD:</strong> Multi-stage Node-to-Nginx Alpine Docker build on GitHub Pages.</li>
          </ul>
        </div>
      </div>
    </div>
  );

  const renderContactContent = () => (
    <div className="space-y-3">
      <div className={`p-3 rounded-xl border flex items-center justify-between gap-2 ${wp.cardBg}`}>
        <div className="min-w-0">
          <div className={`text-[10px] font-mono ${wp.muted}`}>Email Address</div>
          <div className="text-xs font-mono font-bold truncate">{IDENTITY.email}</div>
        </div>
        <button
          onClick={() => copyValue(IDENTITY.email, 'Email')}
          className={`px-2.5 py-1.5 rounded-lg text-[11px] font-semibold flex items-center gap-1 cursor-pointer shrink-0 ${wp.accentBtn}`}
        >
          {copiedKey === 'Email' ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
          {copiedKey === 'Email' ? 'Copied' : 'Copy'}
        </button>
      </div>

      <div className={`p-3 rounded-xl border flex items-center justify-between gap-2 ${wp.cardBg}`}>
        <div className="min-w-0">
          <div className={`text-[10px] font-mono ${wp.muted}`}>Phone / WhatsApp</div>
          <div className="text-xs font-mono font-bold truncate">{IDENTITY.phone}</div>
        </div>
        <button
          onClick={() => copyValue(IDENTITY.phone, 'Phone')}
          className={`px-2.5 py-1.5 rounded-lg text-[11px] font-semibold flex items-center gap-1 cursor-pointer shrink-0 ${wp.accentBtn}`}
        >
          {copiedKey === 'Phone' ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
          {copiedKey === 'Phone' ? 'Copied' : 'Copy'}
        </button>
      </div>

      <div className="grid grid-cols-2 gap-2">
        <a href={IDENTITY.github} target="_blank" rel="noreferrer" className={`p-2.5 rounded-xl border flex items-center justify-between text-xs font-semibold ${wp.cardBg}`}>
          <span className="flex items-center gap-1.5"><GithubIcon className="h-4 w-4" /> GitHub</span>
          <ArrowUpRight className="h-3.5 w-3.5 opacity-60" />
        </a>
        <a href={IDENTITY.linkedin} target="_blank" rel="noreferrer" className={`p-2.5 rounded-xl border flex items-center justify-between text-xs font-semibold ${wp.cardBg}`}>
          <span className="flex items-center gap-1.5"><LinkedinIcon className="h-4 w-4" /> LinkedIn</span>
          <ArrowUpRight className="h-3.5 w-3.5 opacity-60" />
        </a>
      </div>

      <form
        onSubmit={(e) => {
          e.preventDefault();
          if (!msgName.trim() || !msgBody.trim()) return;
          setMsgSent(true);
          showToast('Note dispatched! Reach out directly via email.');
          setTimeout(() => {
            setMsgSent(false);
            setMsgName('');
            setMsgBody('');
          }, 2600);
        }}
        className="space-y-2 pt-1"
      >
        <input
          type="text"
          required
          value={msgName}
          onChange={(e) => setMsgName(e.target.value)}
          placeholder="Your Name or Organization"
          className={`w-full px-3 py-2 rounded-xl border text-xs focus:outline-none ${wp.inputBg}`}
        />
        <textarea
          rows={2}
          required
          value={msgBody}
          onChange={(e) => setMsgBody(e.target.value)}
          placeholder="Quick note about an internship or project..."
          className={`w-full px-3 py-2 rounded-xl border text-xs focus:outline-none resize-none ${wp.inputBg}`}
        />
        <button type="submit" className={`w-full py-2 rounded-xl text-xs font-semibold flex items-center justify-center gap-1.5 cursor-pointer ${wp.accentBtn}`}>
          {msgSent ? <Check className="h-3.5 w-3.5" /> : <Send className="h-3.5 w-3.5" />}
          {msgSent ? 'Note Prepared!' : 'Send Quick Note'}
        </button>
      </form>
    </div>
  );

  const renderAppById = (id) => {
    switch (id) {
      case 'about': return renderAboutContent(true);
      case 'projects': return renderProjectsContent();
      case 'terminal': return renderTerminalContent();
      case 'telemetry': return renderTelemetryContent();
      case 'skills': return renderSkillsContent();
      case 'resume': return renderResumeContent();
      case 'contact': return renderContactContent();
      default: return null;
    }
  };

  return (
    <div className={`min-h-screen relative transition-colors duration-500 ${wp.bgClass} ${viewMode === 'desktop' && !isMobile ? 'h-screen overflow-hidden' : 'overflow-x-hidden'}`}>
      {/* Custom Styles & Wallpapers */}
      <style>{`
        @keyframes osWinOpen {
          0% { opacity: 0; transform: scale(0.95) translateY(8px); }
          100% { opacity: 1; transform: scale(1) translateY(0); }
        }
        @keyframes auroraSlow {
          0%, 100% { transform: translate(0, 0) scale(1); }
          50% { transform: translate(36px, -28px) scale(1.08); }
        }
        .os-win-enter { animation: osWinOpen 0.24s cubic-bezier(0.16, 1, 0.3, 1) forwards; }
        .os-aurora { animation: auroraSlow 14s ease-in-out infinite; }
        .blueprint-grid {
          background-size: 36px 36px;
          background-image:
            linear-gradient(to right, rgba(34, 211, 238, 0.14) 1px, transparent 1px),
            linear-gradient(to bottom, rgba(34, 211, 238, 0.14) 1px, transparent 1px);
        }
        .ocean-dots {
          background-size: 24px 24px;
          background-image: radial-gradient(rgba(148, 163, 184, 0.14) 1px, transparent 1px);
        }
      `}</style>

      {/* Wallpaper Background Layers */}
      <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
        {wallpaperKey === 'ocean' && (
          <>
            <div className="absolute inset-0 ocean-dots" />
            <div className="os-aurora absolute -top-32 -left-32 h-[460px] w-[460px] rounded-full bg-emerald-500/20 blur-[120px]" />
            <div className="os-aurora absolute bottom-0 -right-24 h-[440px] w-[440px] rounded-full bg-indigo-500/20 blur-[120px]" />
            <div className="os-aurora absolute top-[40%] left-[40%] h-[360px] w-[360px] rounded-full bg-cyan-500/12 blur-[110px]" />
          </>
        )}
        {wallpaperKey === 'blueprint' && (
          <>
            <div className="absolute inset-0 blueprint-grid" />
            <div className="absolute top-16 left-8 text-[10px] font-mono text-cyan-300/40 select-none">
              SYS_GRID // 24.8607° N, 67.0011° E
            </div>
            <div className="absolute bottom-20 right-8 text-[10px] font-mono text-cyan-300/40 select-none">
              DOCKER_NET: 172.17.0.2/16 • PORT 8080:80
            </div>
          </>
        )}
        {wallpaperKey === 'daylight' && (
          <>
            <div className="os-aurora absolute -top-24 -left-24 h-[420px] w-[420px] rounded-full bg-sky-300/40 blur-[100px]" />
            <div className="os-aurora absolute bottom-0 -right-24 h-[420px] w-[420px] rounded-full bg-indigo-300/35 blur-[100px]" />
            <div className="os-aurora absolute top-[35%] left-[45%] h-[320px] w-[320px] rounded-full bg-emerald-200/35 blur-[90px]" />
          </>
        )}
      </div>

      {/* TOP MENU BAR */}
      <header className={`fixed top-0 left-0 right-0 z-50 h-11 px-3 sm:px-4 border-b backdrop-blur-2xl flex items-center justify-between gap-2 ${wp.menuBar}`}>
        {/* Left: Logo pill + Quick buttons */}
        <div className="flex items-center gap-2 sm:gap-3 min-w-0">
          <button
            onClick={() => openWindow('about')}
            className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-xs font-bold border cursor-pointer shrink-0 ${wp.accentBg}`}
          >
            <Monitor className="h-3.5 w-3.5" />
            <span>VishalOS 26</span>
          </button>

          <div className="hidden lg:flex items-center gap-1 text-[11px] font-medium">
            {[
              { id: 'about', label: 'About' },
              { id: 'projects', label: 'Projects' },
              { id: 'terminal', label: 'Terminal' },
              { id: 'telemetry', label: 'Telemetry' }
            ].map((item) => (
              <button
                key={item.id}
                onClick={() => openWindow(item.id)}
                className={`px-2 py-1 rounded-md transition-colors cursor-pointer ${
                  activeWinId === item.id && viewMode === 'desktop'
                    ? 'bg-current/10 font-semibold'
                    : 'opacity-75 hover:opacity-100'
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>
        </div>

        {/* Right: Single/Multi Toggle, Ctrl+K, Wallpaper Switcher, PKT Clock */}
        <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
          <button
            onClick={() => {
              setSingleWindowMode((prev) => {
                const next = !prev;
                if (next && activeWinId) {
                  // Collapse to only the active window when switching back to Single mode
                  setWindows((ws) => {
                    const updated = {};
                    Object.keys(ws).forEach((k) => {
                      updated[k] = k === activeWinId ? ws[k] : { ...ws[k], open: false, minimized: false };
                    });
                    return updated;
                  });
                }
                showToast(next ? 'Single-Window Mode ON (auto-closes previous)' : 'Multi-Window Stacking ON');
                return next;
              });
            }}
            className={`hidden sm:inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-[10px] font-mono font-semibold border transition-all cursor-pointer ${
              singleWindowMode ? wp.accentBg : wp.cardBg
            }`}
            title="Toggle Single-Window Auto-Switch vs Multi-Window Stacking"
          >
            <span>{singleWindowMode ? 'Single' : 'Multi'}</span>
          </button>

          <button
            onClick={() => setPaletteOpen(true)}
            className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-[11px] font-mono border cursor-pointer ${wp.cardBg}`}
            title="Open Command Palette (Ctrl+K)"
          >
            <Search className="h-3 w-3" />
            <span className="hidden sm:inline">Ctrl+K</span>
          </button>

          <button
            onClick={cycleWallpaper}
            className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-[11px] font-medium border cursor-pointer ${wp.cardBg}`}
            title="Cycle Wallpaper"
          >
            <Palette className={`h-3.5 w-3.5 ${wp.accentText}`} />
            <span className="hidden md:inline">{wp.shortName}</span>
          </button>

          <span className="hidden sm:inline-flex items-center gap-1.5 text-[11px] font-mono px-2 py-1">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" />
            {pktTime}
          </span>
        </div>
      </header>

      {/* DESKTOP OS MODE */}
      {viewMode === 'desktop' ? (
        <div className={`relative z-10 pt-11 ${isMobile ? 'pb-24 px-3 space-y-3' : 'h-full'}`}>
          {/* Centered Hero Watermark when NO window is open */}
          {Object.values(windows).every((w) => !w.open || w.minimized) && (
            <div className="pointer-events-auto fixed inset-0 flex flex-col items-center justify-center text-center px-6 z-0">
              <div className={`max-w-md p-6 rounded-3xl border backdrop-blur-xl space-y-3 ${wp.winBg}`}>
                <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-mono border ${wp.accentBg}`}>
                  <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
                  Available for Internships & Freelance
                </span>
                <h1 className="text-3xl font-extrabold tracking-tight">{IDENTITY.name}</h1>
                <p className={`text-xs ${wp.muted}`}>
                  BSCS @ MAJU • ID {IDENTITY.studentId} • CGPA {IDENTITY.cgpa}
                </p>
                <div className="flex flex-wrap justify-center gap-2 pt-1">
                  <button onClick={() => openWindow('about')} className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold cursor-pointer ${wp.accentBtn}`}>
                    About & Story
                  </button>
                  <button onClick={() => openWindow('projects')} className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold border cursor-pointer ${wp.cardBg}`}>
                    Projects
                  </button>
                  <button onClick={() => openWindow('terminal')} className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold border cursor-pointer ${wp.cardBg}`}>
                    Terminal
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* Left Column Desktop Shortcut Icons (desktop only) */}
          {!isMobile && (
            <div className="fixed top-14 left-3 z-10 flex flex-col gap-2 w-20">
              {APP_META.map((app) => {
                const Icon = app.icon;
                return (
                  <button
                    key={app.id}
                    onClick={() => openWindow(app.id)}
                    className="group flex flex-col items-center gap-1 p-1.5 rounded-xl hover:bg-white/10 transition-colors cursor-pointer"
                  >
                    <div className={`h-10 w-10 rounded-xl bg-gradient-to-br ${app.color} text-white flex items-center justify-center shadow-lg group-hover:scale-105 transition-transform`}>
                      <Icon className="h-5 w-5" />
                    </div>
                    <span className="text-[10px] font-medium text-center leading-tight drop-shadow">
                      {app.shortTitle}
                    </span>
                  </button>
                );
              })}
            </div>
          )}

          {/* Draggable Glass Windows */}
          {APP_META.map((meta) => {
            const win = windows[meta.id];
            if (!win || !win.open || win.minimized) return null;
            const isActive = activeWinId === meta.id;

            const styleObj = isMobile
              ? { zIndex: win.z }
              : win.maximized
              ? { top: 48, left: 8, width: 'calc(100vw - 16px)', height: 'calc(100vh - 126px)', zIndex: win.z }
              : { top: win.y, left: win.x, width: win.w, height: win.h, zIndex: win.z };

            return (
              <div
                key={meta.id}
                onMouseDown={() => focusWindow(meta.id)}
                style={styleObj}
                className={`${isMobile ? 'relative w-full' : 'fixed'} os-win-enter rounded-2xl border backdrop-blur-2xl flex flex-col overflow-hidden transition-shadow duration-200 ${wp.winBg} ${isActive ? wp.winActiveBorder : ''}`}
              >
                {/* Title Bar (Draggable) */}
                <div
                  onMouseDown={(e) => startDrag(meta.id, e.clientX, e.clientY)}
                  onTouchStart={(e) => startDrag(meta.id, e.touches[0].clientX, e.touches[0].clientY)}
                  className={`h-9 px-3 border-b flex items-center justify-between shrink-0 select-none ${!isMobile && !win.maximized ? 'cursor-grab active:cursor-grabbing' : ''} ${wp.winHeader}`}
                >
                  <div className="flex items-center gap-2">
                    {/* macOS Traffic Lights */}
                    <button
                      onClick={(e) => { e.stopPropagation(); closeWindow(meta.id); }}
                      aria-label={`Close ${meta.shortTitle}`}
                      className="h-3 w-3 rounded-full bg-rose-500 hover:brightness-110 transition-all cursor-pointer"
                    />
                    <button
                      onClick={(e) => { e.stopPropagation(); minimizeWindow(meta.id); }}
                      aria-label={`Minimize ${meta.shortTitle}`}
                      className="h-3 w-3 rounded-full bg-amber-400 hover:brightness-110 transition-all cursor-pointer"
                    />
                    <button
                      onClick={(e) => { e.stopPropagation(); toggleMaximize(meta.id); }}
                      aria-label={`Maximize ${meta.shortTitle}`}
                      className="hidden md:inline-block h-3 w-3 rounded-full bg-emerald-500 hover:brightness-110 transition-all cursor-pointer"
                    />
                  </div>
                  <div className="text-[11px] font-mono font-semibold opacity-80 truncate px-2">
                    {meta.title}
                  </div>
                  <div className="w-10" />
                </div>

                {/* Window Body */}
                <div className="flex-1 overflow-y-auto p-4">
                  {renderAppById(meta.id)}
                </div>
              </div>
            );
          })}

          {/* FLOATING GLASS APP DOCK */}
          <div className="fixed bottom-3 left-1/2 -translate-x-1/2 z-50">
            <div className={`flex items-center gap-1.5 sm:gap-2 px-3 py-2 rounded-2xl border backdrop-blur-2xl ${wp.dockBg}`}>
              {APP_META.map((app) => {
                const Icon = app.icon;
                const w = windows[app.id];
                const isOpen = singleWindowMode ? w?.open && !w?.minimized && activeWinId === app.id : w?.open;
                return (
                  <button
                    key={app.id}
                    onClick={() => openWindow(app.id)}
                    title={app.shortTitle}
                    className="group relative flex flex-col items-center cursor-pointer"
                  >
                    <div className={`h-10 w-10 sm:h-11 sm:w-11 rounded-xl bg-gradient-to-br ${app.color} text-white flex items-center justify-center shadow-md transition-transform duration-200 group-hover:scale-[1.15] group-hover:-translate-y-1.5`}>
                      <Icon className="h-5 w-5" />
                    </div>
                    <span className={`mt-1 h-1.5 w-1.5 rounded-full transition-all ${isOpen ? 'bg-emerald-400 shadow-[0_0_8px_#34d399] opacity-100' : 'opacity-0'}`} />
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      ) : (
        /* EDITORIAL SCROLL VIEW (same theme palette!) */
        <main className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 pt-20 pb-20 space-y-14">
          <section className={`p-6 sm:p-8 rounded-3xl border backdrop-blur-2xl ${wp.winBg}`}>
            <div className="text-[11px] font-mono uppercase tracking-widest mb-3 opacity-70">
              Editorial Portfolio View • Switch to Desktop OS in top bar anytime
            </div>
            {renderAboutContent(false)}
          </section>

          <section className={`p-6 sm:p-8 rounded-3xl border backdrop-blur-2xl space-y-4 ${wp.winBg}`}>
            <h2 className="text-2xl font-extrabold tracking-tight">Featured Engineering Projects</h2>
            {renderProjectsContent()}
          </section>

          <section className={`p-6 sm:p-8 rounded-3xl border backdrop-blur-2xl space-y-4 ${wp.winBg}`}>
            <h2 className="text-2xl font-extrabold tracking-tight">Docker & OS Kernel Telemetry</h2>
            {renderTelemetryContent()}
          </section>

          <section className={`p-6 sm:p-8 rounded-3xl border backdrop-blur-2xl space-y-4 ${wp.winBg}`}>
            <h2 className="text-2xl font-extrabold tracking-tight">Skills & Verified Certifications</h2>
            {renderSkillsContent()}
          </section>

          <section className="grid md:grid-cols-2 gap-6">
            <div className={`p-6 rounded-3xl border backdrop-blur-2xl ${wp.winBg}`}>
              <h2 className="text-xl font-extrabold mb-3">Resume Summary</h2>
              {renderResumeContent()}
            </div>
            <div className={`p-6 rounded-3xl border backdrop-blur-2xl ${wp.winBg}`}>
              <h2 className="text-xl font-extrabold mb-3">Contact Vishal</h2>
              {renderContactContent()}
            </div>
          </section>
        </main>
      )}

      {/* CTRL+K COMMAND PALETTE */}
      {paletteOpen && (
        <div
          onClick={() => setPaletteOpen(false)}
          className="fixed inset-0 z-[60] bg-black/60 backdrop-blur-sm flex items-start justify-center pt-20 p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className={`w-full max-w-lg rounded-2xl border backdrop-blur-2xl overflow-hidden shadow-2xl ${wp.winBg}`}
          >
            <div className="px-4 py-3 border-b border-current/10 flex items-center gap-2.5">
              <Command className={`h-4 w-4 ${wp.accentText}`} />
              <input
                type="text"
                autoFocus
                value={paletteQuery}
                onChange={(e) => setPaletteQuery(e.target.value)}
                placeholder="Type a command, app, or wallpaper..."
                className="w-full bg-transparent text-sm focus:outline-none"
              />
              <button onClick={() => setPaletteOpen(false)} className="text-xs font-mono opacity-60 cursor-pointer">
                ESC
              </button>
            </div>
            <div className="max-h-72 overflow-y-auto p-2 space-y-1">
              {filteredActions.map((act) => {
                const Icon = act.icon;
                return (
                  <button
                    key={act.id}
                    onClick={act.action}
                    className={`w-full px-3 py-2 rounded-xl flex items-center justify-between text-xs hover:bg-current/10 transition-colors cursor-pointer`}
                  >
                    <span className="flex items-center gap-2.5 font-medium">
                      <Icon className={`h-4 w-4 ${wp.accentText}`} />
                      {act.label}
                    </span>
                    <span className={`text-[10px] font-mono ${wp.muted}`}>{act.group}</span>
                  </button>
                );
              })}
              {filteredActions.length === 0 && (
                <div className={`p-4 text-center text-xs ${wp.muted}`}>No matching commands.</div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Toast Notification */}
      {toast && (
        <div className={`fixed top-14 right-4 z-[70] px-3.5 py-2 rounded-xl border backdrop-blur-xl text-xs font-mono flex items-center gap-2 shadow-xl ${wp.winBg}`}>
          <span className="h-2 w-2 rounded-full bg-emerald-400" />
          {toast}
        </div>
      )}
    </div>
  );
}