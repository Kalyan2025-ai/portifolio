# Modern Data Analyst & Software Engineer Portfolio

A sleek, responsive, recruiter-ready developer portfolio website built with **React.js**, **Tailwind CSS**, and **JavaScript**. Designed specifically for B.Tech Computer Science graduates and students targeting **Data Analyst**, **Software Engineer**, and **Data-related roles**.

---

## ✨ Features

- 🌓 **Dark & Light Mode**: Default dark theme with a smooth theme toggle persisted across browser sessions.
- ⚡ **High Performance & Responsive**: Blazing fast load times with smooth animations and mobile drawer menu.
- 📂 **Centralized Data Management**: 100% decoupled content layer (`src/data/`)—update projects, skills, experience, or certifications without touching JSX components.
- 🔍 **Interactive Project Showcase**:
  - Filter projects by technology tags (Python, SQL, Power BI, FastAPI, React, Java, Backend, Data Analytics).
  - Instant live keyword search.
  - Deep-dive **Project Details Modal** displaying architecture, measurable metrics, highlights, and source/demo links.
- 📊 **Recruiter-Focused Sections**:
  - **Hero Section**: Typewriter role animation, quick stats, core stack chips, and primary CTAs.
  - **About Me**: Academic background, analytical problem-solving focus, career objective, and editable KPI cards.
  - **Categorized Skills**: Verified skills with badges (Advanced, Proficient, Familiar) without misleading percentages.
  - **Experience & Internships**: Chronological timeline detailing impact metrics and technologies.
  - **Education**: Degree, institution, CGPA, and key coursework highlights.
  - **Certifications**: Industry credentials with credential IDs and direct verification links.
  - **Achievements**: Hackathons, coding contest ratings (LeetCode, HackerRank), and awards.
  - **Interactive Resume**: One-page executive summary with direct PDF download.
  - **Validated Contact Form**: Real-time validation, copy-to-clipboard email helper, and direct communication channels.

---

## 🚀 Quick Start

### 1. Prerequisites
- Node.js (v18 or higher)
- npm or yarn

### 2. Install Dependencies
```bash
npm install
```

### 3. Start Development Server
```bash
npm run dev
```
Open [http://localhost:5173](http://localhost:5173) in your browser.

### 4. Build for Production
```bash
npm run build
```

---

## 🛠️ How to Customize Your Content

All your personal and technical data is isolated in the `src/data/` folder. You do not need to edit UI code to update your portfolio.

```text
src/data/
├── profile.js        # Name, roles, bio, contact info, social links, resume config
├── skills.js         # Categorized skills, proficiency badges, icon mapping
├── projects.js       # Projects array, metrics, tech stacks, GitHub/Demo URLs
├── experience.js     # Work history & internship timeline
├── education.js      # Degrees, colleges, CGPA, and coursework
├── certifications.js # Professional certificates and verification links
├── achievements.js   # Hackathons, coding ratings, and awards
└── index.js          # Barrel export module
```

---

### 1. Update Profile & Social Links (`src/data/profile.js`)
Edit your name, title, bio, email, and social profiles:
```javascript
export const profileData = {
  name: "Your Full Name",
  role: "Data Analyst & Software Developer",
  email: "your.email@example.com",
  phone: "+1 (555) 123-4567",
  location: "City, Country",
  socialLinks: {
    github: "https://github.com/yourusername",
    linkedin: "https://linkedin.com/in/yourusername",
  },
  resume: {
    downloadUrl: "/resume.pdf", // Place your PDF in public/resume.pdf
    fileName: "Your_Name_Resume.pdf"
  }
};
```

---

### 2. Add or Edit Projects (`src/data/projects.js`)
To add a new project, simply append an object to `projectsData`:
```javascript
{
  id: "your-project-id",
  title: "Your Project Title",
  subtitle: "Short tagline or role",
  category: "Data Analytics", // or "Backend", "Full Stack", etc.
  featured: true,
  image: "https://images.unsplash.com/...", // or local asset
  description: "Brief summary for the card...",
  detailedDescription: "In-depth overview for the popup modal...",
  technologies: ["Python", "SQL", "Power BI"],
  keyFeatures: [
    "Feature 1: Automated data cleaning pipeline",
    "Feature 2: Real-time dashboard KPI cards"
  ],
  metrics: [
    { label: "Query Speedup", value: "3.5x" },
    { label: "Accuracy", value: "95%" }
  ],
  github: "https://github.com/yourusername/project-repo",
  demo: "https://your-demo-url.com",
  date: "2024"
}
```
*Note: Category filters and technology tags will automatically include any new technologies you list here!*

---

### 3. Add or Edit Skills (`src/data/skills.js`)
To add or modify skills, edit categories or skill items:
```javascript
{
  category: "Data Analytics & BI",
  skills: [
    { name: "SQL", level: "Advanced", icon: "Database", highlight: true },
    { name: "Power BI", level: "Advanced", icon: "BarChart3", highlight: true },
    { name: "Tableau", level: "Proficient", icon: "BarChart3", highlight: false }
  ]
}
```

---

### 4. Add Experience / Internships (`src/data/experience.js`)
```javascript
{
  role: "Data Analyst Intern",
  company: "Company Name",
  location: "Location",
  duration: "Jan 2024 - Jun 2024",
  type: "Internship",
  description: "High-level summary...",
  responsibilities: [
    "Responsibility 1...",
    "Responsibility 2..."
  ],
  technologies: ["Python", "SQL", "Power BI"]
}
```

---

### 5. Replace Resume PDF
Place your actual PDF file in the `public/` directory named `resume.pdf` (or configure the file path in `src/data/profile.js`).

---

## 🌐 Deployment Guide

### Deploy to Vercel (Recommended)
1. Push your repository to GitHub.
2. Go to [Vercel](https://vercel.com/) and click **Add New Project**.
3. Import your GitHub repository.
4. Framework Preset: **Vite**
5. Click **Deploy**.

### Deploy to Netlify
1. Drag and drop the `dist/` folder into the Netlify dashboard, or connect your Git repository.
2. Build command: `npm run build`
3. Publish directory: `dist`

### Deploy to GitHub Pages
1. In `vite.config.js`, set `base: '/repository-name/'`.
2. Build with `npm run build` and push the `dist/` output to the `gh-pages` branch.

---

## 📄 License
This project is open-source and available under the [MIT License](LICENSE).
