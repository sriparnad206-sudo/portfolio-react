export const PROFILE = {
  brandMark: "SD",
  firstName: "Sriparna",
  lastName: "Dutta",
  fullName: "Sriparna Dutta",
  roles: [
    "Graphic Designer & Frontend Developer",
    "Logo, Poster & Thumbnail Designer",
    "React.js & Canva Visual Creator",
    "BCA Student • Kolkata, India",
  ],
  tagline:
    "A Kolkata-based graphic designer and frontend developer crafting memorable logos, posters, and thumbnails in Canva alongside responsive HTML, CSS, JavaScript, and React interfaces.",
  aboutLead:
    "I'm Sriparna Dutta, a graphic designer and frontend developer (BCA student at Brainware University, 2024–2027) based in Barasat, Kolkata.",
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
      "Available for Graphic Design and Frontend Developer roles (On-site in Kolkata, Hybrid, or Remote).",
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
      "Currently developing an AI-based travel planning web application offering personalized travel suggestions, itinerary planning, and AI API integration.",
    role: "React Developer (Ongoing)",
    tools: "React, JavaScript, HTML, CSS, AI / API",
    linkText: "View on GitHub →",
    linkHref: "https://github.com/sriparnad206-sudo",
  },
];

export const EDUCATION = [
  {
    title: "Bachelor of Computer Application (2024 – 2027)",
    detail: "Brainware University • CGPA: 7.90/10 (till 2nd year)",
  },
  {
    title: "Higher Secondary (2024)",
    detail: "Badanganj High School (HS), WBCHSE • Percentage: 80%",
  },
  {
    title: "Secondary Examination (2022)",
    detail:
      "Badanganj Sri Sri Saradamoni Girls' High School (HS), WBBSE • Percentage: 76%",
  },
];

export const ACHIEVEMENTS = [
  {
    title: "Practical Project Development",
    detail:
      "Built a Personal Portfolio Website, Diet Planner, MediaVault, and more, demonstrating planning, creativity, and problem-solving.",
  },
  {
    title: "College Technical & Team Activities",
    detail:
      "Participated in college technical and team-based events, strengthening communication and collaboration skills.",
  },
  {
    title: "Professional Growth",
    detail:
      "Continuously developing skills in communication, MS Office, customer interaction, and presentation.",
  },
];

export const CONTACT = {
  email: "sriparnad206@gmail.com",
  phoneDisplay: "+91 99336 45584",
  phoneHref: "tel:+919933645584",
  location: "Barasat, Kolkata 700124",
  github: "https://github.com/sriparnad206-sudo",
  linkedin: "https://www.linkedin.com/in/sriparna-dutta-365a56329",
  resumePdf: "./assets/Sriparna_Dutta_Resume.pdf",
  resumeOriginal: "./assets/Sriparna_Dutta_Resume_Original.jpg",
};
