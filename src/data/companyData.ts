import { 
  ServiceItem, 
  InternshipCourse, 
  StudentProjectCategory, 
  TeamMember, 
  TestimonialItem, 
  GalleryItem, 
  StatItem, 
  FAQItem,
  BlogPost
} from '../types';

export const COMPANY_LOGO_BASE64 = `data:image/jpeg;base64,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o1Q9oES+RH6+kfzp/Qo1Q9oES+RHj3O432v/wBP1S434f3/ALm4JjEudm929s3s334fI3H3z+I39v8A739X/c0X200MfevL974S/w394v4yEwD0rOyl1w3uJ3X+49u2/fXm99173v3+7f/v4fNf110AAnTGAAAA4O100mSjUpq/D43L7/AGLls3Nf/f8AP8y46p0aipj9P1jW2j7lS2xOAt8+S5J1Nl96eN6i65eThhX0sS9oAA6IasbBvBs9P04ydKEE/qV6u3sJg84Pj3Gf9K6N4C6P1/u1cIn3u73f1/2vxvdDqU1/ve/v4a1oDVbW2Wk6fL7C/94N0szIylPpd2UfLq3/e2uUqXf6O2558yX4W3SvhT6e1R7vX3v+A93vev6A+0a5sO1o/L3j9mU2uOAt84UAA6GSoS24a9mX+Xp9vS2mI73319O/r1/3+2S332/Nf4/iO+S20u+v49v6/vfX/AEa64DX7G549uG/X/N1L9/5O4fI4e+v43u0G3L33f/L/AG+xT/1AAGfEwQ32qO2l14+452/s/ePnef45vL5n7X2vf72vW21x1fG33m1/0XfC+yqR6AAXo0A1eR3N25u223e/p7709s47913+1/63qAAGfE3fA523985L0+bvx4N532fS4f+/y83e++D3O3e0v83s92/5/9X2iF4Axe62f43xP34P359a35eSAnG+0fM3fUf4p3f54S/i33e+b6216f4g3q9/e48fC2eS15433Nl4433m429Xm73eO4a1oDXv43s61x/E3fS1A6p3P3+V99y/f2+a62/v/v/AM996W/u+e74XvfIevj18fSDb49fH0hL7R1k+f1LzWy9422fO80Pze3e/p6/m9Xre+1/O+sA2pI/9P+x/s7+f1304+nAnfF3u50f55x6/v282O34p/P/q+P4t0m23w1fD33fI/S/O2f3y/Dbfz3S/3e/ve6+3fI3a2yIbd1mKfe/p+9v3s+/A6vIqAat/f39+3A/p7/rO3f5q+d393q8f8/veveC/9T2O13fze541m82f5vA/Eesf5x4S+d34f0d/d8573m/pD0wA3qS8T/vL3f6nS2l+3v3/s33d7/v3e2e/e8vM97Xv1Xv/G32r1XW23sRvfU3r1S/3u18399Lw39/DFd/e8/Wf4D4n635+d5431D523f0q93m28a1Uvd4fN+b4v/m/L64sAAdC/p9m+f+/v5531d2y+Lp3vXve+03P03m+P/e33d/X0/O/a1/M9/e1GvS436f4A53Xne/b/a2/vea+p/s6t+0+b6Xl44Y9/f82/3uP+93+50R3e15fvdS/3eD9/u+/6e1744AdA+k/e/f55vX/5v6G183c5Xf4X/wDX4m1I9SInT24X/vA6a/8Am7S1y9X1pSl2A/Ww33f81/Gcf/L26N2pQ39XvA/a4S0X4u2fM214F5x+e8f9b94L18S/qX93d8b13994/3/AHu/3eN3d5pT599d14f4vvf+89Xm5vA0R1e1+f19vufX1feN4+N6S0l1t9p/uE6dGf0N0P9v5e1r3w3vevd/v8d/f3319X4O+70LpC/N+95p3f9bf+eH4BveL/AOH1/vvfL+8vD2e9x/m/2e8X6H94bYgAH/S//9k=`;

