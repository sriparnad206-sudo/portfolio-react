export const PROFILE = {
  brandMark: "SD",
  firstName: "Sriparna",
  lastName: "Dutta",
  fullName: "Sriparna Dutta",
  roles: [
    "Graphic Designer & Web Developer",
    "Logo, Poster & Thumbnail Designer",
    "React.js & Canva Visual Creator",
    "BCA Student • Kolkata, India",
  ],
  tagline:
    "A Kolkata-based graphic designer and web developer crafting memorable logos, posters, and thumbnails in Canva alongside responsive HTML, CSS, JavaScript, and React interfaces.",
  aboutLead:
    "I'm Sriparna Dutta, a graphic designer and web developer (BCA student at Brainware University, 2024–2027) based in Barasat, Kolkata.",
  aboutBio: [
    "My design focus centers on visual hierarchy, typography, and color harmony—designing custom logos, promotional posters, and high-click thumbnails in Canva that communicate clearly and memorably.",
    "Beyond graphic design, I build responsive websites and user interfaces using HTML5, CSS3, JavaScript, and React.js, alongside Node.js, Python, and MongoDB. I am currently seeking internship opportunities to contribute creative and technical value.",
  ],
  aboutDetails: [
    {
      label: "Specialties",
      value: "Logo, Poster & Thumbnail Design, Canva, Frontend UI & React.js",
    },
    {
      label: "Education",
      value: "BCA at Brainware University (2024–2027, CGPA: 7.90/10)",
    },
    {
      label: "Location & Languages",
      value: "Barasat, Kolkata 700124 • Bengali, English, Hindi",
    },
  ],
  portrait: "./assets/profile.jpg",
  heroBg: "./assets/hero-bg.jpg",
};

export const MARQUEE_ITEMS = [
  "Logo Design",
  "Poster Design",
  "Thumbnail Design",
  "Motion Graphics",
  "Canva Studio",
  "React.js",
  "Node.js",
  "HTML5 & CSS3",
  "Kolkata, India",
];

export const VALUE_PILLARS = [
  {
    tag: "Role Ready",
    title: "Internships & Junior Roles",
    description:
      "Available for Graphic Design and Web Developer roles (On-site in Kolkata, Hybrid, or Remote).",
  },
  {
    tag: "Hybrid Workflow",
    title: "Design-to-Code Delivery",
    description:
      "Capable of designing promotional graphics in Canva and translating layouts into clean HTML, CSS, and React.",
  },
  {
    tag: "Academic Track",
    title: "7.90 CGPA • Team Ready",
    description:
      "Consistent BCA academic performance with active participation in college technical and team events.",
  },
  {
    tag: "Communication",
    title: "Multilingual Collaboration",
    description:
      "Clear presentation and client communication in English, Bengali, and Hindi.",
  },
];

export const SKILLS = [
  {
    num: "01",
    title: "Graphic & Brand Design",
    description:
      "Designing memorable logos, eye-catching posters, and click-worthy thumbnails in Canva.",
    meterLabel: "Logos, Posters, Thumbnails & Canva",
    level: 92,
    tags: [
      "Logo Design",
      "Poster Design",
      "Thumbnail Design",
      "Canva (Graphic Design)",
      "Typography & Color",
    ],
  },
  {
    num: "02",
    title: "Frontend & UI Development",
    description:
      "Translating visual concepts into responsive, interactive web interfaces with clean semantic code.",
    meterLabel: "HTML5, CSS3, JS & React.js",
    level: 90,
    tags: ["HTML5", "CSS3", "JavaScript", "React.js", "Responsive UI"],
  },
  {
    num: "03",
    title: "Programming & Professional Skills",
    description:
      "Building application workflows and APIs paired with strong teamwork and communication.",
    meterLabel: "Node.js, Python & MongoDB",
    level: 82,
    tags: [
      "Node.js",
      "Express.js",
      "Python",
      "Mongo DB",
      "MS Office",
      "Communication",
    ],
  },
];

