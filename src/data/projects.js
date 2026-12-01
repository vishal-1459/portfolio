import coldEmailUiImg from '../assets/projects/cold-email-ui.png';
import coldEmailArchImg from '../assets/projects/cold-email-arch.png';
import aiImageSample1 from '../assets/projects/ai-image-sample-1.webp';
import aiImageSample4 from '../assets/projects/ai-image-sample-4.webp';
import aiImageSample7 from '../assets/projects/ai-image-sample-7.webp';

export const PROJECT_FILTERS = ['All', 'Full Stack', 'Frontend', 'AI / ML'];

export const PROJECTS = [
  {
    id: 'outreach-hub',
    name: 'Outreach-Hub',
    tagline: 'Local Privacy-First Job Outreach Automation Platform',
    categories: ['Full Stack', 'Frontend'],
    featured: true,
    stars: 0,
    primaryLanguage: 'FastAPI + React',
    shortDescription:
      'Full-stack job outreach platform that extracts HR contacts from multi-page PDFs, renders personalized emails, enforces SQLite duplicate-prevention safeguards, and dispatches via Gmail SMTP with dry-run simulation.',
    fullDescription:
      'Built to automate recruiter outreach locally without leaking candidate or contact data to third-party SaaS platforms. Combines a FastAPI REST backend, SQLAlchemy/SQLite audit persistence, a Python CLI, and a 6-page React 18 + Tailwind CSS dashboard featuring live analytics, contact search, batch email previews, audit logs, and system diagnostics.',
    techStack: [
      'React 18',
      'Tailwind CSS',
      'FastAPI',
      'Python',
      'SQLite',
      'SQLAlchemy',
      'pdfplumber',
      'Recharts',
      'Axios',
      'Pytest',
    ],
    highlights: [
      'Parses 1,842 HR & recruiter contacts across 21 PDF pages using pdfplumber with multi-line email reconstruction.',
      'Deterministic personalization engine strips honorifics (Mr., Ms., Dr.) and injects {{Name}}, {{Company}}, and {{Title}} placeholders.',
      'SQLite duplicate guard prevents re-contacting SENT recipients unless force mode is explicitly enabled.',
      'Safe Dry-Run mode + explicit "confirm: true" backend guard and configurable rate limiting (default 5s delay).',
      'Includes both a terminal CLI (cli.py) and a 6-route React dashboard (Dashboard, Contacts, Campaign, Preview, Logs, Diagnostics).',
    ],
    githubUrl: 'https://github.com/vishal-1459/Outreach-Hub',
    liveUrl: null,
    previewType: 'outreach-dashboard',
    screenshot: null,
    gallery: [],
  },
  {
    id: 'ai-image-generator',
    name: 'AI Image Generator',
    tagline: 'Multimodal AI Visual Generation & Community Showcase',
    categories: ['Full Stack', 'Frontend', 'AI / ML'],
    featured: true,
    stars: 3,
    primaryLanguage: 'MERN + Gemini AI',
    shortDescription:
      'Full-stack MERN web app powered by Google Gemini image generation where users craft prompts, generate artwork, download results, and publish creations to a searchable community gallery.',
    fullDescription:
      'A full-stack creative web application pairing a React + Tailwind CSS frontend with a Node.js/Express REST API. Uses @google/genai (gemini-2.0-flash-preview-image-generation) to generate images from text prompts, uploads shared creations to Cloudinary, and stores community post metadata in MongoDB via Mongoose.',
    techStack: [
      'React',
      'Tailwind CSS',
      'Node.js',
      'Express.js',
      'MongoDB',
      'Mongoose',
      'Google Gemini API',
      'Cloudinary',
      'Vite',
    ],
    highlights: [
      'Backend /api/v1/dalle route integrates @google/genai with TEXT + IMAGE response modalities to return base64-encoded artwork.',
      '"Surprise Me" prompt helper supplies curated creative prompts on demand.',
      'Community showcase fetches posts from MongoDB Atlas/Mongoose and supports debounced search by creator name or prompt.',
      'Interactive 3D perspective tilt effect on gallery cards plus one-click image download via file-saver.',
      'Cloudinary uploader stores published images in a dedicated cloud folder.',
    ],
    githubUrl: 'https://github.com/vishal-1459/Ai-Image-genrator',
    liveUrl: null,
    previewType: 'ai-gallery',
    screenshot: aiImageSample4,
    gallery: [
      { src: aiImageSample4, caption: 'Sample artwork from Ai-Image-genrator repository' },
      { src: aiImageSample1, caption: 'Forest landscape sample asset in client/src/assets' },
      { src: aiImageSample7, caption: 'Portrait sample asset in client/src/assets' },
    ],
  },
  {
    id: 'cold-email-generator',
    name: 'Cold Email Generator',
    tagline: 'LLM Job Scraping & Vector-Matched Outreach Assistant',
    categories: ['AI / ML'],
    featured: true,
    stars: 0,
    primaryLanguage: 'Python + LangChain',
    shortDescription:
      'AI-powered cold email generator that scrapes careers page job postings, extracts structured skills with Groq Llama 3.1, queries ChromaDB for matching portfolio links, and drafts tailored outreach.',
    fullDescription:
      'Built with LangChain, Groq (llama-3.1-70b-versatile), ChromaDB, and Streamlit. Given a company careers page URL, the pipeline loads and cleans the page text, parses job role/experience/skills into JSON via JsonOutputParser, retrieves top-matching portfolio URLs from ChromaDB embeddings, and composes a tailored B2B cold email.',
    techStack: [
      'Python',
      'LangChain',
      'Groq LLM',
      'ChromaDB',
      'Streamlit',
      'Pandas',
      'Selenium',
    ],
    highlights: [
      'Scrapes live job pages using LangChain WebBaseLoader and strips HTML/noise with regex normalization.',
      'Uses ChatGroq (llama-3.1-70b-versatile) with temperature=0 and JsonOutputParser for structured job extraction.',
      'Indexes portfolio tech stacks and URLs inside a persistent ChromaDB vector collection.',
      'Matches extracted job skills against the vector store to inject relevant portfolio proof links into each generated email.',
    ],
    githubUrl: 'https://github.com/vishal-1459/Cold-_Email_Genrator-',
    liveUrl: null,
    previewType: 'image',
    screenshot: coldEmailUiImg,
    gallery: [
      { src: coldEmailUiImg, caption: 'Live Streamlit UI generating a personalized cold email' },
      { src: coldEmailArchImg, caption: 'End-to-end LLM + Vector Store pipeline diagram' },
    ],
  },
];
