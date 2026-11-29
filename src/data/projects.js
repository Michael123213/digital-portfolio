export const projects = [
  {
    id: 'ai-smart-recycling',
    number: '01',
    category: 'IOT & COMPUTER VISION INTEGRATION',
    title: 'PARecycle — AI-Integrated Smart Recycling System',
    role: 'Lead Hardware-Software Engineer & System Architect',
    image: 'https://lh3.googleusercontent.com/d/1CbGLCUCdVSYJoG-YzYi1Y_KSKvYSiqJ0',
    videos: [
      'https://drive.google.com/file/d/1dpauwf0Oo5P__Lls3qG43bV3oRPMHIer/preview',
      'https://drive.google.com/file/d/19jCUGmsERn8YqDpvoAaVWEhJ9roOgJos/preview',
    ],
    overview:
      'Engineered a smart recycling unit that validates PET plastic bottles using lightweight AI image recognition before triggering automated shredding and extrusion mechanisms. Integrated real-time IoT monitoring for operational status and fill levels, and secured incubation support under Silliman University SINERGY TBI after a successful capstone defense.',
    problem:
      'PET plastic sorting and recycling is largely manual and labor-intensive, making it difficult to scale. Inconsistent sorting leads to contaminated batches that cannot be cleanly extruded into reusable filament.',
    solution:
      'A full pipeline from intake to output: a YOLOv8 model running on-device (Raspberry Pi 4 via NCNN) classifies incoming plastic, a servo-actuated gate routes it to the correct channel, and an ESP32-controlled dual-zone extruder melts and forms rPET filament at precisely maintained temperatures — all coordinated through a web dashboard. Backend services (FastAPI) and the dashboard front-end (SvelteKit) were built by teammates.',
    highlights: [
      'Originated the project concept and led a three-person team through the full development cycle',
      'Built the complete CV pipeline: dataset curation and annotation in Roboflow, YOLOv8 training in Google Colab, and on-device deployment to Raspberry Pi 4 via NCNN',
      'Developed dual-zone PID firmware on ESP32 for a 200W heating-barrel extruder — independently holding 215 °C and 255 °C with a three-layer safety safeguard system',
      'Designed the operator dashboard UI/UX and overall system workflow',
      'Full pipeline: CV sorting → servo-actuated gate routing → dual-zone PID extrusion → gravity-fed, water-quenched rPET filament output',
      'Secured incubator support under Silliman University SINERGY Technology Business Incubator (TBI) post-defense',
    ],
    tech: ['YOLOv8', 'Roboflow', 'NCNN', 'Raspberry Pi 4', 'ESP32', 'Embedded C/C++', 'PID Control', 'Google Colab', 'FastAPI', 'SvelteKit'],
    duration: '2026',
    team: '3 members (Team PAR)',
  },
  {
    id: 'komfy-library',
    number: '02',
    category: 'AI WORKFLOW AUTOMATION',
    title: 'Zero-Touch E-Certificate & Data Cleaning Pipeline',
    role: 'Automation Developer & SK Councilor',
    image: 'https://lh3.googleusercontent.com/d/1VF2qcLkltcgqBJrs_xdNLj1lrcx1cRCs',
    overview:
      'Built an automated credentialing pipeline for council-hosted community seminars. The workflow uses AI text processing to clean attendee input, correct capitalization and typos, dynamically generate PDF certificates, and deliver them by email after form submission.',
    problem:
      'Library systems often have clunky, hard-to-maintain interfaces with no clear separation between patron and admin flows. The team needed a well-structured, role-based web app that could handle the full borrow lifecycle and be tested thoroughly across every user role.',
    solution:
      'A layered ASP.NET MVC application with Razor-rendered views, cookie-persisted dark mode via CSS variable theming, and jQuery-powered interactivity. Role-based access controls separate the patron experience (catalog, borrowing, reviews, recommendations) from the admin experience (catalog management, analytics, reports). Select interactive components were built in React.',
    highlights: [
      'Built responsive UI across catalog, borrowing, reviews, and reports modules using ASP.NET Razor and Bootstrap 5',
      'Implemented custom CSS-variable theming with cookie-persisted dark mode across the app',
      'Handled AJAX, notifications, and form validation with jQuery, Toastr.js, and jQuery Validate',
      'Built select interactive components in React alongside the Razor/MVC stack',
      'QA across role-based access, the full borrow → overdue → return lifecycle, uploads, pagination, and multi-field search',
    ],
    tech: ['Activepieces', 'n8n', 'AI Text Processing', 'Webhooks', 'Mail APIs', 'PDF Generation'],
    duration: '2026',
    team: 'Alliance PH Jumpstart Program',
  },
  {
    id: 'rural-health-records',
    number: '03',
    category: 'SOCIAL MEDIA MANAGEMENT & VISUAL DESIGN',
    title: 'SK San Sebastian Public Engagement & Digital Campaigns',
    role: 'Social Media Manager & SK Councilor',
    image:
      'https://images.unsplash.com/photo-1767449441925-737379bc2c4d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtZWRpY2FsJTIwaGVhbHRoY2FyZSUyMGRhc2hib2FyZCUyMGludGVyZmFjZXxlbnwxfHx8fDE3NzI3OTU2MTN8MA&ixlib=rb-4.1.0&q=80&w=1080',
    overview:
      'Directed visual layouts and authored AI-assisted campaign copy for official youth council announcements, local sports festivals, environmental initiatives, and youth assembly programs.',
    problem:
      'The health unit managed thousands of paper records, making it difficult to retrieve patient history quickly during consultations and impossible to generate barangay-level health statistics for DOH reporting.',
    solution:
      'A full-stack EHR system with role-based access control: doctors, nurses, and administrators each see a tailored interface. Records are searchable by name, birthdate, or case number, and automated report generation exports DOH-formatted CSV summaries.',
    highlights: [
      'Reduced patient look-up time from ~5 minutes (paper) to under 10 seconds',
      'Role-based access: Admin, Doctor, Nurse, and Encoder roles',
      'Automated DOH monthly report generation (CSV export)',
      'Immunization tracker with overdue-alert flagging',
      'Fully responsive — works on the clinic\'s older tablet hardware',
    ],
    tech: ['Canva', 'Generative AI', 'Prompt Engineering', 'Social Media Analytics'],
    duration: '6 months',
    team: '5 members',
  },
  {
    id: 'law-firm-platform',
    number: '04',
    category: 'WEB PLATFORM',
    title: 'Abigail Miller Law Office Website',
    role: 'AI Automation & Web Developer',
    image: 'https://lh3.googleusercontent.com/d/1gH1F-KRuAYbc9qHhGwEwetn2-PqP3VnR',
    overview:
      'A complete marketing website for a law practice, featuring a custom AI legal assistant integrated directly into the site. The project was owned end to end — from UI/UX design and front-end development through domain/DNS setup and production deployment on Vercel.',
    problem:
      'The firm had no online presence and relied entirely on referrals. Potential clients could not find information about their services or how to get in touch — and there was no scalable way to handle initial inquiries without attorney time.',
    solution:
      'A responsive Next.js marketing site paired with an in-browser AI legal assistant powered by Groq/Llama. The assistant answers general questions about the firm and its services, with system-prompt guardrails that keep it within scope and prevent it from giving actual legal advice — a critical compliance and liability requirement for any law practice.',
    highlights: [
      'Built a fully responsive marketing site from scratch using Next.js, deployed on Vercel',
      'Engineered an in-browser AI legal assistant powered by Groq/Llama for 24/7 client engagement',
      'Implemented system-prompt guardrails to prevent out-of-scope legal advice — addressing key compliance and liability requirements',
      'Handled full delivery pipeline: UI/UX design, development, domain/DNS setup, and production deployment',
    ],
    tech: ['Next.js', 'Groq', 'Llama', 'Tailwind CSS', 'Vercel'],
    duration: 'Early 2026',
    team: 'Individual',
    demo: 'https://millerlawoffice.me/',
  },
]
