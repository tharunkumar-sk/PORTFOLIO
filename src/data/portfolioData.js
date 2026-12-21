export const PROFILE = {
  name: 'Tharunkumar SK',
  shortName: 'Tharun',
  badge: 'AI & ML Engineer · Builder',
  roles: [
    'AI & ML Engineer',
    'Generative AI Engineer',
    'Data Scientist',
  ],
  bio: 'I build AI systems that think clearly, explain their decisions, and solve real problems—from healthcare risk and fraud detection to LLM & agentic workflows.',
  location: 'Chennai, Tamil Nadu, India',
  email: 'tharunkumarsk.official@gmail.com',
  gmailComposeUrl:
    'https://mail.google.com/mail/?view=cm&fs=1&to=tharunkumarsk.official@gmail.com',
  phone: '+91 8015815059',
  github: 'https://github.com/tharunkumar-sk',
  linkedin: 'https://www.linkedin.com/in/tharunkumar07/',
  resumeUrl: '/Tharunkumar_SK_Resume.pdf',
};

export const ABOUT_HIGHLIGHTS = [
  "I'm Tharun Kumar, a final-year Artificial Intelligence & Data Science undergraduate with hands-on experience in Artificial Intelligence, Machine Learning, and Generative AI.",
  'My work focuses on transforming data into meaningful insights and developing AI-driven solutions using Large Language Models, RAG, agentic AI workflows, and predictive modelling.',
  'I combine technical knowledge with problem-solving and a focus on building reliable, explainable, and responsible AI systems. I am seeking opportunities to contribute my skills to real-world challenges while growing as an AI professional.',
];

export const EDUCATION = [
  {
    institution: 'RMK College of Engineering and Technology, Chennai',
    degree: 'B.Tech in Artificial Intelligence & Data Science',
    period: '08/2023 – 05/2027',
    meta: 'CGPA: 7.25',
    badge: 'B.Tech AI & DS',
  },
  {
    institution: 'Maharishi Higher Secondary School, Chengam',
    degree: 'Higher Secondary & Secondary Education',
    period: '2021 – 2022',
    meta: 'HSC: 77% · SSLC: 100%',
    badge: 'Academic Foundation',
  },
];

export const PROJECTS = [
  {
    id: 'ed-utilization',
    title: 'AI-Powered ED Utilization Risk & Care Navigation',
    brandLogo: 'cognizant',
    context: 'Cognizant Project',
    category: 'Healthcare AI · GenAI',
    description:
      'Predicts frequent Emergency Department (ED) utilization risk using Logistic Regression to classify patients into low, moderate, and high-risk tiers, paired with SHAP explainability and a safety-guarded Generative AI care navigation assistant.',
    bullets: [
      'Low, moderate, and high-risk ED utilization stratification with Logistic Regression',
      'SHAP-driven feature explanations paired with personalized, guardrail-protected GenAI care navigation',
    ],
    tags: ['Python', 'Logistic Regression', 'SHAP', 'Generative AI', 'Safety Guardrails'],
    accent: 'from-cyan-400 to-blue-600',
    github: 'https://github.com/tharunkumar-sk/ED-Utilization-Risk-Care-Navigation',
  },
  {
    id: 'fraud-detection',
    title: 'Multi-Insurance Claim Fraud Detection Platform',
    brandLogo: 'economictimes',
    context: 'Economic Times Hackathon',
    category: 'Fraud ML · Explainable AI',
    description:
      'End-to-end fraud detection system running dedicated XGBoost models for vehicle and health insurance claims, tackling extreme class imbalance with SMOTE and exposing SHAP insights inside an interactive FastAPI + Streamlit investigator dashboard.',
    bullets: [
      'Separate vehicle and health insurance XGBoost pipelines with SMOTE balancing',
      'Interactive Streamlit risk dashboard with SHAP charts, downloadable reports, and investigator feedback',
    ],
    tags: ['XGBoost', 'SMOTE', 'SHAP', 'FastAPI', 'Streamlit'],
    accent: 'from-violet-500 to-rose-500',
    github: 'https://github.com/tharunkumar-sk/insurance-fraud-detector',
  },
  {
    id: 'notion-clone',
    title: 'Notion-Style Productivity & Goal Workspace',
    brandLogo: 'notion',
    context: 'Product & UI Engineering',
    category: 'Interactive Workspace',
    description:
      'Modern productivity and planning suite featuring multi-scale Week, Day, and Hour planner views, a structured Goal Tracker panel, interactive Todo sidebar, theme toggling, and visual progress charts.',
    bullets: [
      'Multi-view calendar architecture (Weeks, Days, Hours) with smooth motion transitions',
      'Integrated Goal Tracker, Todo sidebar, and visual progress analytics',
    ],
    tags: ['Tailwind CSS', 'Framer Motion', 'UI Architecture', 'Data Visualization'],
    accent: 'from-sky-400 to-violet-600',
    github: 'https://github.com/tharunkumar-sk/NOTION-CLONE',
  },
];