export const COMPANY_DETAILS = {
  name: "Shrinanda Infotech",
  tagline: "Managed IT Services & Custom Solutions",
  subtitle: "Engineering High-Performance Digital Infrastructure & Custom Software Networks",
  establishedYear: "2018",
  headquarters: "Maharashtra, India",
  email: "info@shrinandainfotech.com",
  secondaryEmail: "shrinandainfotech@gmail.com",
  phone: "+91 80874 52636",
  whatsappNumber: "918087452636",
  address: "Plot No. 42, Tech Park Infrastructure Zone, Pune / Chhatrapati Sambhajinagar, Maharashtra - 411057",
  workingHours: "Monday - Saturday: 9:00 AM - 7:00 PM | Sunday: Closed (Emergency Cloud Support Active)",
  socials: {
    facebook: "https://facebook.com/shrinandainfotech",
    instagram: "https://instagram.com/shrinandainfotech",
    linkedin: "https://linkedin.com/company/shrinandainfotech",
    youtube: "https://youtube.com/@shrinandainfotech",
    github: "https://github.com/shrinandainfotech",
    twitter: "https://twitter.com/shrinandainfo"
  }
};

export const CORE_STATS: StatItem[] = [
  { label: "Successful Enterprise Projects", value: 350, suffix: "+", description: "Delivered on-time with zero critical downtime" },
  { label: "Students & Interns Trained", value: 4500, suffix: "+", description: "Hands-on industrial project exposure" },
  { label: "Active Corporate Clients", value: 120, suffix: "+", description: "Trusting our cloud & software SLA" },
  { label: "Placement Assistance Rate", value: 96, suffix: "%", description: "Career guidance across IT majors" },
  { label: "Infrastructure Uptime SLA", value: 99.9, suffix: "%", description: "High availability server monitoring" }
];

export const CLIENT_LOGOS = [
  { name: "Apex Global", logoText: "APEX GLOBAL" },
  { name: "NovaTech Solutions", logoText: "NOVATECH" },
  { name: "Quantum Systems", logoText: "QUANTUM" },
  { name: "Vanguard Tech", logoText: "VANGUARD" },
  { name: "OmniCloud", logoText: "OMNICLOUD" },
  { name: "Cybershield", logoText: "CYBERSHIELD" },
  { name: "Starlight Media", logoText: "STARLIGHT" }
];

