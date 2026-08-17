/**
 * Skills Data Configuration
 * Add, remove, or modify categories and skills as needed.
 */
export const skillsData = [
  {
    category: "Data Analytics & BI",
    description: "Statistical analysis, ETL pipelines, querying & visual dashboards",
    skills: [
      { name: "SQL", level: "Advanced", icon: "Database", highlight: true },
      { name: "Pandas", level: "Advanced", icon: "Layers", highlight: true },
      { name: "NumPy", level: "Proficient", icon: "Cpu", highlight: false },
      { name: "Power BI", level: "Advanced", icon: "BarChart3", highlight: true },
      { name: "Microsoft Excel", level: "Advanced", icon: "FileSpreadsheet", highlight: false },
      { name: "Data Cleaning & ETL", level: "Proficient", icon: "Workflow", highlight: false },
      { name: "Exploratory Data Analysis", level: "Advanced", icon: "Search", highlight: false }
    ]
  },
  {
    category: "Programming Languages",
    description: "Core languages used for algorithms, data manipulation, and software development",
    skills: [
      { name: "Python", level: "Advanced", icon: "Code2", highlight: true },
      { name: "Java", level: "Proficient", icon: "Coffee", highlight: true },
      { name: "JavaScript (ES6+)", level: "Proficient", icon: "FileCode", highlight: false }
    ]
  },
  {
    category: "Web & Backend Development",
    description: "Full-stack frameworks and REST API service architectures",
    skills: [
      { name: "React.js", level: "Proficient", icon: "Component", highlight: true },
      { name: "Flask", level: "Proficient", icon: "Server", highlight: false },
      { name: "FastAPI", level: "Proficient", icon: "Zap", highlight: true },
      { name: "Spring Boot", level: "Working Knowledge", icon: "Box", highlight: false },
      { name: "HTML5", level: "Advanced", icon: "Globe", highlight: false },
      { name: "CSS3 / Tailwind CSS", level: "Proficient", icon: "Palette", highlight: false }
    ]
  },
  {
    category: "Databases & Storage",
    description: "Relational data modeling, query optimization & indexing",
    skills: [
      { name: "PostgreSQL", level: "Advanced", icon: "Database", highlight: true },
      { name: "MySQL", level: "Advanced", icon: "ServerCrash", highlight: true },
      { name: "Database Design & Normalization", level: "Proficient", icon: "LayoutGrid", highlight: false }
    ]
  },
  {
    category: "Tools & Environments",
    description: "Development environments, version control & analytical notebooks",
    skills: [
      { name: "Git", level: "Proficient", icon: "GitBranch", highlight: false },
      { name: "GitHub", level: "Proficient", icon: "Github", highlight: false },
      { name: "VS Code", level: "Advanced", icon: "Terminal", highlight: false },
      { name: "Jupyter Notebook", level: "Advanced", icon: "BookOpen", highlight: true },
      { name: "Postman", level: "Proficient", icon: "Send", highlight: false }
    ]
  },
  {
    category: "Cloud & DevOps",
    description: "Cloud computing infrastructure and deployment basics",
    skills: [
      { name: "AWS (S3, EC2, RDS)", level: "Familiar", icon: "Cloud", highlight: true },
      { name: "Docker (Basics)", level: "Familiar", icon: "Container", highlight: false },
      { name: "CI/CD Pipelines", level: "Working Knowledge", icon: "Repeat", highlight: false }
    ]
  }
];
