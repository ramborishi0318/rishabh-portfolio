export const PROFILE = {
  name: 'Rishabh Singh',
  initials: 'RS',
  roleTag: "CS Undergrad '27 @ KIIT · Full-Stack & Applied ML",
  headlineTop: 'Engineering full-stack',
  headlineAccent: 'systems & applied AI',
  headlineBottom: 'built for production.',
  summary:
    'Computer Science undergraduate at KIIT and aspiring Software Development Engineer. I build end-to-end products spanning React 19 interfaces, FastAPI REST backends, and evaluated machine learning pipelines.',
  location: 'Bhubaneswar, India',
  email: 'singhrishabh2504@gmail.com',
  github: 'https://github.com/ramborishi0318',
  linkedin: 'https://www.linkedin.com/in/rishabh-singh-6a4436295/',
  ieee: 'https://ieeexplore.ieee.org/document/11203377',
  resumePdf: '/Rishabh_Singh_Resume.pdf',
};

export const HERO_STATS = [
  { label: 'IEEE Publication', value: 'AIMV 2025', detail: 'Smart Ambulance Routing' },
  { label: 'Ensemble RMSLE', value: '0.2722', detail: '4-Model Demand Forecast' },
  { label: 'Verified Certs', value: '10', detail: 'Meta · IBM · Vanderbilt' },
];

export const PROJECTS = [
  {
    id: 'twittersense-ai',
    index: '01',
    title: 'TwitterSense-AI',
    subtitle: 'Social Media Intelligence Platform',
    period: 'Nov 2026 · Team of 5 · KIIT',
    category: 'Full-Stack + NLP',
    featured: true,
    summary:
      'Full-stack intelligence platform analyzing up to 100 recent public X posts per profile and ranking top voices discussing any topic, backed by FastAPI and a hybrid NLP pipeline.',
    stack: ['React 19', 'Vite', 'FastAPI', 'Scikit-learn', 'Recharts', 'Axios', 'Vercel'],
    liveUrl: 'https://twitter-sense-ai.vercel.app/',
    githubUrl: 'https://github.com/ramborishi0318/TwitterSense-AI',
    metrics: [
      { label: 'Posts / Profile', value: '100' },
      { label: 'Topic Classes', value: '36' },
      { label: 'Synthetic Acc.', value: '~73%' },
      { label: 'API Timeout', value: '120s' },
    ],
    highlights: [
      'Built the React 19 + Vite frontend to analyze up to 100 recent public X posts per profile and rank top topic accounts.',
      'Developed interactive Recharts dashboards (sentiment bar chart, category doughnut), stat cards, and multi-tag post cards with loading, error, and empty states.',
      'Integrated the FastAPI REST backend via Axios with 120 s timeout handling and fixed a data-contract mismatch so chart totals match analyzed post counts.',
      'Collaborated on a hybrid NLP pipeline combining TF-IDF + Logistic Regression sentiment with a 36-class topic model (~73% accuracy on a held-out synthetic set) merged with a keyword taxonomy; deployed on Vercel.',
    ],
    architecture: [
      { step: 'Client UI', detail: 'React 19 + Vite + Recharts + Axios (120s timeout)' },
      { step: 'REST Layer', detail: 'FastAPI JSON endpoints with validated post-count contract' },
      { step: 'NLP Engine', detail: 'TF-IDF + Logistic Regression sentiment & 36-class topic taxonomy' },
    ],
  },
  {
    id: 'bike-rental',
    index: '02',
    title: 'Bike Rental Demand',
    subtitle: 'Multi-Model Hourly Demand Forecasting & Streamlit Dashboard',
    period: '2026–2027 · KIIT Practical Project',
    category: 'Machine Learning',
    featured: false,
    summary:
      'End-to-end hourly demand forecasting system benchmarking XGBoost, Gradient Boosting, CatBoost, and Random Forest on 10,886 records (0.2722 weighted ensemble RMSLE) with a live Streamlit + Plotly studio.',
    stack: ['Python', 'Pandas', 'Scikit-learn', 'XGBoost', 'CatBoost', 'Streamlit', 'Plotly'],
    liveUrl: 'https://bikeren.streamlit.app/',
    githubUrl: 'https://github.com/ramborishi0318/Bike-Rental',
    metrics: [
      { label: 'Ensemble RMSLE', value: '0.2722' },
      { label: 'XGBoost RMSLE', value: '0.2737' },
      { label: 'Train Rows', value: '10,886' },
      { label: 'Test Rows', value: '6,493' },
    ],
    highlights: [
      'Engineered temporal features (hour, day, month, year, weekday) from datetime, removed target-leaking casual/registered columns, and applied log1p(count) normalization across 10,886 train / 6,493 test rows.',
      'Evaluated four models on a fixed 80:20 validation split (8,708 train / 2,178 val, random_state=42): XGBoost (0.2737) led individual models, followed by CatBoost (0.2779), Gradient Boosting (0.2910), and Random Forest (0.3105).',
      'Combined all four models via performance-weighted log averaging (45% XGBoost, 32% CatBoost, 15% Gradient Boosting, 8% Random Forest), lowering validation RMSLE to 0.2722 overall.',
      'Serialized all four trained regressors in models/ via train_ensemble.py powering the live Streamlit + Plotly Demand Studio with per-model predictions, 24h curves, and validation benchmarks.',
    ],
    modelBenchmarks: [
      { name: '4-Model Ensemble', rmsle: 0.2722, tag: 'Best Overall' },
      { name: 'XGBoost', rmsle: 0.2737, tag: 'Best Individual' },
      { name: 'CatBoost', rmsle: 0.2779, tag: 'Regressor' },
      { name: 'Gradient Boosting', rmsle: 0.291, tag: 'Regressor' },
      { name: 'Random Forest', rmsle: 0.3105, tag: 'Baseline Bagging' },
    ],
  },
  {
    id: 'telegram-chatbot',
    index: '03',
    title: 'Telegram AI Chatbot',
    subtitle: 'Provider-Agnostic Conversational Bot via Telegram & LLM APIs',
    period: '2025–2026 · Independent Build',
    category: 'Backend & AI APIs',
    featured: false,
    summary:
      'Asynchronous Python Telegram assistant integrating the Telegram Bot API with a provider-agnostic LLM REST interface (Groq default, OpenAI-compatible) and per-chat memory.',
    stack: ['Python', 'REST API', 'Groq / LLM API', 'Telegram Bot API'],
    liveUrl: null,
    githubUrl: 'https://github.com/ramborishi0318/telegram_bot',
    metrics: [
      { label: 'Interface', value: 'Telegram' },
      { label: 'Inference', value: 'Groq / LLM' },
      { label: 'Commands', value: '/reset /model' },
      { label: 'Runtime', value: 'Python' },
    ],
    highlights: [
      'Built a provider-agnostic Python chatbot supporting Groq, Gemini, OpenRouter, and OpenAI via configurable LLM_BASE_URL and LLM_MODEL environment settings.',
      'Implemented bounded per-chat conversation memory, /start, /help, /reset, and /model commands, typing indicators, and 4,096-character response splitting.',
    ],
    architecture: [
      { step: 'Telegram Update', detail: 'Receives text & slash commands via python-telegram-bot' },
      { step: 'State & Splitter', detail: 'Tracks per-chat history & splits replies under 4,096 chars' },
      { step: 'Groq / LLM API', detail: 'Calls OpenAI-compatible completions endpoint with rate-limit guards' },
    ],
  },
];