export const PROJECTS = [
  {
    id: "visual-theory-logo",
    category: "design",
    image: "./assets/logo-visual-theory.png",
    alt: "Visual Theory Digital Design logo featuring geometric chameleon and color wheel emblem by Sriparna Dutta",
    isLogo: true,
    badges: ["Logo Design", "Brand Identity"],
    title: "Visual Theory — Brand Logo",
    description:
      "Custom digital design studio logo for Visual Theory, pairing a geometric chameleon emblem, spectrum color-wheel eye, and fluid 'V' swoosh mark with clean typography.",
    role: "Graphic & Logo Designer",
    tools: "Canva, Logo Design, Color Theory, Typography",
    linkText: "View Full Logo →",
    linkHref: "./assets/logo-visual-theory.png",
  },
  {
    id: "coffee-poster",
    category: "design",
    image: "./assets/poster-coffee.jpg",
    alt: "Coffee — Good Days Start Here promotional graphic design poster by Sriparna Dutta",
    isPoster: true,
    badges: ["Poster Design", "Canva Graphic Design"],
    title: "Coffee — Promotional Poster",
    description:
      "An original promotional poster designed in Canva featuring split cream-and-black contrast, custom coffee-bean line patterns, bold display typography, and warm product composition.",
    role: "Graphic Designer",
    tools: "Canva, Typography, Visual Composition",
    linkText: "View Full Poster →",
    linkHref: "./assets/poster-coffee.jpg",
  },
  {
    id: "burger-poster",
    category: "design",
    image: "./assets/poster-burger.jpg",
    alt: "Super Delicious Burger promotional food poster in orange and black by Sriparna Dutta",
    isPoster: true,
    badges: ["Poster Design", "Food Campaign"],
    title: "Super Delicious Burger — Poster",
    description:
      "High-contrast orange-and-black split promotional food poster with stacked 'BURGER' display typography, crisp product cutout, and free home delivery callout.",
    role: "Graphic Designer",
    tools: "Canva, Poster Layout, Typography",
    linkText: "View Full Poster →",
    linkHref: "./assets/poster-burger.jpg",
  },
  {
    id: "rose-poster",
    category: "design",
    image: "./assets/poster-rose.jpg",
    alt: "ROSE The Flower of Beauty and Pain editorial typography poster by Sriparna Dutta",
    isPoster: true,
    badges: ["Poster Design", "Editorial Art"],
    title: "ROSE — Editorial Typography Poster",
    description:
      "Moody deep-crimson editorial poster titled 'ROSE — The Flower of Beauty and Pain', blending textured serif display type, poetic copy alignment, and dramatic floral lighting.",
    role: "Graphic Designer",
    tools: "Canva, Editorial Typography, Photo Compositing",
    linkText: "View Full Poster →",
    linkHref: "./assets/poster-rose.jpg",
  },
  {
    id: "fresh-salad-motion",
    category: "motion",
    video: "./assets/motion-graphic.mp4",
    alt: "Fresh Salad vertical motion graphic reel designed by Sriparna Dutta",
    isPoster: true,
    badges: ["Motion Graphic", "1080 × 1920 Reel"],
    title: "Fresh Salad — Motion Graphic Reel",
    description:
      "Vertical 8-second promotional motion graphic for Fresh Salad featuring animated diagonal green panels, sliding bowl and leaf transitions, and kinetic text reveals.",
    role: "Motion & Graphic Designer",
    tools: "Canva Motion Graphics, Video Transitions, Kinetic Type",
    linkText: "Open Full Video →",
    linkHref: "./assets/motion-graphic.mp4",
  },
  {
    id: "vitamin-c-motion",
    category: "motion",
    video: "./assets/motion-vitamin-c.mp4",
    alt: "Vitamin C Natural Serum skincare promotional motion graphic designed by Sriparna Dutta",
    isPoster: true,
    badges: ["Motion Graphic", "Product Reel"],
    title: "Vitamin C — Natural Serum Reel",
    description:
      "Vertical 10-second skincare product motion graphic featuring animated citrus splash reveals, floating Vitamin C droplet graphics, and callout annotations on a clean cream canvas.",
    role: "Motion & Graphic Designer",
    tools: "Canva Motion Graphics, Product Compositing, Kinetic Type",
    linkText: "Open Full Video →",
    linkHref: "./assets/motion-vitamin-c.mp4",
  },
  {
    id: "diet-planner",
    category: "frontend",
    image: "./assets/project-diet.jpg",
    alt: "FitMeal Planner — Diet Planner personalized nutrition and BMI web app by Sriparna Dutta",
    isContain: true,
    badges: ["May – June 2026", "HTML, CSS, JS"],
    title: "Diet Planner",
    description:
      "Implemented personalized meal planning, BMI calculation, calorie tracking, and healthy diet recommendations with an intuitive dark-mode UI and smooth mobile-friendly navigation.",
    role: "Frontend Developer & UI Designer",
    tools: "HTML5, CSS3, JavaScript, Dark Mode UI",
    linkText: "View on GitHub →",
    linkHref: "https://github.com/sriparnad206-sudo",
  },
  {
    id: "mediavault",
    category: "frontend",
    image: "./assets/project-mediavault.jpg",
    alt: "Photo Gallery MediaVault React web application interface built by Sriparna Dutta",
    isContain: true,
    badges: ["August 2026", "React.js, HTML, CSS"],
    title: "Photo Gallery — MediaVault",
    description:
      "Built reusable React components and dynamic image rendering with a clean, user-friendly interface designed for effortless photo browsing.",
    role: "React Frontend Developer",
    tools: "React.js, JavaScript, HTML5, CSS3",
    linkText: "View on GitHub →",
    linkHref: "https://github.com/sriparnad206-sudo",
  },
  {
    id: "dineflow",
    category: "fullstack",
    image: "./assets/project-dineflow.jpg",
    alt: "DineFlow Restaurant Management System dashboard interface built by Sriparna Dutta",
    isContain: true,
    badges: ["Full Stack", "Node.js, Express, Angular"],
    title: "DineFlow – Restaurant Management System",
    description:
      "A restaurant management web application supporting table booking, order, menu, and customer management alongside a responsive admin dashboard with analytics.",
    role: "Full-Stack Web Developer",
    tools: "Angular, TypeScript, HTML, CSS, Node.js, Express.js",
    linkText: "View on GitHub →",
    linkHref: "https://github.com/sriparnad206-sudo",
  },
  {
    id: "travel-genie",
    category: "frontend",
    image: "./assets/project-travel.jpg",
    alt: "Travel Genie AI travel planning web application interface built by Sriparna Dutta",
    isContain: true,
    badges: ["Ongoing", "React, AI / API"],
    title: "Travel Genie AI",
    description:
      "Developing an AI-based travel-planning web application to explore destinations, build personalized trips, and integrate itinerary and budget-planning features with AI/API.",
    role: "React Developer (Ongoing)",
    tools: "HTML, CSS, JavaScript, React, AI / API Integration",
    linkText: "View on GitHub →",
    linkHref: "https://github.com/sriparnad206-sudo",
  },
];

