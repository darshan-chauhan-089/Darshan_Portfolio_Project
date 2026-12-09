# MASTER PROJECT CONTEXT & DEVELOPER GUIDE
**Project:** Darshan Chauhan — Developer Portfolio  
**Target:** Darshan Chauhan (Computer Engineering Undergrad & Full Stack MERN Developer)  
**Design Persona:** *Atelier Technologist* (Swiss International Typographic Style + High-End Digital Engineering)  
**Last Updated:** November 2026  

---

## 1. Quick Start for AI Models & Developers

If you are a new AI model or engineer continuing this project, read this section first:

1. **Repository Core:** Built with **React 19**, **Vite**, **Tailwind CSS v4**, and custom CSS design tokens.
2. **Current Build Status:** `npm run build` is passing cleanly with zero warnings or errors.
3. **Primary Data Source:** `src/data/portfolioData.js` contains all structured user details, projects, skills, education, and links.
4. **Theme Architecture:** Persisted in `localStorage` under key `portfolio-theme` (default: `'dark'`). Document class `dark` is toggled on `<html>`. The root background and text colors leverage CSS custom properties (`--espresso-base`, `--cream-base`, etc.).
5. **Static Assets:** Located in `src/assets/` (`profile.jpeg`, `Darshan_Chauhan_Resume.pdf`, project placeholders) and `public/assets/`.

---

## 2. Personal Context: Darshan Chauhan

### 2.1 Personal & Contact Details
- **Full Name:** Darshan Chauhan
- **Monogram:** `DC`
- **Current Role:** Computer Engineering Student • Full Stack MERN Developer • Aspiring Software Engineer
- **College:** Vishwakarma Government Engineering College (VGEC), Chandkheda, Ahmedabad
- **University:** Gujarat Technological University (GTU)
- **Degree:** Bachelor of Engineering (B.E.) in Computer Engineering
- **Duration:** August 2023 – March 2027
- **Current CPI / CGPA:** `7.54 CGPA`
- **Location:** Ahmedabad, Gujarat, India (Open to Remote & On-site)
- **Email:** `darshanchauhan089@gmail.com`
- **Phone:** `+91 7284973380`
- **Status Badge:** `Open to software engineering opportunities`

