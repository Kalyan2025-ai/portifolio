/**
 * Projects Data Configuration
 * 
 * To add a new project, simply copy an existing object and fill in your details.
 * The UI, filters, search, and detail modals will automatically adapt to your data!
 */
export const projectsData = [
  {
    id: "ai-resume-analyzer",
    title: "AI Resume Analyzer & Matcher",
    subtitle: "Automated candidate screening & skill-gap analytics pipeline",
    category: "Data Analytics",
    featured: true,
    image: "https://images.unsplash.com/photo-1586281380349-632531db7ed4?auto=format&fit=crop&w=800&q=80",
    description: "An intelligent NLP-powered platform that parses resumes, analyzes keyword alignment against job descriptions, and provides visual skill match breakdowns with actionable recommendations.",
    detailedDescription: "Designed and implemented an automated resume parsing and scoring system using Python, spaCy, and TF-IDF cosine similarity. The system processes PDF and DOCX files, extracts candidate technical competencies, and computes fit scores against job criteria. Integrated an interactive React frontend and FastAPI backend with a real-time analytics dashboard to help recruiters spot top candidates in seconds.",
    technologies: ["Python", "FastAPI", "Pandas", "React", "Tailwind CSS", "Scikit-Learn"],
    keyFeatures: [
      "Automated PDF/DOCX parsing extracting education, work history, and core skills",
      "Cosine similarity matching algorithm calculating quantitative candidate fit percentages",
      "Interactive candidate comparison matrix and missing-skills radar chart",
      "Exportable recruitment summary reports with custom hiring recommendations"
    ],
    metrics: [
      { label: "Resume Parsing Speed", value: "< 1.2s" },
      { label: "Skill Extraction Accuracy", value: "92%" },
      { label: "Recruiter Time Saved", value: "65%" }
    ],
    github: "https://github.com/yourusername/ai-resume-analyzer",
    demo: "https://ai-resume-analyzer-demo.example.com",
    date: "2024"
  },
  {
    id: "global-ip-intelligence",
    title: "Global IP Intelligence Platform",
    subtitle: "Geospatial cybersecurity & network anomaly visualizer",
    category: "Backend",
    featured: true,
    image: "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&w=800&q=80",
    description: "A high-throughput threat intelligence and IP analytics application that correlates server traffic logs with global threat feeds to detect anomalies and visualize geo-locations.",
    detailedDescription: "Developed an asynchronous IP intelligence pipeline capable of processing over 50,000 requests/hour. Leveraged PostgreSQL with optimized B-tree indices and caching layers to achieve sub-millisecond query lookups for threat scores, Autonomous System Numbers (ASN), and ISP data. Built an intuitive visual dashboard visualizing attack origins on interactive maps.",
    technologies: ["Python", "FastAPI", "PostgreSQL", "React", "Docker", "Leaflet.js"],
    keyFeatures: [
      "Real-time IP reputation scoring aggregating multi-source threat intelligence feeds",
      "Interactive 3D geospatial map tracking origin countries of anomalous requests",
      "Automated rate-limiting and subnet anomaly alerting mechanisms",
      "RESTful API with OpenAPI documentation and token-based authentication"
    ],
    metrics: [
      { label: "Log Ingestion Rate", value: "50k+ req/hr" },
      { label: "Query Response Time", value: "< 15ms" },
      { label: "Anomalies Flagged", value: "99.2%" }
    ],
    github: "https://github.com/yourusername/global-ip-intelligence",
    demo: "https://ip-intel-demo.example.com",
    date: "2024"
  },
  {
    id: "data-analytics-dashboard",
    title: "E-Commerce & Supply Chain BI Dashboard",
    subtitle: "Executive KPI tracking & predictive revenue intelligence",
    category: "Data Analytics",
    featured: true,
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=800&q=80",
    description: "An end-to-end business intelligence suite built in Power BI, SQL, and Python that tracks 20+ financial KPIs, customer cohort retention, and inventory turnover.",
    detailedDescription: "Extracted and transformed 500k+ rows of transactional sales data using SQL stored procedures and Python Pandas ETL scripts. Created a star-schema data warehouse in PostgreSQL and connected it to Power BI with customized DAX measures. Built dynamic drill-through reports enabling regional managers to identify underperforming product lines and forecast next-quarter revenue trends.",
    technologies: ["Power BI", "SQL", "Python", "Pandas", "PostgreSQL", "Excel"],
    keyFeatures: [
      "Star-schema data model connecting sales, customer demographics, and product logistics",
      "Complex DAX formulas for Year-Over-Year (YoY) growth, MoM revenue, and customer lifetime value (CLV)",
      "Automated scheduled data refresh pipeline with error notification hooks",
      "Interactive scenario analysis allowing parameter simulation for price and discount adjustments"
    ],
    metrics: [
      { label: "Records Analyzed", value: "500k+" },
      { label: "Report Load Time", value: "< 2s" },
      { label: "Revenue Leakage Identified", value: "$45k+" }
    ],
    github: "https://github.com/yourusername/ecommerce-bi-dashboard",
    demo: "https://powerbi-dashboard-demo.example.com",
    date: "2023 - 2024"
  },
  {
    id: "job-portal-system",
    title: "Enterprise Job Portal System",
    subtitle: "Full-stack recruitment workflow & candidate tracking platform",
    category: "Full Stack",
    featured: false,
    image: "https://images.unsplash.com/photo-1486312338219-ce68d2c6f44d?auto=format&fit=crop&w=800&q=80",
    description: "A robust full-stack recruitment management platform connecting job seekers with recruiters, featuring custom applicant tracking (ATS) pipelines and interview scheduling.",
    detailedDescription: "Architected a scalable multi-role web application using Java (Spring Boot) / Python Flask and React. Implemented role-based access control (RBAC), multi-stage application status pipelines (Applied -> Screened -> Interview -> Offered), and automated email notifications for interview updates. Backed by PostgreSQL for relational data integrity.",
    technologies: ["Java", "Spring Boot", "React", "PostgreSQL", "Tailwind CSS", "REST API"],
    keyFeatures: [
      "Role-based authentication (Job Seeker, HR Recruiter, Admin)",
      "Dynamic job search filter by salary, location, tech stack, and experience level",
      "Kanban-style Applicant Tracking System (ATS) drag-and-drop status board",
      "Automated transactional notification engine using SMTP & webhooks"
    ],
    metrics: [
      { label: "API Test Coverage", value: "88%" },
      { label: "Concurrent Sessions", value: "1,000+" },
      { label: "Database Normalization", value: "3NF" }
    ],
    github: "https://github.com/yourusername/job-portal-system",
    demo: "https://job-portal-demo.example.com",
    date: "2023"
  },
  {
    id: "financial-fraud-detection",
    title: "Credit Card Fraud Detection Engine",
    subtitle: "Imbalanced classification & real-time transaction scoring",
    category: "Data Analytics",
    featured: false,
    image: "https://images.unsplash.com/photo-1563986768609-322da13575f3?auto=format&fit=crop&w=800&q=80",
    description: "A machine learning pipeline that identifies fraudulent credit card transactions from high-volume transaction streams using SMOTE oversampling and XGBoost.",
    detailedDescription: "Handled severe class imbalance (0.17% fraud rate) across 280,000+ credit card transactions. Evaluated Logistic Regression, Random Forest, and XGBoost models optimizing for Precision-Recall AUC and minimizing false negatives. Deployed as a microservice using Flask to provide instant risk probability scores for incoming transaction payloads.",
    technologies: ["Python", "Pandas", "NumPy", "Scikit-Learn", "Flask", "SQL"],
    keyFeatures: [
      "Synthetic Minority Over-sampling (SMOTE) and robust feature scaling",
      "ROC-AUC and Precision-Recall curve evaluation to prevent costly chargebacks",
      "Feature importance ranking highlighting top fraud indicators",
      "Lightweight microservice endpoint returning prediction scores in under 20ms"
    ],
    metrics: [
      { label: "PR-AUC Score", value: "0.94" },
      { label: "Transactions Processed", value: "284k+" },
      { label: "Latency", value: "18ms" }
    ],
    github: "https://github.com/yourusername/fraud-detection-model",
    demo: "https://fraud-detection-demo.example.com",
    date: "2023"
  },
  {
    id: "praja-seva",
    title: "Praja Seva",
    subtitle: "Multilingual citizen services and government information platform",
    category: "Web Development",
    featured: true,
    image: "https://images.unsplash.com/photo-1529107386315-e1a2ed48a620?auto=format&fit=crop&w=800&q=80",
    description: "A citizen service web application that brings government cards, welfare schemes, eligibility details, application procedures, required documents, and emergency helplines together in one accessible platform.",
    detailedDescription: "Praja Seva is a citizen-focused web application designed to make government services and welfare information easier to understand and access. The platform provides information about government cards and schemes, eligibility criteria, required documents, online and offline application procedures, and official government websites. It includes multilingual support for English, Telugu, and Hindi, allowing users to switch the complete website language. Additional features include a search system, voice-enabled chatbot, emergency helpline information, and a responsive professional interface.",
    technologies: ["HTML", "CSS", "JavaScript", "Python", "Flask"],
    keyFeatures: [
      "Government cards and welfare scheme information in one platform",
      "Eligibility criteria and required document guidance",
      "Online and offline application procedure information",
      "Direct access to official government websites",
      "Multilingual language toggle supporting English, Telugu, and Hindi",
      "Search functionality for quickly finding government services",
      "Voice-enabled chatbot for user assistance",
      "Responsive interface for desktop and mobile devices"
    ],
    metrics: [
      { label: "Languages Supported", value: "3" },
      { label: "Core Features", value: "8+" },
      { label: "Platform", value: "Web" }
    ],
    github: "https://github.com/Kalyan2025-ai/prajaseva.git",
    demo: "https://praja-seva-ihumxog64-srijesh123527s-projects.vercel.app/",
    date: "2026"
  }
];

// Helper to extract unique technologies for filter chips
export const allProjectTechnologies = [
  "All",
  "Python",
  "SQL",
  "Power BI",
  "React",
  "FastAPI",
  "Java",
  "Backend",
  "Data Analytics"
];
