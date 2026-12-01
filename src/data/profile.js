import avatarImg from '../assets/projects/vishal-avatar.jpg';

export const PROFILE = {
  name: 'Vishal Yadav',
  shortName: 'Vishal',
  initials: 'VY',
  roles: ['Frontend Developer', 'Full Stack Developer', 'Problem Solver'],
  headline: 'Building digital experiences through code, creativity, and problem-solving.',
  supportingText:
    "I'm a Full Stack Developer and B.Tech IT student passionate about building modern web applications, exploring AI-powered solutions, and solving challenging problems.",
  education: 'B.Tech in Information Technology, JECRC Foundation',
  location: 'India',
  email: 'vishalyadav.it26@gmail.com',
  githubUsername: 'vishal-1459',
  githubUrl: 'https://github.com/vishal-1459',
  linkedinUrl: 'https://linkedin.com/in/vishal-yadav-112790213',
  leetcodeUrl: 'https://leetcode.com/u/9OJfcKHz4j/',
  // Replace src/assets/projects/vishal-avatar.jpg with a personal headshot anytime.
  avatar: avatarImg,
  tagline: 'Full Stack Developer crafting clean web apps, APIs, and AI-powered workflows.',
};

export const NAV_LINKS = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'experience', label: 'Experience' },
  { id: 'contact', label: 'Contact' },
];

export const ABOUT_HIGHLIGHTS = [
  {
    id: 'education',
    title: 'Education',
    subtitle: 'B.Tech in Information Technology',
    description:
      'Pursuing undergraduate engineering at JECRC Foundation with coursework grounded in computer science fundamentals, databases, and software systems.',
    icon: 'GraduationCap',
    accent: 'violet',
  },
  {
    id: 'development',
    title: 'Development',
    subtitle: 'Frontend & Full Stack Engineering',
    description:
      'Completed frontend development training at NeuroSharp Software Pvt. Ltd. and built end-to-end apps using React, FastAPI, Node.js, Express, and MongoDB.',
    icon: 'Code2',
    accent: 'blue',
  },
  {
    id: 'problem-solving',
    title: 'Problem Solving',
    subtitle: 'DSA & Algorithmic Thinking',
    description:
      'Actively practicing Data Structures & Algorithms in C++ and JavaScript on LeetCode, documenting core patterns from linked lists and recursion to graph traversal.',
    icon: 'Cpu',
    accent: 'emerald',
  },
  {
    id: 'continuous-learning',
    title: 'Continuous Learning',
    subtitle: 'AI Workflows & Modern Tooling',
    description:
      'Exploring practical AI integrations including Google Gemini image generation, LangChain + Groq LLM pipelines, and ChromaDB vector retrieval.',
    icon: 'Sparkles',
    accent: 'amber',
  },
];

// Verified snapshot from github.com/users/vishal-1459 (used as fallback if API is rate-limited)
export const GITHUB_FALLBACK_PROFILE = {
  login: 'vishal-1459',
  name: 'Vishal Yadav',
  avatar_url: avatarImg,
  html_url: 'https://github.com/vishal-1459',
  bio: "Hi, I'm Vishal Yadav — a full stack developer passionate about building clean, scalable apps using React, Node.js, MongoDB, and OpenAI APIs. I'm exploring AI/ML",
  public_repos: 11,
  followers: 3,
  following: 2,
};

export const GITHUB_FALLBACK_REPOS = [
  {
    id: 1,
    name: 'Outreach-Hub',
    html_url: 'https://github.com/vishal-1459/Outreach-Hub',
    description:
      'Local, privacy-first full-stack job outreach automation platform powered by FastAPI, SQLite/SQLAlchemy, pdfplumber, and React 18.',
    language: 'JavaScript',
    stargazers_count: 0,
    forks_count: 0,
    fork: false,
    updated_at: '2026-11-02T19:00:01Z',
  },
  {
    id: 2,
    name: 'Ai-Image-genrator',
    html_url: 'https://github.com/vishal-1459/Ai-Image-genrator',
    description:
      'Full-stack AI image generator built with React, Express, MongoDB, Cloudinary, and Google Gemini image generation.',
    language: 'JavaScript',
    stargazers_count: 3,
    forks_count: 0,
    fork: false,
    updated_at: '2025-11-06T16:00:14Z',
  },
  {
    id: 3,
    name: 'Cold-_Email_Genrator-',
    html_url: 'https://github.com/vishal-1459/Cold-_Email_Genrator-',
    description:
      'Automated cold email generator using LangChain, Groq Llama 3.1, ChromaDB vector search, and Streamlit.',
    language: 'Jupyter Notebook',
    stargazers_count: 0,
    forks_count: 0,
    fork: false,
    updated_at: '2025-08-14T11:47:46Z',
  },
];