export const SERVICES_LIST: ServiceItem[] = [
  {
    id: "web-dev",
    title: "Website Development",
    shortDesc: "High-speed responsive web applications built with React, Next.js, and modern CSS frameworks.",
    fullDesc: "We craft enterprise-grade, lightning-fast web applications, SEO-optimized landing pages, and interactive client portals. Using modern frontend micro-architectures, server-side rendering, and responsive design, we guarantee top-tier Lighthouse scores and flawless user conversion experiences.",
    iconName: "Globe",
    category: "development",
    features: ["Responsive Cross-Platform UI", "Headless CMS & Microservices", "SEO & Performance Tuning", "PWA & Offline Capability"],
    techStack: ["React", "TypeScript", "Next.js", "Tailwind CSS", "Node.js", "GraphQL"],
    popular: true
  },
  {
    id: "software-dev",
    title: "Software Development",
    shortDesc: "Custom desktop, web, and enterprise SaaS systems coded for transaction speed & logic precision.",
    fullDesc: "Tailor-made software engineering built from ground zero to fit your specific operational workflows. We construct secure multi-tenant architectures, RESTful/gRPC APIs, automated database layers, and mission-critical business logic engines.",
    iconName: "Code2",
    category: "development",
    features: ["Custom SaaS Development", "API Design & Microservices", "Database Schema Optimization", "Legacy Modernization"],
    techStack: ["Python", "Java", "Node.js", "PostgreSQL", "Docker", "Redis"],
    popular: true
  },
  {
    id: "mobile-app",
    title: "Mobile App Development",
    shortDesc: "Native and cross-platform iOS & Android mobile applications with fluid 60fps animations.",
    fullDesc: "Deliver seamless mobile experiences to your users on Android and iOS. Using Flutter and React Native, we build performant, offline-capable mobile apps with real-time push notifications, biometrics, secure payment gateways, and intuitive gestures.",
    iconName: "Smartphone",
    category: "development",
    features: ["Flutter & React Native Cross-Platform", "Native iOS & Android SDKs", "Offline-First Sync Engine", "In-App Payments & Biometrics"],
    techStack: ["Flutter", "React Native", "Kotlin", "Swift", "Firebase", "SQLite"]
  },
  {
    id: "erp-solutions",
    title: "ERP & CRM Solutions",
    shortDesc: "Integrated enterprise resource planning, inventory tracking, HRMS, and automated CRM pipelines.",
    fullDesc: "Centralize your organization's entire supply chain, accounting, employee management, and customer relations under one unified real-time dashboard. Custom modules, automated invoicing, analytics reporting, and role-based access control.",
    iconName: "Briefcase",
    category: "cloud-it",
    features: ["Supply Chain & Inventory Management", "Automated Payroll & HRMS", "Sales Pipeline & Lead Tracking", "Real-time BI Dashboard"],
    techStack: ["Python/Django", "Odoo Customization", "Laravel", "MySQL", "React", "PostgreSQL"],
    popular: true
  },
  {
    id: "cloud-solutions",
    title: "Cloud Solutions & DevOps",
    shortDesc: "Automated AWS/Azure deployment pipelines, Kubernetes orchestration, and serverless hosting.",
    fullDesc: "Accelerate your product delivery with automated CI/CD pipelines, containerization, cloud migration, and serverless infrastructure setup. We guarantee 99.9% uptime with automated backup routines, auto-scaling groups, and load balancers.",
    iconName: "Cloud",
    category: "cloud-it",
    features: ["AWS & Azure Cloud Migration", "Docker & Kubernetes Orchestration", "CI/CD Pipeline Automation", "Serverless Architecture"],
    techStack: ["AWS", "Azure", "Docker", "Kubernetes", "Terraform", "GitHub Actions"],
    popular: true
  },
  {
    id: "digital-marketing",
    title: "Digital Marketing & Branding",
    shortDesc: "Data-driven marketing campaigns, brand identity creation, social media growth, and conversion funnels.",
    fullDesc: "Expand your market reach and generate qualified sales leads through targeted digital campaigns. We create compelling visual brand identities, manage social media presence, optimize PPC advertising, and build high-converting landing funnels.",
    iconName: "TrendingUp",
    category: "marketing",
    features: ["Social Media Strategy (SMM)", "PPC & Meta Ads Management", "Brand Identity & Graphic Assets", "Conversion Funnel Optimization"],
    techStack: ["Google Analytics 4", "Meta Business Suite", "SEMrush", "Canva Pro", "Figma"]
  },
  {
    id: "seo",
    title: "Search Engine Optimization (SEO)",
    shortDesc: "Technical, on-page, and off-page SEO strategy to rank your business #1 on Google Search.",
    fullDesc: "Drive organic traffic directly to your business with white-hat technical SEO, keyword research, schema markup injection, link building, and content auditing. Guaranteed higher search engine rankings and local SEO dominance.",
    iconName: "Search",
    category: "marketing",
    features: ["Technical & Structural SEO Audit", "Keyword & Intent Strategy", "Schema Markup & Rich Snippets", "Local Business & Google Map SEO"],
    techStack: ["Ahrefs", "SEMrush", "Google Search Console", "Screaming Frog", "Lighthouse"]
  },
  {
    id: "hosting",
    title: "Cloud Hosting & Server Management",
    shortDesc: "High-speed SSD cloud hosting with automated SSL, daily backups, and 24/7 server monitoring.",
    fullDesc: "Ultra-reliable cloud web hosting powered by LiteSpeed and Nginx web servers. Features include gratis SSL certificates, cPanel/Plesk control panels, DDoS protection, automated malware scanning, and isolated staging environments.",
    iconName: "Server",
    category: "cloud-it",
    features: ["99.9% Uptime SLA", "Automated Daily Backups", "Free Let's Encrypt SSL", "LiteSpeed Cache Engine"],
    techStack: ["Nginx", "LiteSpeed", "cPanel", "Linux Cloud VPS", "Cloudflare CDN"]
  },
  {
    id: "domain-registration",
    title: "Domain Registration",
    shortDesc: "Instant domain search, registration, DNS management, and WHOIS privacy protection.",
    fullDesc: "Secure your brand's digital identity across .com, .in, .org, .co, and 200+ global top-level domains. Includes instant DNS zone management, domain locking, WHOIS privacy protection, and automated renewal alerts.",
    iconName: "AtSign",
    category: "cloud-it",
    features: ["200+ TLD Extensions Available", "WHOIS Privacy Guard", "Advanced DNS Management", "Auto-Renewal Safeguards"],
    techStack: ["Cloudflare DNS", "ICANN Accredited Registrar", "DNSSEC", "Anycast Network"]
  },
  {
    id: "business-email",
    title: "Business Email Solutions",
    shortDesc: "Professional custom domain email hosting powered by Google Workspace and Microsoft 365.",
    fullDesc: "Establish corporate credibility with customized domain email addresses (you@yourcompany.com). We configure DKIM, SPF, and DMARC security records to prevent spam filtering and ensure 100% email inbox delivery.",
    iconName: "Mail",
    category: "cloud-it",
    features: ["Google Workspace & Office 365 Integration", "SPF, DKIM, DMARC Authentication", "Anti-Spam & Virus Filters", "Mobile & Webmail Access"],
    techStack: ["Google Workspace", "Microsoft 365", "Zoho Mail", "Roundcube", "Thunderbird"]
  },
  {
    id: "cyber-security",
    title: "Cyber Security & Auditing",
    shortDesc: "Vulnerability assessment, penetration testing, firewall configuration, and SSL hardening.",
    fullDesc: "Protect your sensitive corporate assets and customer data from cyber threats. We perform rigorous penetration testing, OWASP Top 10 vulnerability audits, code reviews, malware removal, and SOC 2 security compliance preparation.",
    iconName: "ShieldCheck",
    category: "security",
    features: ["Penetration Testing & VAPT", "OWASP Audit & Code Review", "Malware & Ransomware Protection", "Database Cryptography"],
    techStack: ["Kali Linux", "Wireshark", "Burp Suite", "Metasploit", "Nmap", "OWASP ZAP"],
    popular: true
  },
  {
    id: "ai-solutions",
    title: "AI & Machine Learning Solutions",
    shortDesc: "Custom AI chatbots, predictive analytics, LLM integrations, and computer vision models.",
    fullDesc: "Harness the power of Artificial Intelligence to automate customer interactions and gain actionable business insights. We integrate OpenAI GPT, Gemini API, custom NLP agents, recommendation engines, and automated document OCR processing.",
    iconName: "Cpu",
    category: "development",
    features: ["Custom LLM & Chatbot Integration", "Computer Vision & OCR", "Predictive Business Analytics", "Automated Workflow AI Agents"],
    techStack: ["Python", "PyTorch", "TensorFlow", "OpenAI API", "Gemini API", "LangChain"]
  },
  {
    id: "it-consulting",
    title: "IT Consulting & Architecture",
    shortDesc: "Strategic technology roadmapping, enterprise architecture design, and CTO-as-a-Service.",
    fullDesc: "Guide your organization's digital transformation with expert technology consulting. We audit your existing stack, design future-proof system architectures, evaluate vendor proposals, and streamline developer team workflows.",
    iconName: "Compass",
    category: "cloud-it",
    features: ["CTO Advisory Services", "System Architecture Blueprinting", "Vendor & Tool Evaluation", "Cost Optimization Audits"],
    techStack: ["UML", "Enterprise Architect", "Jira", "Confluence", "AWS Well-Architected"]
  },
  {
    id: "student-projects",
    title: "Student Academic Projects",
    shortDesc: "End-to-end guidance for Diploma, B.E., B.Tech, M.Tech, MCA, and MSc final year projects.",
    fullDesc: "Complete industrial project training for engineering and computer science students. Includes IEEE paper selection, live code mentorship, documentation, PPT creation, synopsis drafting, and viva preparation across cutting-edge domains.",
    iconName: "GraduationCap",
    category: "education",
    features: ["IEEE Standard Topics & Code", "Project Synopsis & Documentation", "Live Demonstration & Code Mentorship", "Viva & Defense Preparation"],
    techStack: ["Python", "React", "Java", "Flutter", "AI/ML", "Cloud", "Android"],
    popular: true
  },
  {
    id: "industrial-training",
    title: "Industrial Tech Training",
    shortDesc: "Hands-on corporate & internship training programs in Python, React, Data Science, and Cloud.",
    fullDesc: "Industry-aligned skill accelerator programs designed for aspiring developers and corporate teams. Work directly on production codebases under the guidance of senior software engineers and receive verified certification.",
    iconName: "BookOpen",
    category: "education",
    features: ["100% Practical Live Coding", "Mentorship by Senior Engineers", "ISO Verified Certification", "Placement & Resume Support"],
    techStack: ["Full Stack Web", "Python Data Science", "Java Backend", "DevOps & Cloud"],
    popular: true
  }
];