export const EDUCATION = [
  {
    title: "Bachelor of Computer Application (2024 – 2027)",
    detail: "Brainware University • CGPA: 7.90 / 10 (up to 2nd year)",
  },
  {
    title: "Higher Secondary (HS) • 2024",
    detail: "Badanganj High School (WBCHSE) • 80%",
  },
  {
    title: "Secondary (Madhyamik) • 2022",
    detail: "Badanganj Sri Sri Saradamoni Girls' High School (WBBSE) • 76%",
  },
];

export const ACHIEVEMENTS = [
  {
    title: "Practical Project Development",
    detail:
      "Developed academic projects including a personal portfolio website and diet planner.",
  },
  {
    title: "College Technical & Team Activities",
    detail:
      "Participated in college technical and team-based activities, strengthening collaboration and communication.",
  },
  {
    title: "Professional Growth",
    detail:
      "Continuously building skills in MS Office, customer interaction, and presentation.",
  },
];

export const CONTACT = {
  email: "sriparnad206@gmail.com",
  phoneDisplay: "+91 99336 45584",
  phoneHref: "tel:+919933645584",
  location: "Barasat, Kolkata, West Bengal 700124",
  github: "https://github.com/sriparnad206-sudo",
  linkedin: "https://www.linkedin.com/in/sriparna-dutta-365a56329",
  pinterest: "https://pin.it/4zPK9Nva5",
  leetcode: "https://leetcode.com/u/Sri_dutta13/",
  resumePdf: "./assets/Sriparna_Dutta_Resume.pdf",
};