export const RESEARCH_AND_EXPERIENCE = [
  {
    id: 'ieee-aimv',
    type: 'Research Publication',
    year: '2025',
    title: 'Low Latency Based Smart Ambulance Model in Emergency Healthcare',
    venue: 'International Conference on Artificial Intelligence and Machine Vision (AIMV), PDEU, Gujarat',
    link: 'https://ieeexplore.ieee.org/document/11203377',
    linkLabel: 'View on IEEE Xplore',
    description:
      'Proposed a low-latency system for ambulance routing and emergency response optimization; contributed to research design, methodology, development, and implementation.',
  },
  {
    id: 'usc-kiit-45',
    type: 'Coding Challenge',
    year: '2025',
    title: 'USC KIIT 45-Day Coding Challenge',
    venue: 'Kalinga Institute of Industrial Technology (KIIT)',
    link: null,
    linkLabel: null,
    description:
      'Solved Data Structures and Algorithms problems daily for 45 consecutive days, applying rigorous time and space complexity analysis to evaluate solutions.',
  },
];

export const EDUCATION = [
  {
    institution: 'Kalinga Institute of Industrial Technology (KIIT), Bhubaneswar',
    degree: 'B.Tech in Computer Science & Engineering',
    period: '2023 – 2027',
    score: 'CGPA: 7.8 / 10',
  },
  {
    institution: 'Sunbeam Suncity School, Varanasi',
    degree: 'Class XII (CBSE, 2023) · Class X (CBSE, 2021)',
    period: '2021 – 2023',
    score: 'CBSE',
  },
];