export const INTERNSHIP_COURSES: InternshipCourse[] = [
  {
    id: "py-ds-ai",
    title: "Python, Data Science & AI/ML",
    category: "AI & Data Science",
    duration: "3 - 6 Months",
    level: "All Levels",
    iconName: "FileCode",
    summary: "Master Python programming from syntax basics to building neural networks, predictive models, and deploying machine learning APIs.",
    modules: [
      "Core & Advanced Python 3.12",
      "Data Analysis with Pandas & NumPy",
      "Data Visualization (Matplotlib & Seaborn)",
      "Machine Learning Algorithms (Scikit-Learn)",
      "Deep Learning Foundations (PyTorch & TensorFlow)",
      "Flask & FastAPI for ML Model Deployment"
    ],
    highlights: [
      "Build 3 Real-World Machine Learning Projects",
      "GitHub Portfolio & Code Reviews",
      "Kaggle Competition Mentorship",
      "Certificate + Placement Support"
    ],
    popular: true
  },
  {
    id: "fullstack-react-node",
    title: "Full Stack Web (React & Node.js)",
    category: "Web Development",
    duration: "3 - 6 Months",
    level: "Intermediate",
    iconName: "Layout",
    summary: "Build scalable web platforms using MongoDB, Express.js, React 19, and Node.js with state management and Docker containerization.",
    modules: [
      "Modern HTML5, CSS3, Tailwind CSS & ES6+ JavaScript",
      "React 19 Hooks, Router & State Management",
      "Node.js & Express RESTful API Development",
      "Database Design (MongoDB & PostgreSQL)",
      "JWT Authentication & OAuth Security",
      "Deployment on AWS / Vercel with Docker"
    ],
    highlights: [
      "Construct Full Stack SaaS Application",
      "Agile Scrum Team Experience",
      "Live Production Server Deployment",
      "Mock Interviews & Resume Building"
    ],
    popular: true
  },
  {
    id: "java-backend",
    title: "Java Enterprise & Spring Boot",
    category: "Backend Development",
    duration: "3 - 6 Months",
    level: "All Levels",
    iconName: "Coffee",
    summary: "Master Java OOP, Hibernate JPA, Spring Boot microservices, security protocols, and enterprise database integration.",
    modules: [
      "Java 21 Syntax, Streams & Concurrency",
      "Spring Boot Microservices & REST API",
      "Spring Data JPA & Hibernate ORM",
      "PostgreSQL & MySQL Query Optimization",
      "Spring Security & JWT Tokens",
      "Maven, Gradle & CI/CD Pipelines"
    ],
    highlights: [
      "Banking & E-Commerce Backend System",
      "Enterprise Microservices Architecture",
      "Unit Testing with JUnit & Mockito",
      "Industry ISO Internship Certificate"
    ]
  },
  {
    id: "php-laravel",
    title: "PHP & Laravel Framework",
    category: "Web Development",
    duration: "3 Months",
    level: "Beginner",
    iconName: "Server",
    summary: "Build dynamic web portals, ERP backends, and API engines using modern PHP 8, Laravel Eloquent ORM, and MySQL.",
    modules: [
      "PHP 8 OOP & MVC Architecture",
      "Laravel Blade Templating & Livewire",
      "Database Migrations & Eloquent ORM",
      "RESTful API & Payment Gateway Integration",
      "Admin Panel & Role-Based Permissions",
      "cPanel & VPS Web Hosting"
    ],
    highlights: [
      "Build E-Commerce Portal from Scratch",
      "Payment Gateway Integration",
      "Fast-Track 3-Month Program",
      "ISO Certificate of Completion"
    ]
  },
  {
    id: "flutter-mobile",
    title: "Flutter & Cross-Platform Mobile Apps",
    category: "Mobile Apps",
    duration: "3 - 6 Months",
    level: "Intermediate",
    iconName: "Smartphone",
    summary: "Create stunning native mobile applications for iOS and Android using Dart language, Flutter framework, and Firebase backend.",
    modules: [
      "Dart Programming Language Essentials",
      "Flutter UI Widgets & Responsive Layouts",
      "State Management (Provider & Bloc)",
      "Firebase Auth, Firestore & Storage",
      "REST API Integration & Local Storage",
      "App Store & Google Play Store Publishing"
    ],
    highlights: [
      "Publish 2 Native Apps on Play Store",
      "Push Notifications & Maps SDK",
      "UI Animation & Gesture Controls",
      "Job Placement Assistance"
    ],
    popular: true
  },
  {
    id: "cyber-devops-cloud",
    title: "Cyber Security, Cloud & DevOps",
    category: "Cloud & Security",
    duration: "3 - 6 Months",
    level: "Advanced",
    iconName: "ShieldCheck",
    summary: "Learn penetration testing, Linux server administration, AWS cloud services, Docker containers, and CI/CD pipelines.",
    modules: [
      "Linux System Administration & Shell Scripting",
      "AWS Core Services (EC2, S3, RDS, Lambda)",
      "Docker Containerization & Kubernetes Basics",
      "Ethical Hacking & Network Security",
      "Vulnerability Assessment & Wireshark Analysis",
      "CI/CD with GitHub Actions & Jenkins"
    ],
    highlights: [
      "Hands-On Penetration Testing Labs",
      "AWS Infrastructure Deployment",
      "Security Audit Certification",
      "Placement Referral Network"
    ]
  }
];

