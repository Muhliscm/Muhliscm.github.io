// All site content lives here. Edit this file to change text, numbers or links.
// Everything below comes from the resume PDF.

export const site = {
  title: 'Muhlis CM | AI/ML Engineer',
  description:
    'AI/ML Engineer with 4+ years of experience delivering data-driven solutions across marketing, location analytics, and media domains.',
};

export const hero = {
  name: 'Muhlis CM',
  role: 'AI/ML Engineer',
  summary:
    '4+ years of experience delivering data-driven solutions across marketing, location analytics, and media. I automate analytics workflows, build executive dashboards, and deploy machine learning and forecasting models.',
  focus: ['Python', 'SQL', 'BI tools', 'MLOps', 'Generative AI'],
};

export const impact = [
  { value: '4+', label: 'years of experience', source: 'Across marketing, location analytics and media' },
  { value: '99%', label: 'less manual effort', source: 'Excel analysis automated at Dentsu, from 2 days to 10 minutes' },
  { value: '50+', label: 'dashboards', source: 'Designed and maintained in Tableau and Power BI at Dentsu' },
  { value: '90%', label: 'fewer manual processes', source: 'End-to-end ETL pipelines at Turbolab' },
  { value: '20%', label: 'increase in customer acquisition', source: 'Contributed to by competitor location analysis at Turbolab' },
  { value: '80%', label: 'fewer IP blocking incidents', source: 'Intelligent web scraping at Turbolab' },
];

export const projects = [
  {
    title: 'End-to-End MLOps Spam Classification System',
    link: 'https://github.com/Muhliscm/spam_classifer/',
    results: [{ value: '96%', label: 'precision' }],
    points: [
      'Developed an SMS/email spam classifier using Naive Bayes, TF-IDF and NLP preprocessing, with optimized feature engineering and n-gram tuning.',
      'Built an end-to-end MLOps pipeline for experiment tracking, model versioning, artifact management and reproducible ML workflows.',
      'Deployed a containerized Flask API on AWS EKS with automated CI/CD, and integrated Prometheus and Grafana for real-time monitoring and observability.',
    ],
    tech: ['Naive Bayes', 'TF-IDF', 'MLflow', 'DVC', 'Docker', 'DagsHub', 'Flask', 'AWS EKS', 'AWS ECR', 'GitHub Actions', 'Prometheus', 'Grafana'],
  },
  {
    title: 'Research Paper Assistant using Agentic RAG',
    link: 'https://github.com/Muhliscm/RAG_arxiv',
    results: [
      { value: '0.99', label: 'faithfulness' },
      { value: '0.99', label: 'answer relevancy' },
      { value: '0.97', label: 'contextual precision/recall' },
    ],
    points: [
      'Built an agentic RAG chatbot for research paper analysis, supporting PDFs, web pages, text files and OCR-based document ingestion.',
      'Engineered a configurable retrieval and evaluation pipeline, measured with DeepEval.',
    ],
    tech: ['LangGraph', 'OpenAI', 'Qdrant', 'DeepEval', 'OCR'],
  },
];

export const experience = [
  {
    role: 'Senior Data Science Analyst',
    company: 'Dentsu Inc',
    location: 'Chennai',
    period: 'Nov 2024 – Present',
    points: [
      'Automated Excel-based data analysis workflows using Python, reducing manual effort by 99% and processing time from 2 days to 10 minutes.',
      'Designed and maintained 50+ dashboards using Tableau and Power BI, enabling marketing and leadership stakeholders to monitor KPIs and optimize campaign performance.',
      'Developed time-series forecasting models using Prophet to improve budget allocation and resource planning, increasing efficiency by 10%.',
      'Conducted statistical analysis and data visualization to support strategic recommendations for marketing and media teams.',
      'Delivered ad hoc analytics and automation tasks with a 90% success rate under tight deadlines.',
    ],
  },
  {
    role: 'Python Developer',
    company: 'Turbolab Technologies',
    location: 'Kochi',
    period: 'Mar 2022 – Nov 2024',
    points: [
      'Built and automated end-to-end ETL pipelines using Python, Pandas, SQL and Apache Airflow, reducing manual processes by 90%.',
      'Performed competitor location analysis using Python and SQL, generating insights that contributed to a 20% increase in customer acquisition.',
      'Implemented intelligent web scraping solutions with simulated user behavior, reducing IP blocking incidents by 80%.',
      'Developed data visualizations using Matplotlib to support internal reporting and decision-making.',
    ],
  },
];

export const skills = [
  {
    group: 'Machine Learning & AI',
    items: ['Classification', 'Regression', 'Time Series', 'NLP', 'Neural Networks', 'Feature Engineering', 'Model Evaluation', 'Forecasting', 'Agentic AI', 'RAG', 'Prompt Engineering'],
  },
  {
    group: 'MLOps & Cloud',
    items: ['Docker', 'Kubernetes (EKS)', 'CI/CD (GitHub Actions)', 'MLflow', 'DVC', 'Airflow', 'FastAPI', 'Flask', 'AWS'],
  },
  {
    group: 'Generative AI & LLMs',
    items: ['LangChain', 'LangGraph', 'OpenAI API', 'Qdrant', 'Vector Search', 'Embeddings', 'DeepEval'],
  },
  {
    group: 'Data & BI',
    items: ['Python', 'SQL', 'Pandas', 'NumPy', 'Tableau'],
  },
];

export const contact = {
  email: 'muhliscm@gmail.com',
  links: [
    { label: 'LinkedIn', text: 'linkedin.com/in/muhliscm', href: 'https://www.linkedin.com/in/muhliscm/' },
    { label: 'GitHub', text: 'github.com/Muhliscm', href: 'https://github.com/Muhliscm/' },
  ],
};
