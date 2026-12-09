# Darshan Chauhan — Portfolio

A clean, responsive personal portfolio built with **React + Vite + Tailwind CSS v4**.

## Design System
- **Themes:** Warm Cream (light) + Roasted Espresso (dark), toggled via pill control
- **Accent:** Burnished Copper `#D95D28`
- **Fonts:** Syne (display) · Manrope (body) · Space Mono (labels/mono)
- **Icons:** Material Symbols Outlined

## Project Structure
```
darshan-portfolio/
├── index.html                    ← Entry HTML with font preloads
├── vite.config.js                ← Vite + Tailwind CSS v4 plugin
├── vercel.json                   ← Vercel SPA routing
├── public/
│   ├── staticwebapp.config.json  ← Azure Static Web Apps routing
│   └── assets/
│       ├── profile.jpg           ← ADD: your profile photo
│       ├── resume.pdf            ← ADD: your resume
│       ├── project-1.jpg         ← ADD: project screenshots
│       ├── project-2.jpg
│       └── project-3.jpg
└── src/
    ├── main.jsx                  ← React root mount
    ├── App.jsx                   ← Theme state + layout orchestration
    ├── index.css                 ← CSS custom properties + Tailwind import
    ├── data/
    │   └── portfolioData.js      ← All content (fill in Prompt 2)
    └── components/
        ├── Navbar.jsx            ← Sticky nav + theme toggle + mobile menu
        ├── Hero.jsx              ← Split hero with portrait + CTAs
        ├── Education.jsx         ← Timeline with milestone cards
        ├── Experience.jsx        ← Editorial role rows
        ├── Skills.jsx            ← Skill cards by category
        ├── Projects.jsx          ← Filterable project grid
        ├── Contact.jsx           ← Dark-bg contact form
        └── Footer.jsx            ← Footer with back-to-top
```

## Development
```bash
npm run dev      # localhost:5173
npm run build    # production build → dist/
npm run preview  # preview production build
```

## Deployment

### Vercel
1. Push repo to GitHub
2. Import on [vercel.com](https://vercel.com) — auto-detects Vite
3. Build command: `npm run build`, output: `dist`

### Azure Static Web Apps
1. Push repo to GitHub
2. Create a **Static Web App** resource in Azure Portal
3. Connect to your GitHub repo — workflow file is auto-generated
4. App location: `/darshan-portfolio`, output: `dist`

## Next Steps (Prompt 2)
- Fill in `src/data/portfolioData.js` with real personal data
- Add `public/assets/profile.jpg`, `resume.pdf`, project images
- Wire contact form to EmailJS / Formspree
- Add animations (Framer Motion or CSS transitions)