export const SKILL_GROUPS = [
  {
    category: 'Languages',
    domain: 'Core',
    items: ['Python', 'Java', 'C', 'SQL', 'JavaScript', 'HTML/CSS'],
  },
  {
    category: 'Frontend',
    domain: 'Full-Stack',
    items: ['React.js', 'Vite', 'Recharts', 'Axios', 'Tailwind CSS'],
  },
  {
    category: 'Backend & APIs',
    domain: 'Full-Stack',
    items: ['FastAPI', 'REST APIs', 'API Integration', 'Streamlit'],
  },
  {
    category: 'ML & NLP',
    domain: 'AI & ML',
    items: ['Scikit-learn', 'XGBoost', 'CatBoost', 'Pandas', 'NumPy', 'NLP', 'TF-IDF', 'Regression'],
  },
  {
    category: 'Core CS',
    domain: 'Core',
    items: ['Data Structures', 'Algorithms', 'OOP', 'DBMS', 'Operating Systems', 'Computer Networks'],
  },
  {
    category: 'Databases & Cloud',
    domain: 'Cloud & Tools',
    items: ['MySQL', 'AWS', 'Google Cloud'],
  },
  {
    category: 'Tools',
    domain: 'Cloud & Tools',
    items: ['Git', 'Jupyter Notebook', 'Vercel'],
  },
];

export const CERTIFICATIONS = [
  {
    id: 'GUIZLV0FDUE3',
    title: 'Prompt Engineering for ChatGPT',
    issuer: 'Vanderbilt University',
    issued: 'Aug 2026',
    domain: 'AI & Prompting',
    url: 'https://www.coursera.org/account/accomplishments/verify/GUIZLV0FDUE3',
  },
  {
    id: '8RN3OQXNW3GE',
    title: 'Generative AI: Prompt Engineering Basics',
    issuer: 'IBM',
    issued: 'Aug 2026',
    domain: 'AI & Prompting',
    url: 'https://www.coursera.org/account/accomplishments/verify/8RN3OQXNW3GE',
  },
  {
    id: '7NIXFBDW71BS',
    title: 'Generative AI: Introduction and Applications',
    issuer: 'IBM',
    issued: 'Aug 2026',
    domain: 'AI & Prompting',
    url: 'https://www.coursera.org/account/accomplishments/verify/7NIXFBDW71BS',
  },
  {
    id: 'BPI73M3Z5056',
    title: 'Introduction to Back-End Development',
    issuer: 'Meta',
    issued: 'Jul 2026',
    domain: 'Full-Stack',
    url: 'https://www.coursera.org/account/accomplishments/records/BPI73M3Z5056',
  },
  {
    id: '99I4Z42EOJG8',
    title: 'Introduction to Front-End Development',
    issuer: 'Meta',
    issued: 'Jul 2026',
    domain: 'Full-Stack',
    url: 'https://www.coursera.org/account/accomplishments/records/99I4Z42EOJG8',
  },
  {
    id: '5ZMLDSKTCQNQ',
    title: 'Introduction to Cloud Computing',
    issuer: 'IBM',
    issued: 'Jul 2026',
    domain: 'Cloud & DevOps',
    url: 'https://www.coursera.org/account/accomplishments/records/5ZMLDSKTCQNQ',
  },
  {
    id: '47IAHL8P4N0K',
    title: 'Introduction to DevOps',
    issuer: 'IBM',
    issued: 'Jul 2026',
    domain: 'Cloud & DevOps',
    url: 'https://www.coursera.org/account/accomplishments/records/47IAHL8P4N0K',
  },
  {
    id: '5UH9T20ERG5B',
    title: 'What is Data Science?',
    issuer: 'IBM',
    issued: 'Jul 2026',
    domain: 'Data & Strategy',
    url: 'https://www.coursera.org/account/accomplishments/verify/5UH9T20ERG5B',
  },
  {
    id: 'KNSMKM36EQ9Q',
    title: 'Business Analytics for Decision Making',
    issuer: 'United Latino Students Association',
    issued: 'Jan 2026',
    domain: 'Data & Strategy',
    url: 'https://www.coursera.org/account/accomplishments/verify/KNSMKM36EQ9Q',
  },
  {
    id: 'VMOEGAAOEHV7',
    title: 'Strategy and Game Theory for Management',
    issuer: 'United Latino Students Association',
    issued: 'Jan 2026',
    domain: 'Data & Strategy',
    url: 'https://www.coursera.org/account/accomplishments/verify/VMOEGAAOEHV7',
  },
];
