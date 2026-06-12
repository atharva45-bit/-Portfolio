export const siteConfig = {
  name: "Atharva Shirke",
  title: "Atharva Shirke | B.Tech CSE Student & Developer",
  description:
    "Portfolio of Atharva Shirke — Computer Science student at Sandip University with expertise in AI, Machine Learning, and Java development. Passionate about building innovative solutions.",
  url: "https://atharva-shirke.dev",
  ogImage: "/og-image.png",
  email: "shirkeatharva53@gmail.com",
  location: "Maharashtra, India",
  resumeUrl: "/resume/Atharva_Shirke_Resume.pdf",
};

export const socialLinks = [
  { name: "LinkedIn", href: "https://linkedin.com/in/atharva-shirke", icon: "linkedin" as const },
  { name: "Email", href: "mailto:shirkeatharva53@gmail.com", icon: "mail" as const },
  { name: "Phone", href: "tel:+919167639232", icon: "phone" as const },
];

export const navLinks = [
  { label: "Home", href: "#hero" },
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Experience", href: "#experience" },
  { label: "Certifications", href: "#certifications" },
  { label: "Contact", href: "#contact" },
];

export const heroContent = {
  name: "Atharva Shirke",
  tagline: "B.Tech CSE Student | AI/ML Enthusiast | Java Developer",
  headline: "Transforming ideas into innovative solutions through code.",
  bio: "I'm a passionate Computer Science student at Sandip University with hands-on experience in AI chatbot development, machine learning, and Java programming. I love solving complex problems and building applications that create real impact. Currently seeking opportunities to contribute to innovative projects and grow as a developer.",
  profileImage: "/images/profile.jpg",
  ctas: [
    { label: "View Experience", href: "#experience", variant: "primary" as const },
    { label: "Download Resume", href: "#resume", variant: "secondary" as const },
    { label: "Get in Touch", href: "#contact", variant: "outline" as const },
  ],
};

export const aboutContent = {
  education: {
    degree: "B.Tech in Computer Science & Engineering (2nd Year)",
    school: "Sandip University, Maharashtra",
    period: "2024 — Present",
    gpa: "8.12 / 10.0",
    coursework: [
      "Programming Languages: C++, Python, Java",
      "Web Development: HTML5, CSS3, Responsive Design",
      "AI & Machine Learning",
      "Software Engineering & Project Management",
    ],
  },
  interests: [
    "Artificial Intelligence & Machine Learning",
    "Web Development & Full-Stack Applications",
    "Chatbot Development & NLP",
    "Software Engineering Best Practices",
    "Model Deployment & Optimization",
    "Problem-Solving & Algorithms",
  ],
  careerGoals:
    "I'm seeking internship opportunities where I can apply my technical skills in AI/ML and software development, collaborate with experienced engineers, and contribute to innovative projects that solve real-world problems while continuously improving my capabilities.",
};

export type SkillCategory = "languages" | "frameworks" | "tools" | "cloud";

export interface Skill {
  name: string;
  proficiency: number;
  category: SkillCategory;
  icon?: string;
}

export const skills: Skill[] = [
  { name: "Python", proficiency: 88, category: "languages" },
  { name: "Java", proficiency: 82, category: "languages" },
  { name: "C++", proficiency: 75, category: "languages" },
  { name: "HTML5", proficiency: 80, category: "frameworks" },
  { name: "CSS3", proficiency: 80, category: "frameworks" },
  { name: "Responsive Design", proficiency: 85, category: "frameworks" },
  { name: "Machine Learning", proficiency: 78, category: "tools" },
  { name: "AI Chatbot Development", proficiency: 82, category: "tools" },
  { name: "Git & GitHub", proficiency: 85, category: "tools" },
  { name: "VS Code", proficiency: 90, category: "tools" },
  { name: "Jupyter Notebook", proficiency: 80, category: "tools" },
  { name: "Model Deployment", proficiency: 75, category: "cloud" },
];

export interface Project {
  id: string;
  title: string;
  description: string;
  image: string;
  techStack: string[];
  githubUrl: string;
  liveUrl?: string;
  challenge: string;
  solution: string;
  featured: boolean;
}

export const projects: Project[] = [
  {
    id: "ai-chatbot",
    title: "AI-Powered Chatbot Development",
    description:
      "Built and deployed an intelligent chatbot using NLP techniques with optimized response accuracy and seamless user interaction flow.",
    image: "https://images.unsplash.com/photo-1677442d019cecf8dc1508ab4fc9d66e76e92b1b4?w=800&h=500&fit=crop",
    techStack: ["Python", "NLP", "Machine Learning", "Chatbot Framework"],
    githubUrl: "https://github.com",
    challenge:
      "Improving chatbot response accuracy and handling edge cases in natural language understanding.",
    solution:
      "Implemented advanced NLP preprocessing, trained on diverse datasets, and used feedback loops to continuously improve model performance.",
    featured: true,
  },
  {
    id: "java-apps",
    title: "Object-Oriented Java Applications",
    description:
      "Developed multiple Java applications using core libraries and industry-standard design patterns.",
    image: "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=800&h=500&fit=crop",
    techStack: ["Java", "OOP", "Design Patterns", "VS Code"],
    githubUrl: "https://github.com",
    challenge:
      "Implementing scalable architecture with proper separation of concerns and design patterns.",
    solution:
      "Applied MVC architecture, singleton, factory, and observer patterns to build maintainable and extensible applications.",
    featured: true,
  },
  {
    id: "ml-models",
    title: "Machine Learning Model Training & Evaluation",
    description:
      "Worked on supervised learning algorithms, data preprocessing, model training, and performance evaluation.",
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&h=500&fit=crop",
    techStack: ["Python", "Machine Learning", "Jupyter Notebook", "Scikit-learn"],
    githubUrl: "https://github.com",
    challenge:
      "Handling data preprocessing, feature engineering, and preventing overfitting in ML models.",
    solution:
      "Implemented robust data pipelines, cross-validation techniques, and hyperparameter tuning to achieve optimal model performance.",
    featured: true,
  },
];