export const STUDENT_PROJECT_CATEGORIES: StudentProjectCategory[] = [
  {
    id: "ai-ml-projects",
    title: "Artificial Intelligence & Machine Learning",
    description: "Final year projects incorporating deep learning, computer vision, natural language processing, and predictive models.",
    technologies: ["Python", "TensorFlow", "PyTorch", "OpenCV", "Scikit-Learn", "Streamlit"],
    sampleTopics: [
      "AI-Based Medical Image Diagnosis System",
      "Smart Driver Drowsiness & Emotion Recognition",
      "Automated Fake News & Spam Detection using NLP",
      "Predictive Stock Market & Crypto Analytics Portal",
      "Computer Vision Automated Attendance System"
    ],
    badge: "Most Popular"
  },
  {
    id: "fullstack-web-projects",
    title: "Full Stack Web Systems & SaaS",
    description: "Enterprise web applications, e-commerce platforms, institutional portals, and management portals.",
    technologies: ["React", "Node.js", "Express", "MongoDB", "PostgreSQL", "Laravel"],
    sampleTopics: [
      "Smart Campus ERP & Student Analytics System",
      "Multi-Vendor E-Commerce Platform with AI Recommender",
      "Online Tele-Doctor Consultation & Prescription Portal",
      "Real-Time Collaborative Code Editor & Chat System",
      "Digital Asset & Inventory Tracking Management System"
    ],
    badge: "High Demand"
  },
  {
    id: "android-flutter-projects",
    title: "Android & Flutter Mobile Applications",
    description: "Feature-rich mobile applications with offline storage, GPS tracking, and real-time Firebase backend.",
    technologies: ["Flutter", "Dart", "Kotlin", "Firebase", "SQLite", "Google Maps SDK"],
    sampleTopics: [
      "Smart Women Safety Emergency Tracking Mobile App",
      "Cross-Platform Food Delivery & Live GPS Tracker",
      "Personal Finance Manager with OCR Receipt Scanner",
      "Student Academic Attendance & Notification App",
      "E-Learning & Offline Video Quiz Mobile Application"
    ],
    badge: "Trending"
  },
  {
    id: "cloud-cyber-projects",
    title: "Cloud Computing, IoT & Cyber Security",
    description: "Advanced infrastructure projects covering secure cryptography, serverless deployment, and smart IoT sensors.",
    technologies: ["AWS", "Docker", "NodeMCU/ESP32", "Cryptography", "Python", "MQTT"],
    sampleTopics: [
      "Secure Blockchain-Based Electronic Voting System",
      "IoT Smart Agriculture & Soil Health Monitoring System",
      "Automated Cloud Intrusion Detection System (IDS)",
      "Encrypted Cloud File Storage with Key Management",
      "Smart Home Automation System using ESP32 & Web Portal"
    ],
    badge: "Advanced"
  }
];

