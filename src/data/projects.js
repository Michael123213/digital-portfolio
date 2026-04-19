export const projects = [
  {
    id: 'ai-smart-recycling',
    number: '01',
    category: 'THESIS PROJECT',
    title: 'AI-Integrated Smart Recycling Prototype',
    role: 'Lead Engineer',
    image:
      'https://images.unsplash.com/photo-1762805544550-f12a8ebceb2e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzbWFydCUyMHdhc3RlJTIwbWFuYWdlbWVudCUyMEFJJTIwdGVjaG5vbG9neXxlbnwxfHx8fDE3NzI3OTU2MTJ8MA&ixlib=rb-4.1.0&q=80&w=1080',
    overview:
      'A capstone thesis that merges artificial intelligence with sustainable waste management. The system uses computer vision to classify recyclable materials in real time, guiding users toward correct disposal and logging environmental impact data for analysis.',
    problem:
      'Improper waste segregation is a persistent challenge in Philippine communities. Most recycling bins rely entirely on user discipline, resulting in contamination and low compliance rates.',
    solution:
      'An embedded AI model (MobileNet-based CNN) is mounted on a smart bin that identifies waste categories through a camera feed. A servo mechanism then rotates to the correct compartment, and a dashboard tracks cumulative sorting statistics.',
    highlights: [
      'Real-time image classification at ~30 fps on edge hardware',
      'Achieved 91.4% accuracy across 6 waste categories',
      'Live dashboard showing waste volume, category breakdown, and environmental equivalents',
      'Offline-capable — no cloud dependency during classification',
      'Recognized as Best Thesis in the College of Engineering',
    ],
    tech: ['Python', 'TensorFlow Lite', 'OpenCV', 'Raspberry Pi 4', 'React', 'Node.js', 'Chart.js'],
    duration: '8 months',
    team: '4 members',
  },
  {
    id: 'helmetvault-iot-locker',
    number: '02',
    category: 'IOT DEVELOPMENT',
    title: 'HelmetVault: IoT Smart Helmet Locker',
    role: 'IoT & Network Security Engineer',
    image:
      'https://images.unsplash.com/photo-1696013910376-c56f76dd8178?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxJb1QlMjBzZWN1cml0eSUyMGxvY2tlciUyMFJGSUR8ZW58MXx8fHwxNzcyNzk1NjEzfDA&ixlib=rb-4.1.0&q=80&w=1080',
    overview:
      'HelmetVault is an IoT-powered smart helmet locker built for motorcycle riders at Cebu Institute of Technology - University. Motorcycle riders had no dedicated, secure storage for their helmets — leaving them on parked bikes exposed them to theft and damage. HelmetVault solves this with a PIN-authenticated locker that enforces hardware-level safety logic: the solenoid lock only engages when helmet presence is confirmed AND the door is closed. Every action is logged in real time to AWS IoT Core.',
    problem:
      'Motorcycle riders at the university park in a campus lot with no dedicated helmet storage. Students leave helmets on their bikes using only basic, unsecured methods — exposing them to theft, damage, and loss. There was no reliable storage solution, access control, or digital accountability for helmet custody.',
    solution:
      'An ESP32-based smart locker with a 4x4 keypad for PIN authentication (default: "1234", changeable via AWS commands), an HC-SR04 ultrasonic sensor for helmet presence detection, a slide switch simulating door closure, a relay-controlled solenoid lock, an SSD1306 OLED for live user feedback, and full AWS IoT Core integration. The system only locks when both helmet presence AND door closure conditions are simultaneously met. All events — lock, unlock, alert, wrong PIN — are published as JSON to AWS IoT Core every 2 seconds.',
    highlights: [
      'Smart fail-safe locking — solenoid only activates when helmet is present AND door is closed',
      '4x4 keypad PIN authentication with 3-attempt lockout and AWS alert on breach',
      'Active theft alarm — buzzer triggers immediately if door opens while in LOCKED state',
      'Full AWS IoT Core integration via MQTT — publishes JSON telemetry every 2 seconds',
      'Remote admin commands: LOCK, UNLOCK, and CHANGE_PIN via AWS IoT subscription topic',
      'OLED display guides users through every state with clear, real-time instructions',
      'AWS IoT Rule auto-controls helmet presence LED based on sensor data',
    ],
    tech: ['ESP32', 'AWS IoT Core', 'MQTT', 'HC-SR04', 'SSD1306 OLED', 'C++ (Arduino)', 'Wokwi', 'Keypad.h', 'Adafruit SSD1306'],
    duration: 'Capstone Project',
    team: 'Individual',
  },
  {
    id: 'rural-health-records',
    number: '03',
    category: 'WEB DEVELOPMENT',
    title: 'Rural Health Medical Records System',
    role: 'Head of UI Design & Front-End Developer',
    image:
      'https://images.unsplash.com/photo-1767449441925-737379bc2c4d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtZWRpY2FsJTIwaGVhbHRoY2FyZSUyMGRhc2hib2FyZCUyMGludGVyZmFjZXxlbnwxfHx8fDE3NzI3OTU2MTN8MA&ixlib=rb-4.1.0&q=80&w=1080',
    overview:
      'A web-based electronic health records (EHR) platform built for a rural health unit in Quezon Province. It digitizes patient registration, consultation history, prescription tracking, and immunization records — replacing a decades-old paper filing system.',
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
    tech: ['React', 'Laravel', 'MySQL', 'Tailwind CSS', 'PHP', 'Figma'],
    duration: '6 months',
    team: '5 members',
  },
  {
    id: 'law-firm-platform',
    number: '04',
    category: 'WEB PLATFORM',
    title: 'Law Firm Web Platform',
    role: 'Front-End Developer & UI Designer',
    image:
      'https://images.unsplash.com/photo-1528747008803-f9f5cc8f1a64?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsYXclMjBmaXJtJTIwd2Vic2l0ZSUyMGxlZ2FsJTIwdGVjaG5vbG9neXxlbnwxfHx8fDE3NzI3OTcyMDV8MA&ixlib=rb-4.1.0&q=80&w=1080',
    overview:
      'A professional web platform for a law firm, designed to establish a strong digital presence, showcase practice areas, and streamline client intake. The site balances authoritative legal branding with a modern, accessible user experience.',
    problem:
      'The firm had no online presence and relied entirely on referrals. Potential clients could not find information about their services, attorneys, or how to initiate contact — limiting reach and first impressions.',
    solution:
      'A custom-designed marketing site with a compelling hero, attorney profiles, detailed practice area pages, a client intake form with email routing, and an integrated blog for legal content marketing. The design uses a refined dark-and-gold palette communicating trust and expertise.',
    highlights: [
      'Pixel-perfect Figma-to-code implementation',
      'Client intake form with automated email routing to case managers',
      'SEO-optimized structure with semantic HTML and meta management',
      'Attorney profile pages with individual biography and expertise cards',
      'Lighthouse score: 97 Performance · 100 Accessibility · 98 Best Practices',
    ],
    tech: ['React', 'Next.js', 'Tailwind CSS', 'Figma', 'Resend API', 'Vercel'],
    duration: '3 months',
    team: '2 members',
  },
]