### 2.2 Online & Media Profiles
- **GitHub:** [github.com/darshan-chauhan-089](https://github.com/darshan-chauhan-089)
- **LinkedIn:** [linkedin.com/in/darshan-chauhan-5b9023276/](https://www.linkedin.com/in/darshan-chauhan-5b9023276/)
- **YouTube:** [youtube.com/@theeveryonehere](https://www.youtube.com/@theeveryonehere) (The Everyone Here — 400+ subscribers)
- **Resume:** Bundled in `src/assets/Darshan_Chauhan_Resume.pdf` and `public/assets/resume.pdf`

---

## 3. Design System: *Atelier Technologist*

The design balances Swiss typographic discipline with experimental digital engineering.

### 3.1 Color Palette
| Token | Light Theme (Warm Cream / Almond) | Dark Theme (Roasted Espresso) |
|---|---|---|
| **Base Canvas** | `--cream-base` (`#F6F2EB`) | `--espresso-base` (`#16100C`) |
| **Surface** | `--cream-surface` (`#EFE8DE`) | `--espresso-surface` (`#201712`) |
| **Cards & Panels** | `--cream-card` (`#E5DCD0`) | `--espresso-card` (`#2C201A`) |
| **Elevated Surface** | `--cream-elevated` (`#DBD1C3`) | `--espresso-elevated` (`#382A22`) |
| **Headlines** | `--espresso-headline` (`#221610`) | `--offwhite-headline` (`#FAF5EE`) |
| **Body Prose** | `--espresso-body` (`#3A271E`) | `--almond-body` (`#D9CBC0`) |
| **Muted Metadata** | `--espresso-muted` (`#685144`) | `--taupe-muted` (`#AA998C`) |
| **Hairline Borders** | `rgba(58, 39, 30, 0.12)` | `rgba(250, 245, 238, 0.10)` |

### 3.2 Accent Color (Vibrant Burnished Copper)
- **Base Copper:** `--copper` (`#D95D28`)
- **Hover Copper:** `--copper-hover` (`#E56D38`)
- **Dark Copper:** `--copper-dark` (`#BF4C1B`)
- **Glow Shadow:** `rgba(217, 93, 40, 0.28)`

### 3.3 Typography Triad
1. **Syne** (`display-xl`, `display-lg`, `headline-lg`, `headline-md`): Avant-garde geometric sans-serif for impactful names, project titles, and section headers.
2. **Manrope** (`body-lg`, `body-md`, `body-sm`, `headline-sm`): Ultra-legible sans-serif for narrative body copy, descriptions, and paragraphs.
3. **Space Mono** (`label-md`, `label-sm`): Monospace uppercase layer for status chips, live indices (`[ 01 ]`), timelines, technology tags, and pill buttons.

---

## 4. Completed Work & Architecture Breakdown

### 4.1 Data Layer (`src/data/portfolioData.js`)
- Replaced all placeholders with Darshan's verified information.
- Defined:
  - `personal`: Name, role, bios, links, contacts.
  - `education`: VGEC, GTU, CPI 7.73.
  - `experience`: Tutoring & YouTube content creation.
  - `positions`: IEEE Web Master, E-Cell Core Member.
  - `skills`: Categorized into languages, frameworks, databases, tools, and current learning topics.
  - `projects`: Detailed entries for JanAwaaz, Trading Platform, Wandurlust, and SensePick.
  - `contact`: Personalized outreach message and subjects.

### 4.2 Application Shell & Layout (`src/App.jsx` & `src/index.css`)
- Initialized theme state reading from `localStorage` (`'dark'` default).
- Attached listener to toggle class `.dark` on `document.documentElement`.
- Configured smooth 300ms CSS transitions on theme switches.
- **Section Order:**
  1. Hero (`Hero.jsx`)
  2. Language & Skills (`Skills.jsx` — `[ 01 ]`)
  3. Projects (`Projects.jsx` — `[ 02 ]`)
  4. Education (`Education.jsx` — `[ 03 ]`)
  5. Certifications & Experience (`Experience.jsx` — `[ 04 ]`)
  6. Contact (`Contact.jsx` — `[ 05 ]`)
- Standardized `scroll-mt-20` and unified section padding across all sections for exact alignment under the fixed 80px navbar.

### 4.3 Navigation (`src/components/Navbar.jsx`)
- Monogram icon (`DC`) as clean home anchor.
- Main links order: **Skills** (`#skills`), **Projects** (`#projects`), **Education** (`#education`), **Certifications** (`#certifications`), **Contact** (`#contact`).
- Dynamic IntersectionObserver (`rootMargin: '-80px 0px -40% 0px'`) for precise active section link highlighting.
- Icon-only Sun / Moon theme toggle without text labels.
- Resume download button (`<download_icon> RESUME`) linking to PDF download.
- Responsive mobile drawer menu.

### 4.4 Hero Section (`src/components/Hero.jsx`)
- Status Pill: `Open to software engineering opportunities`.
- Headline: Sculpted typography with copper left-accent line.
- Tagline: `FULL STACK WEB DEVELOPER · COMPUTER ENGINEERING STUDENT 2027` (both bold).
- Location: `Ahmedabad, Gujarat, India • Remote`.
- Bio: Updated comprehensive professional summary highlighting React, Node, Express, MongoDB, Dockerized deployments, backend systems, and Java.
- Media Actions: View Resume, Download Resume, GitHub, LinkedIn.
- Framed Portrait: Clean enlarged boundary frame with no overlay tags or bottom metadata, balanced with the left column.

### 4.5 Skills & Tools Section (`src/components/Skills.jsx` & `src/components/FloatingSkillsConstellation.jsx`)
- Section Index: `[ 01 ] Skills & Tools`.
- Interactive Floating Skills Constellation modeled after modern developer radars (LeetCode inspired).
- 100% viewport-balanced single-screen view with 68px bubbles, authentic SVGs, and bottom inspection HUD.

### 4.6 Projects Showcase (`src/components/Projects.jsx`)
- Section Index: `[ 02 ] Projects`.
- Exactly 3 project cards in a single horizontal row on desktop (`lg:grid-cols-3`).
- Fully removed image preview/box to maximize technical information density.
- Continuous floating `LIVE DEMO` button (`animate-demo-float`) and GitHub repo links.

### 4.7 Education Section (`src/components/Education.jsx`)
- Section Index: `[ 03 ] Education`.
- Degree: B.E. in Computer Engineering, VGEC (GTU).
- Highlight: Prominent `CGPA 7.54` badge aligned in the available right-hand space.
- Academic summary emphasizing DSA, DBMS, OS, Computer Networks, full-stack development, and technical community leadership.

### 4.8 Certifications & Experience Section (`src/components/Experience.jsx`)
- Section Index: `[ 04 ] Certifications & Experience` (anchors: `#certifications` & `#experience`).
- Organized into two visual subsections:
  1. **Certifications & Technical Development:**
     - NPTEL · IIT Kharagpur — *Introduction to Algorithms and Analysis* (`Jul 2025 – Oct 2025`), prominently featuring **87% · Elite · Top 1%**.
     - NPTEL · IIT Madras — *Python for Data Science* (`Jul 2025 – Aug 2025`), prominently featuring **76% · Elite**.
     - Microsoft Certified — *Azure Cloud Experience* (`2024`).
  2. **Positions of Responsibility:**
     - IEEE Student Branch, VGEC — Web Master & Core Member (`Jul 2025 – Jan 2026`).
- Clean timeline cards with score achievements and technical tag chips.

---

## 5. Projects Inventory (To be verified/maintained)

1. **JanAwaaz (Real-time Civic Issue Verification Platform)**
   - **Achievement:** Selected in Top 12 Teams at HackTheSpring / Geek HackX Hackathon.
   - **Stack:** React.js, Node.js, Express.js, MongoDB (2dsphere geospatial indexing), Socket.io, Tailwind CSS, JWT, Cloudinary.
   - **Features:** 10km radius-based verification notifications, GeoJSON mapping, admin verification workflow.
2. **Online Trading & Investment Platform**
   - **Stack:** MERN Stack, REST APIs, Bootstrap / Tailwind.
   - **Features:** Holdings, positions, watchlist, wallet, and simulated pseudo-live LTP price generator.
3. **Wandurlust (Accommodation Platform)**
   - **Stack:** Node.js, Express.js, MongoDB, EJS / React, Bootstrap.
   - **Features:** Full CRUD, image uploads, review ratings, interactive map integration.
4. **SensePick (Smart Product Price Comparator)**
   - **Stack:** Node.js, Puppeteer.js.
   - **Features:** Multi-platform price scraping across Amazon, Flipkart, and Croma.

---

## 6. Project Directory Map

```text
Darshan_Portfolio_Project/
├── docs/
│   └── MASTER_PROJECT_CONTEXT.md    <-- THIS MASTER FILE
├── PROJECT_CONTEXT.md               <-- Root quick-reference
├── Personal_Portfolio_Template/
│   ├── DESIGN.md                    <-- Design token specs
│   └── code.html                    <-- Pure HTML/Tailwind reference design
├── public/
│   └── assets/
│       ├── resume.pdf
│       └── profile.jpg
├── src/
│   ├── assets/
│   │   ├── Darshan_Chauhan_Resume.pdf
│   │   └── profile.jpeg
│   ├── components/
│   │   ├── Navbar.jsx               <-- [COMPLETED]
│   │   ├── Hero.jsx                 <-- [COMPLETED]
│   │   ├── Education.jsx            <-- [COMPLETED]
│   │   ├── Experience.jsx           <-- [COMPLETED]
│   │   ├── Skills.jsx               <-- [COMPLETED] Standalone 100% Viewport-Optimized Constellation
│   │   ├── FloatingSkillsConstellation.jsx <-- [COMPLETED] Scaled 68px bubbles & cohesive canvas
│   │   ├── TechIcons.jsx            <-- [COMPLETED] Authentic brand SVGs
│   │   ├── Projects.jsx             <-- [COMPLETED] 3-card horizontal layout with animated Live Demo
│   │   ├── Contact.jsx
│   │   └── Footer.jsx
│   ├── data/
│   │   └── portfolioData.js         <-- [COMPLETED] Source of truth
│   ├── App.jsx                      <-- Theme provider & layout
│   ├── index.css                    <-- CSS variables, base styles & float keyframes
│   └── main.jsx
├── index.html
├── package.json
└── vite.config.js
```

---

## 7. Skills Constellation & Arsenal Implementation Details

- **Component:** `src/components/FloatingSkillsConstellation.jsx` is the primary interactive element in `src/components/Skills.jsx`.
- **Viewport Optimization:** Scaled down vertical height and widened horizontal canvas (`max-w-7xl`, canvas `h-[390px]–[470px]`) so the entire constellation (title, filters, bubbles, and bottom inspection HUD) fits completely on a standard 1080p screen at 100% zoom without any vertical scrolling.
- **Bubble Dimensions & Spacing:** Bubble sizes streamlined to uniform 68px diameter with 20px SVG icons and crisp monospace labels. Coordinates brought into a closer, cohesive constellation cluster (y: 14% to 74%) preventing collisions with the bottom HUD.
- **Fluid Floating Motion:** 4 independent GPU-accelerated CSS keyframes (`float-a`, `float-b`, `float-c`, `float-d`) with calibrated 4px–6px gentle floating vectors and randomized durations (6.2s–8.3s). Full support for `prefers-reduced-motion`.
- **Interactive Inspection HUD:** Category filters (All, Languages, Frontend, Backend, Databases, Cloud & DevOps, CS Fundamentals) plus an interactive bottom inspection bar showing active skill name, category, and proficiency level on hover or click.
- **Old Section Cleanup:** Removed the legacy 2-column cards and learning section so the interactive constellation stands cleanly as the sole, modern Skills showcase.

---

## 8. Projects Showcase Redesign Details

- **Component:** `src/components/Projects.jsx` and updated `src/data/portfolioData.js`.
- **3-Card Horizontal Row:** Displays exactly 3 featured projects in a single horizontal row on desktop (`lg:grid-cols-3`), 2 columns on tablet (`md:grid-cols-2`), and 1 column on mobile (`grid-cols-1`).
- **No Image/Preview Area:** Removed placeholder terminal/image box completely, dedicating the entire card area to information, clear titles, descriptions, and technology tags.
- **Professional Rewritten Descriptions:**
  - *JanAwaaz:* Real-time civic-tech reporting, geospatial filtering with MongoDB 2dsphere, and Socket.IO notifications within 10km radius.
  - *Online Trading & Investment Platform:* Full-stack MERN trading simulator with portfolio management and database-driven historical price-update engine.
  - *Wandurlust:* Full-stack accommodation platform with complete CRUD, Passport.js authentication, interactive maps, and Cloudinary image handling.
- **Comprehensive Tech Tags:** Displays all relevant verified technologies per project as compact monospace pills.
- **Card Footer & Animated Live Demo:**
  - Bottom-left: Authentic GitHub link with icon.
  - Bottom-right: Live Demo button featuring a smooth vertical float animation (`animate-demo-float`, 3.5px travel) with staggered delay offsets per card (0s, 0.75s, 1.5s).
  - JanAwaaz preserves the prominent `Top 12 Finalist` badge with trophy icon.

---

## 9. Next Actions for Any Developer / AI Model

When continuing work on this codebase:
1. **Contact Component (`src/components/Contact.jsx`):** Verify email mailto link or contact form integration with Darshan's email (`darshanchauhan089@gmail.com`).
2. **Footer Component (`src/components/Footer.jsx`):** Ensure social and portfolio links match `portfolioData.js`.
3. **Build Verification:** Always execute `npm run build` after changes to ensure zero TypeScript/Vite bundle regressions.