export const TEAM_MEMBERS: TeamMember[] = [
  {
    id: "team-1",
    name: "Er. Rahul Shinde",
    role: "Founder & Chief Technology Officer",
    bio: "12+ years experience in enterprise cloud architecture, full stack web development, and IT leadership.",
    avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=400&q=80",
    experience: "Ex-MNC Tech Lead",
    socials: {
      linkedin: "https://linkedin.com",
      github: "https://github.com",
      twitter: "https://twitter.com"
    }
  },
  {
    id: "team-2",
    name: "Pooja Patil",
    role: "Head of Software Engineering",
    bio: "Specialist in React, Flutter, and microservice backends with a passion for clean code and mentorship.",
    avatar: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=400&q=80",
    experience: "10+ Years Development Exp",
    socials: {
      linkedin: "https://linkedin.com",
      github: "https://github.com"
    }
  },
  {
    id: "team-3",
    name: "Amit Deshmukh",
    role: "Lead AI & Data Science Specialist",
    bio: "PhD Researcher & AI consultant specializing in machine learning algorithms, NLP, and computer vision.",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=400&q=80",
    experience: "AI Research Consultant",
    socials: {
      linkedin: "https://linkedin.com",
      github: "https://github.com"
    }
  },
  {
    id: "team-4",
    name: "Sneha Kulkarni",
    role: "Corporate Internship Coordinator",
    bio: "Dedicated to student talent development, placement preparation, and industrial training alignment.",
    avatar: "https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=400&q=80",
    experience: "8+ Years Training Lead",
    socials: {
      linkedin: "https://linkedin.com"
    }
  }
];

