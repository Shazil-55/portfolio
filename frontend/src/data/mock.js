// Mock data for Muhammad Shazil Nisar's Portfolio
export const mockData = {
  personal: {
    name: "Muhammad Shazil Nisar",
    title: "Full Stack Engineer & AI Developer",
    tagline: "Building scalable applications with cutting-edge AI integration",
    email: "shazilnisar7@gmail.com",
    phone: "+923249529359",
    location: "Lahore, Pakistan",
    linkedin: "https://linkedin.com/in/shazil-nisar",
    github: "https://github.com/shazilnisar",
    resumeUrl: "#"
  },
  
  about: {
    description: "I'm a passionate Full Stack Engineer with 4+ years of experience in building scalable web applications and AI-powered solutions. Currently working at Rapid Interactive (USA), I specialize in MERN stack development, AI integrations, and cloud technologies. I've successfully delivered projects across real estate, education, analytics, and social platforms.",
    highlights: [
      "4+ years of full-stack development experience",
      "Expert in MERN stack and AI integrations", 
      "Led teams and mentored junior developers",
      "Deployed applications on AWS, EC2, and cloud platforms"
    ]
  },

  experience: [
    {
      id: 1,
      company: "Rapid Interactive",
      position: "Software Engineer",
      location: "USA (Remote)",
      duration: "Jan 2025 - Present",
      description: "Working on innovative projects including website builders, CMS platforms, and AI-driven applications."
    },
    {
      id: 2,
      company: "Visiata",
      position: "Full Stack Engineer", 
      location: "Lahore",
      duration: "Nov 2023 - Dec 2024",
      description: "Developed scalable MERN stack applications with Web3 features, AI agents, and real-time systems."
    },
    {
      id: 3,
      company: "DigiLogic Systems",
      position: "Backend Engineer",
      location: "Lahore", 
      duration: "Sep 2022 - Aug 2023",
      description: "Built backend infrastructure and Chrome extensions with AI integrations."
    },
    {
      id: 4,
      company: "Vonterra",
      position: "Backend Developer Intern",
      location: "Lahore",
      duration: "May 2022 - Jul 2022", 
      description: "Gained hands-on experience in backend development and API integrations."
    }
  ],

  projects: [
    {
      id: 1,
      name: "Proxima",
      company: "Rapid Interactive",
      description: "Website builder application for real estate clients to showcase buildings and lots, using MySQL, Node.js, and React. Designed for touchscreens and mobile devices.",
      technologies: ["MySQL", "Node.js", "React", "Mobile Optimization"],
      featured: true
    },
    {
      id: 2,
      name: "Ilmee AI",
      company: "Rapid Interactive", 
      description: "MERN stack CMS platform with RAG approach for AI-driven PDF learning, deployed AI model on RunPod, and customized Kokoro TTS model.",
      technologies: ["MERN", "AI/RAG", "RunPod", "TTS", "Custom Domains"],
      featured: true
    },
    {
      id: 3,
      name: "Park Nest",
      company: "Rapid Interactive",
      description: "Led team development, deployed on AWS EC2, integrated real-time chat via WebSockets, and implemented Stripe payment workflows.",
      technologies: ["AWS EC2", "WebSockets", "Stripe", "Team Leadership"],
      featured: true
    },
    {
      id: 4,
      name: "Flakex",
      company: "Visiata",
      description: "Scalable backend with Node.js, Express, TypeScript, AWS services, Stripe payments, real-time chat, and Firebase push notifications.",
      technologies: ["Node.js", "TypeScript", "AWS", "Stripe", "Firebase", "WebSockets"]
    },
    {
      id: 5,
      name: "Lotion", 
      company: "Visiata",
      description: "MERN stack application with Web3 features, blockchain wallets, AI agents for social media management, and team mentoring.",
      technologies: ["MERN", "Web3", "Blockchain", "AI Agents", "Team Mentoring"]
    },
    {
      id: 6,
      name: "Reelife",
      company: "Rapid Interactive",
      description: "MERN stack web application for transforming photos into personalized videos using AI, with Stripe payment integration.",
      technologies: ["MERN", "AI Video Generation", "Stripe", "File Processing"]
    }
  ],

  skills: {
    frontend: ["React.js", "Next.js", "TypeScript", "JavaScript", "HTML/CSS", "Tailwind CSS"],
    backend: ["Node.js", "Express.js", "Python", "RESTful APIs", "GraphQL"],
    databases: ["MongoDB", "PostgreSQL", "MySQL", "Firebase Firestore"],
    cloud: ["AWS (EC2, RDS, S3)", "Google Cloud", "RunPod", "Render"],
    ai: ["RAG Implementation", "AI Model Deployment", "TTS Integration", "OpenAI APIs"],
    tools: ["Git", "Docker", "Stripe", "WebSockets", "Chrome Extensions"],
    other: ["Web3", "Blockchain", "Team Leadership", "Code Reviews", "Mentoring"]
  },

  education: {
    degree: "BS Computer Science",
    school: "PUCIT (Punjab University College of Information Technology)",
    duration: "2020 - 2024",
    location: "Lahore, Pakistan"
  }
};