export const GENAI_SPOTLIGHT = {
  eyebrow: 'AI & GENERATIVE AI',
  title: 'Generative AI, LLMs & Agentic AI',
  description:
    'Developing AI-powered solutions using Large Language Models, RAG pipelines, agentic AI workflows, local LLM inference, and workflow automation with Responsible AI guardrails.',
  items: [
    { name: 'LLMs', logo: 'llms', tag: 'LLM Integration' },
    { name: 'RAG Systems', logo: 'rag', tag: 'Retrieval-Augmented Generation' },
    { name: 'Agentic AI', logo: 'agentic', tag: 'Multi-Step AI Agents' },
    { name: 'Responsible AI', logo: 'responsible', tag: 'Safety Guardrails' },
    { name: 'Ollama', logo: 'ollama', tag: 'Local LLM Runtime' },
    { name: 'n8n', logo: 'n8n', tag: 'AI Workflow Automation' },
    { name: 'Antigravity', logo: 'antigravity', tag: 'AI-Assisted Development' },
  ],
};

export const SKILL_CATEGORIES = [
  {
    title: 'Programming & Databases',
    accent: 'cyan',
    skills: ['Python', 'SQL', 'MySQL'],
  },
  {
    title: 'Machine Learning & XAI',
    accent: 'violet',
    skills: [
      'Linear Regression',
      'Logistic Regression',
      'Random Forest',
      'XGBoost',
      'SHAP',
      'SMOTE',
    ],
  },
  {
    title: 'Cloud, Apps & Tooling',
    accent: 'cyan',
    skills: ['Microsoft Azure', 'Streamlit', 'FastAPI', 'Git', 'GitHub'],
  },
];

export const CERTIFICATE_GROUPS = [
  {
    organization: 'Microsoft',
    accent: 'cyan',
    certificates: [
      {
        title: 'SQL AI Developer Associate',
        category: 'Role Certification',
        fileUrl: '/certificates/sql-ai-developer.pdf',
      },
      {
        title: 'Azure Developer Associate',
        category: 'Role Certification',
        fileUrl: '/certificates/azure-developer.pdf',
      },
      {
        title: 'Fundamentals of Generative AI',
        category: 'AI & GenAI',
        fileUrl: '/certificates/fundamentals-generative-ai.pdf',
      },
      {
        title: 'Responsible Generative AI',
        category: 'AI Safety',
        fileUrl: '/certificates/responsible-generative-ai.pdf',
      },
      {
        title: 'Lakehouses in Microsoft Fabric',
        category: 'Data Engineering',
        fileUrl: '/certificates/fabric-lakehouses.pdf',
      },
      {
        title: 'End-to-End Analytics with Fabric',
        category: 'Data Engineering',
        fileUrl: '/certificates/fabric-end-to-end-analytics.pdf',
      },
      {
        title: 'Apache Spark in Fabric',
        category: 'Big Data',
        fileUrl: '/certificates/fabric-apache-spark.pdf',
      },
      {
        title: 'Generative AI with Copilot in Bing',
        category: 'Applied AI',
        fileUrl: '/certificates/copilot-bing-genai.pdf',
      },
    ],
  },
  {
    organization: 'Google',
    accent: 'violet',
    certificates: [
      {
        title: 'Foundations: Data, Data, Everywhere',
        category: 'Data Analytics',
        fileUrl: '/certificates/google-data-everywhere.pdf',
      },
    ],
  },
  {
    organization: 'MathWorks',
    accent: 'cyan',
    certificates: [
      {
        title: 'Machine Learning Onramp',
        category: 'Applied ML',
        fileUrl: '/certificates/mathworks-machine-learning.pdf',
      },
      {
        title: 'Deep Learning Onramp',
        category: 'Neural Networks',
        fileUrl: '/certificates/mathworks-deep-learning.pdf',
      },
    ],
  },
  {
    organization: 'Celonis',
    accent: 'violet',
    certificates: [
      {
        title: 'Process Mining Fundamentals',
        category: 'Process Analytics',
        fileUrl: '/certificates/celonis-process-mining.pdf',
        previewImage: '/certificates/celonis-process-mining.png',
      },
    ],
  },
  {
    organization: 'Infosys',
    accent: 'cyan',
    certificates: [
      {
        title: 'DevOps Foundation Certification',
        category: 'Engineering Ops',
        fileUrl: '/certificates/infosys-devops-foundation.pdf',
      },
    ],
  },
];