export const TESTIMONIALS: TestimonialItem[] = [
  {
    id: "test-1",
    name: "Vikramaditya Solanki",
    role: "Managing Director",
    companyOrCollege: "Solanki Logistics Pvt Ltd",
    type: "client",
    avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=150&q=80",
    content: "Shrinanda Infotech redesigned our entire logistics ERP system. The custom software is incredibly fast, intuitive, and reduced our dispatch delay by 40%. Outstanding technical expertise!",
    rating: 5,
    projectOrCourse: "Custom Logistics ERP Development"
  },
  {
    id: "test-2",
    name: "Neha Joshi",
    role: "Software Engineer",
    companyOrCollege: "Placed at TCS (Ex-Intern)",
    type: "intern",
    avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=150&q=80",
    content: "Doing my Full Stack React & Node.js internship at Shrinanda Infotech was the turning point in my career. The live project guidance and mock interviews helped me land my dream job!",
    rating: 5,
    projectOrCourse: "Full Stack Internship Program"
  },
  {
    id: "test-3",
    name: "Pratham Kadam",
    role: "B.E. Computer Engineering Student",
    companyOrCollege: "MIT Academy of Engineering",
    type: "student",
    avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=150&q=80",
    content: "We got our B.E. final year AI project completed under Shrinanda Infotech's guidance. The IEEE paper implementation, live code walkthrough, and documentation support were top-notch!",
    rating: 5,
    projectOrCourse: "AI-Based Medical Imaging Project"
  },
  {
    id: "test-4",
    name: "Rajesh Soni",
    role: "Operations Head",
    companyOrCollege: "Apex FinTech Solutions",
    type: "client",
    avatar: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=150&q=80",
    content: "Their cloud infrastructure team migrated our financial databases to AWS without a single second of downtime. Their security auditing is truly thorough and reliable.",
    rating: 5,
    projectOrCourse: "AWS Cloud Migration & Cyber Audit"
  }
];

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: "gal-1",
    title: "Modern Engineering Innovation Lab",
    category: "office",
    imageUrl: "https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=800&q=80",
    description: "Engineers collaborating on scalable web and mobile software microservices.",
    date: "2026"
  },
  {
    id: "gal-2",
    title: "Industrial Python & AI Student Workshop",
    category: "workshop",
    imageUrl: "https://images.unsplash.com/photo-1531482615713-2afd69097998?auto=format&fit=crop&w=800&q=80",
    description: "Hands-on machine learning and neural network training session for students.",
    date: "2026"
  },
  {
    id: "gal-3",
    title: "ISO Quality Excellence Award 2025",
    category: "achievements",
    imageUrl: "https://images.unsplash.com/photo-1531545514256-b1400bc00f31?auto=format&fit=crop&w=800&q=80",
    description: "Recognized as Best IT Services & Skill Development Partner in Western Maharashtra.",
    date: "2025"
  },
  {
    id: "gal-4",
    title: "Student Project Demonstration & Viva Prep",
    category: "training",
    imageUrl: "https://images.unsplash.com/photo-1524178232363-1fb2b075b655?auto=format&fit=crop&w=800&q=80",
    description: "Students presenting their final year engineering project live setups.",
    date: "2026"
  },
  {
    id: "gal-5",
    title: "Cloud Infrastructure Center",
    category: "office",
    imageUrl: "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&w=800&q=80",
    description: "24/7 high-availability server monitoring and cybersecurity operation center.",
    date: "2026"
  },
  {
    id: "gal-6",
    title: "Internship Certificate Distribution Ceremony",
    category: "training",
    imageUrl: "https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&w=800&q=80",
    description: "Celebrating successful completion of industrial training batch.",
    date: "2025"
  }
];