export interface Experience {
  id: string;
  role: string;
  organization: string;
  period: string;
  location: string;
  type: "work" | "leadership" | "volunteer";
  highlights: string[];
}

export const experiences: Experience[] = [
  {
    id: "ai-chatbot-internship",
    role: "AI Chatbot Developer",
    organization: "Civora Nexus",
    period: "2025 | 2 Months",
    location: "Remote",
    type: "work",
    highlights: [
      "Built and deployed an AI-powered chatbot using NLP techniques",
      "Optimized response accuracy and user interaction flow",
      "Implemented model training and evaluation pipelines",
    ],
  },
  {
    id: "java-internship",
    role: "Java Developer",
    organization: "Externs Club",
    period: "2024 | 2 Months",
    location: "Remote",
    type: "work",
    highlights: [
      "Developed object-oriented Java applications",
      "Gained hands-on experience with core Java libraries and design patterns",
      "Implemented multiple projects using MVC architecture",
    ],
  },
  {
    id: "ml-internship",
    role: "AI & Machine Learning Intern",
    organization: "Coincent",
    period: "2023 | 2 Months",
    location: "Remote",
    type: "work",
    highlights: [
      "Completed ML model training and evaluation tasks",
      "Worked on supervised learning algorithms and data preprocessing",
      "Implemented feature engineering and model optimization techniques",
    ],
  },
  {
    id: "sunhacks-coordinator",
    role: "Event Coordinator",
    organization: "Sandip University",
    period: "2024 — 2025",
    location: "Maharashtra, India",
    type: "leadership",
    highlights: [
      "Managed end-to-end logistics for Sunhacks Hackathon",
      "Coordinated with 50+ participants and organized workshops",
      "Ensured seamless event execution and participant experience",
    ],
  },
];

export interface Certification {
  id: string;
  title: string;
  issuer: string;
  date: string;
  credentialUrl?: string;
  type: "certification" | "achievement";
}

export const certifications: Certification[] = [
  {
    id: "ai-ml-cert",
    title: "AI/ML Fundamentals Certification",
    issuer: "Coincent",
    date: "2023",
    credentialUrl: "https://coincent.com",
    type: "certification",
  },
  {
    id: "java-cert",
    title: "Java Programming Certification",
    issuer: "Externs Club",
    date: "2024",
    credentialUrl: "https://externclub.com",
    type: "certification",
  },
  {
    id: "drone-workshop",
    title: "Drone Technology Workshop",
    issuer: "Sandip University",
    date: "2024",
    type: "achievement",
  },
  {
    id: "web-dev-seminar",
    title: "Web Development Seminar",
    issuer: "Sandip University",
    date: "2024",
    type: "achievement",
  },
  {
    id: "hackathon-participant",
    title: "Active Hackathon Participant",
    issuer: "Sunhacks Hackathon",
    date: "2024",
    type: "achievement",
  },
];

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  organization: string;
  content: string;
  avatar: string;
}

export const testimonials: Testimonial[] = [
  {
    id: "1",
    name: "Priya Deshmukh",
    role: "Senior AI Developer",
    organization: "Civora Nexus",
    content:
      "Atharva demonstrated exceptional technical abilities in NLP and chatbot development. His dedication to optimization and problem-solving impressed the entire team. He's a valuable addition to any technical team.",
    avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop&crop=face",
  },
  {
    id: "2",
    name: "Prof. Rajesh Kumar",
    role: "Computer Science Faculty",
    organization: "Sandip University",
    content:
      "Atharva is an outstanding student with exceptional problem-solving skills and a genuine passion for learning. He consistently demonstrates strong technical acumen and collaborative abilities that set him apart.",
    avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop&crop=face",
  },
  {
    id: "3",
    name: "Neha Patel",
    role: "Event Organizer",
    organization: "Sandip University",
    content:
      "Working with Atharva as Event Coordinator for Sunhacks was excellent. He showed great organizational skills, attention to detail, and dedication to making the event successful. Highly recommend!",
    avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop&crop=face",
  },
];

export const emailJsConfig = {
  serviceId: process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID || "your_service_id",
  templateId: process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID || "your_template_id",
  publicKey: process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY || "your_public_key",
};