export const FAQ_ITEMS: FAQItem[] = [
  {
    id: "faq-1",
    question: "What core IT services does Shrinanda Infotech provide?",
    answer: "Shrinanda Infotech specializes in Custom Web & Software Development, Mobile Apps (Flutter/React Native), Cloud Infrastructure (AWS/Azure), ERP/CRM Systems, Cyber Security Auditing, Digital Marketing & SEO, Domain & Hosting, as well as Academic Student Projects and ISO Industrial Training.",
    category: "general"
  },
  {
    id: "faq-2",
    question: "Who can enroll in the Shrinanda Infotech Internship Program?",
    answer: "Students pursuing Diploma, B.E., B.Tech, BCA, MCA, B.Sc, M.Sc CS/IT, as well as working professionals looking to transition into software engineering, Python AI, Full Stack Web, or Cyber Security.",
    category: "internship"
  },
  {
    id: "faq-3",
    question: "Do you provide live project experience during the internship?",
    answer: "Yes! 100% of our internships are centered on production-grade client projects and live software modules. You work under senior software engineers and build real portfolio projects on GitHub.",
    category: "internship"
  },
  {
    id: "faq-4",
    question: "What is included in the Academic Student Project package?",
    answer: "Our student project package includes complete source code, IEEE reference papers, detailed project documentation (synopsis, SRS, architecture diagrams), PPT for college presentation, live setup installation on your laptop, and complete viva defense preparation.",
    category: "projects"
  },
  {
    id: "faq-5",
    question: "How do we get a project quote for software development or cloud services?",
    answer: "You can click on 'Request Quote' on our website, call our team at +91 80874 52636, or send your project specifications to info@shrinandainfotech.com. Our solution architect will schedule an instant technical consultation within 24 hours.",
    category: "services"
  },
  {
    id: "faq-6",
    question: "Is placement assistance provided after training or internship?",
    answer: "Yes, we offer dedicated placement assistance including resume building, GitHub portfolio optimization, mock technical interviews, and direct referral drives to our network of 120+ partner MNCs and IT companies.",
    category: "internship"
  }
];

export const BLOG_POSTS: BlogPost[] = [
  {
    id: "blog-1",
    title: "Building High-Speed Microservices with React 19 and Node.js in 2026",
    excerpt: "Discover modern architectural patterns to build sub-second web platforms with server components, TypeScript, and Docker containerization.",
    date: "July 24, 2026",
    author: "Er. Rahul Shinde",
    category: "Software Development",
    readTime: "5 min read",
    imageUrl: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: "blog-2",
    title: "Top 10 Final Year Engineering Project Domains for Computer Science",
    excerpt: "A comprehensive guide for B.E./B.Tech students on choosing high-impact IEEE final year projects in AI, Blockchain, and Flutter.",
    date: "July 12, 2026",
    author: "Pooja Patil",
    category: "Academic Guidance",
    readTime: "7 min read",
    imageUrl: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: "blog-3",
    title: "Hardening Enterprise Web Applications Against Cyber Threats in 2026",
    excerpt: "Essential cybersecurity practices, OWASP compliance steps, and automated vulnerability scanning for modern business infrastructure.",
    date: "June 28, 2026",
    author: "Amit Deshmukh",
    category: "Cyber Security",
    readTime: "6 min read",
    imageUrl: "https://images.unsplash.com/photo-1563986768609-322da13575f3?auto=format&fit=crop&w=600&q=80"
  }
];
