// ─────────────────────────────────────────────────────────────
//  NovaTech Solutions — Site Data
// ─────────────────────────────────────────────────────────────

// ─── Types ───────────────────────────────────────────────────

export interface Service {
  id: string;
  icon: string;
  title: string;
  tagline: string;
  description: string;
  features: string[];
  gradient: string;
  bgLight: string;
}

export interface ProcessStep {
  step: number;
  phase: string;
  title: string;
  description: string;
  duration: string;
  deliverables: string[];
  color: string;
}

export interface Technology {
  name: string;
  category: "frontend" | "backend" | "ai" | "cloud" | "mobile" | "database";
  description: string;
  color: string;
  bgColor: string;
}

export interface Stat {
  value: number;
  suffix: string;
  prefix?: string;
  label: string;
  description: string;
}

export interface PortfolioItem {
  id: string;
  title: string;
  client: string;
  category: string;
  description: string;
  tags: string[];
  gradient: string;
  accent: string;
  mockupType: "dashboard" | "ecommerce" | "mobile" | "analytics" | "saas" | "platform";
}

export interface CaseStudy {
  id: string;
  title: string;
  client: string;
  industry: string;
  challenge: string;
  solution: string;
  result: string;
  kpis: { label: string; value: string; delta: string }[];
  tags: string[];
  gradient: string;
  accent: string;
}

export interface Testimonial {
  id: string;
  name: string;
  title: string;
  company: string;
  quote: string;
  rating: number;
  initials: string;
  avatarGradient: string;
}

export interface PricingPlan {
  id: string;
  name: string;
  price: string;
  period: string;
  description: string;
  features: string[];
  notIncluded: string[];
  cta: string;
  highlighted: boolean;
  badge?: string;
  savings?: string;
}

export interface FAQItem {
  question: string;
  answer: string;
}

export interface TrustedBrand {
  name: string;
  width: number;
}

// ─── Hero Stats ───────────────────────────────────────────────

export const stats: Stat[] = [
  {
    value: 150,
    suffix: "+",
    label: "Projects Delivered",
    description: "Across 30+ countries",
  },
  {
    value: 98,
    suffix: "%",
    label: "Client Satisfaction",
    description: "Average CSAT score",
  },
  {
    value: 12,
    suffix: "+",
    label: "Years of Experience",
    description: "In enterprise software",
  },
  {
    value: 50,
    suffix: "+",
    label: "Engineers & Designers",
    description: "Across 4 time zones",
  },
];

// ─── Trusted Brands ───────────────────────────────────────────

export const trustedBrands: string[] = [
  "Accenture",
  "Shopify",
  "HubSpot",
  "Atlassian",
  "Twilio",
  "Stripe",
  "Figma",
  "Notion",
];

// ─── Services ─────────────────────────────────────────────────

export const services: Service[] = [
  {
    id: "ai-development",
    icon: "Brain",
    title: "AI Development",
    tagline: "Intelligent systems at scale",
    description:
      "We build custom AI systems that learn from your data, automate complex decisions, and surface insights that drive real business outcomes—not just demos.",
    features: [
      "Custom LLM fine-tuning & RAG pipelines",
      "Computer vision & NLP solutions",
      "Predictive analytics & forecasting",
      "MLOps & model lifecycle management",
    ],
    gradient: "from-blue-500 to-indigo-600",
    bgLight: "from-blue-50 to-indigo-50",
  },
  {
    id: "web-development",
    icon: "Code2",
    title: "Web Development",
    tagline: "Fast. Accessible. Beautiful.",
    description:
      "Performant, accessible, and conversion-optimized web applications built with the modern stack. We ship products users actually want to use, on time, every time.",
    features: [
      "Next.js & React applications",
      "Full-stack TypeScript development",
      "API design & GraphQL/REST",
      "CMS integration & headless commerce",
    ],
    gradient: "from-cyan-500 to-blue-600",
    bgLight: "from-cyan-50 to-blue-50",
  },
  {
    id: "mobile-apps",
    icon: "Smartphone",
    title: "Mobile Apps",
    tagline: "Native experiences, cross-platform reach",
    description:
      "iOS and Android applications that feel native, perform flawlessly, and keep users coming back. From consumer apps to enterprise tools.",
    features: [
      "React Native & Expo development",
      "Native Swift & Kotlin integration",
      "Offline-first architecture",
      "App Store optimization & deployment",
    ],
    gradient: "from-violet-500 to-purple-600",
    bgLight: "from-violet-50 to-purple-50",
  },
  {
    id: "cloud-solutions",
    icon: "Cloud",
    title: "Cloud Solutions",
    tagline: "Built to scale. Built to last.",
    description:
      "Infrastructure that handles traffic spikes, protects sensitive data, and cuts operational costs. We design and manage cloud architectures for teams moving fast.",
    features: [
      "AWS, GCP & Azure architecture",
      "Kubernetes & container orchestration",
      "CI/CD pipeline automation",
      "Cost optimization & security hardening",
    ],
    gradient: "from-sky-500 to-cyan-600",
    bgLight: "from-sky-50 to-cyan-50",
  },
  {
    id: "ui-ux-design",
    icon: "Palette",
    title: "UI/UX Design",
    tagline: "Design that converts",
    description:
      "Product design and design systems that feel intuitive because we study your users, challenge assumptions, and obsess over every interaction state.",
    features: [
      "User research & journey mapping",
      "Wireframing & interactive prototypes",
      "Design system creation",
      "Accessibility & WCAG compliance",
    ],
    gradient: "from-pink-500 to-rose-600",
    bgLight: "from-pink-50 to-rose-50",
  },
  {
    id: "automation",
    icon: "Zap",
    title: "Automation",
    tagline: "Eliminate the repetitive",
    description:
      "Workflow automation that removes bottlenecks, connects your tools, and frees your team to focus on high-leverage work. Built to handle edge cases, not just ideal paths.",
    features: [
      "Business process automation (RPA)",
      "n8n, Zapier & custom integrations",
      "Data pipeline engineering",
      "Automated reporting & alerting",
    ],
    gradient: "from-amber-500 to-orange-600",
    bgLight: "from-amber-50 to-orange-50",
  },
];

// ─── Process Steps ────────────────────────────────────────────

export const processSteps: ProcessStep[] = [
  {
    step: 1,
    phase: "Discover",
    title: "Deep Discovery",
    description:
      "We go beyond the brief. Through stakeholder interviews, competitive analysis, and technical audits, we build a clear picture of what you need—and what you actually want to achieve.",
    duration: "Week 1–2",
    deliverables: [
      "Project scope document",
      "Technical architecture proposal",
      "Risk & dependency mapping",
      "Roadmap with milestones",
    ],
    color: "from-blue-500 to-indigo-500",
  },
  {
    step: 2,
    phase: "Design",
    title: "System Design",
    description:
      "Every decision is validated before code is written. Wireframes become prototypes, prototypes become design systems. We test assumptions early so your team doesn't pay for them later.",
    duration: "Week 3–4",
    deliverables: [
      "Figma design system",
      "Interactive prototype",
      "Component library",
      "User flow documentation",
    ],
    color: "from-violet-500 to-purple-500",
  },
  {
    step: 3,
    phase: "Build",
    title: "Agile Development",
    description:
      "Two-week sprints, daily standups, and weekly demo sessions mean you always know where things stand. We ship working software, not status updates.",
    duration: "Week 5–10",
    deliverables: [
      "Weekly sprint releases",
      "Test coverage reports",
      "API documentation",
      "Performance benchmarks",
    ],
    color: "from-emerald-500 to-teal-500",
  },
  {
    step: 4,
    phase: "Launch",
    title: "Deploy & Scale",
    description:
      "Zero-downtime deployments, end-to-end testing, and real-time monitoring. We own the launch alongside you and stay involved through the growth phase.",
    duration: "Week 11–12",
    deliverables: [
      "Production deployment",
      "Monitoring & alerting setup",
      "Knowledge transfer session",
      "90-day support plan",
    ],
    color: "from-amber-500 to-orange-500",
  },
];

// ─── Technologies ─────────────────────────────────────────────

export const technologies: Technology[] = [
  { name: "Next.js",      category: "frontend",  description: "React framework",          color: "#000000", bgColor: "#f3f4f6" },
  { name: "React",        category: "frontend",  description: "UI library",               color: "#61dafb", bgColor: "#eff6ff" },
  { name: "TypeScript",   category: "frontend",  description: "Type-safe JavaScript",     color: "#3178c6", bgColor: "#eff6ff" },
  { name: "Node.js",      category: "backend",   description: "Server runtime",           color: "#339933", bgColor: "#f0fdf4" },
  { name: "Python",       category: "backend",   description: "AI & data engineering",    color: "#3776ab", bgColor: "#eff6ff" },
  { name: "TensorFlow",   category: "ai",        description: "Machine learning",         color: "#ff6f00", bgColor: "#fff7ed" },
  { name: "OpenAI",       category: "ai",        description: "LLM integration",          color: "#10a37f", bgColor: "#f0fdf4" },
  { name: "AWS",          category: "cloud",     description: "Cloud infrastructure",     color: "#ff9900", bgColor: "#fffbeb" },
  { name: "Firebase",     category: "cloud",     description: "BaaS platform",            color: "#ffca28", bgColor: "#fefce8" },
  { name: "Docker",       category: "cloud",     description: "Containerization",         color: "#2496ed", bgColor: "#eff6ff" },
  { name: "PostgreSQL",   category: "database",  description: "Relational database",      color: "#336791", bgColor: "#eff6ff" },
  { name: "Redis",        category: "database",  description: "In-memory data store",     color: "#dc382d", bgColor: "#fef2f2" },
];

// ─── Portfolio Items ──────────────────────────────────────────

export const portfolioItems: PortfolioItem[] = [
  {
    id: "financeai",
    title: "FinanceAI Dashboard",
    client: "Meridian Capital",
    category: "FinTech · AI",
    description:
      "Real-time portfolio analytics platform with AI-driven risk scoring and automated regulatory reporting for a $4B AUM investment firm.",
    tags: ["Next.js", "Python", "ML", "AWS"],
    gradient: "from-blue-600 to-indigo-700",
    accent: "#2563eb",
    mockupType: "dashboard",
  },
  {
    id: "cartflow",
    title: "CartFlow Commerce",
    client: "Luxe Brands Group",
    category: "E-Commerce · Retail",
    description:
      "Headless e-commerce platform serving 2.4M monthly shoppers across 12 countries with personalized AI recommendations.",
    tags: ["React", "Node.js", "Stripe", "Algolia"],
    gradient: "from-violet-600 to-purple-700",
    accent: "#6366f1",
    mockupType: "ecommerce",
  },
  {
    id: "medicore",
    title: "MediCore Patient App",
    client: "HealthFirst Network",
    category: "Healthcare · Mobile",
    description:
      "HIPAA-compliant telemedicine platform with AI symptom checking, appointment scheduling, and EHR integration.",
    tags: ["React Native", "Firebase", "AI", "HIPAA"],
    gradient: "from-emerald-500 to-teal-600",
    accent: "#10b981",
    mockupType: "mobile",
  },
  {
    id: "propvision",
    title: "PropVision Platform",
    client: "Urbanest Realty",
    category: "Real Estate · Analytics",
    description:
      "Property intelligence platform using satellite imagery and market data to predict neighborhood-level price movements.",
    tags: ["Next.js", "Python", "ML", "MapBox"],
    gradient: "from-amber-500 to-orange-600",
    accent: "#f59e0b",
    mockupType: "analytics",
  },
  {
    id: "learnpath",
    title: "LearnPath LMS",
    client: "EduSpark Academy",
    category: "EdTech · SaaS",
    description:
      "Adaptive learning management system serving 85,000 students with AI-personalized study plans and live collaboration tools.",
    tags: ["Next.js", "WebRTC", "AI", "PostgreSQL"],
    gradient: "from-pink-500 to-rose-600",
    accent: "#ec4899",
    mockupType: "saas",
  },
  {
    id: "chainops",
    title: "ChainOps Logistics",
    client: "GlobalFreight Co.",
    category: "Logistics · Automation",
    description:
      "End-to-end supply chain visibility platform tracking 50,000+ shipments daily with predictive delay alerts and carrier optimization.",
    tags: ["React", "Node.js", "IoT", "Redis"],
    gradient: "from-sky-500 to-cyan-600",
    accent: "#0ea5e9",
    mockupType: "platform",
  },
];

// ─── Case Studies ─────────────────────────────────────────────

export const caseStudies: CaseStudy[] = [
  {
    id: "meridian-capital",
    title: "Rebuilding Risk Intelligence at a $4B Investment Firm",
    client: "Meridian Capital",
    industry: "Financial Services",
    challenge:
      "Meridian Capital's risk team spent 3+ hours each morning compiling reports from seven disconnected systems. Manual data reconciliation caused delays in trade decisions and created compliance exposure during volatile market periods.",
    solution:
      "We built a unified AI-powered analytics platform that aggregates real-time data from all legacy systems via a custom API layer. A fine-tuned ML model scores portfolio risk every 15 minutes and automatically flags positions that breach pre-set parameters—with full audit trails for compliance.",
    result:
      "The morning reporting cycle dropped from 3 hours to 8 minutes. The risk team now catches anomalies in near real-time, and the firm's compliance team reduced audit preparation time by 60%. The platform processes over $400M in daily transactions without performance degradation.",
    kpis: [
      { label: "Report Generation Time", value: "8 min", delta: "↓ 95% from 3hrs" },
      { label: "Compliance Audit Prep", value: "60%", delta: "↓ reduction" },
      { label: "Daily Transaction Volume", value: "$400M+", delta: "Zero downtime" },
      { label: "Risk Model Accuracy", value: "97.3%", delta: "vs 71% baseline" },
    ],
    tags: ["AI/ML", "Next.js", "Python", "AWS", "FinTech"],
    gradient: "from-blue-600 to-indigo-700",
    accent: "#2563eb",
  },
  {
    id: "luxe-brands",
    title: "Scaling an E-Commerce Platform to 12 Countries",
    client: "Luxe Brands Group",
    industry: "Retail & E-Commerce",
    challenge:
      "Luxe Brands was running three separate regional storefronts with no shared inventory, inconsistent brand presentation, and a checkout flow that lost 38% of users on mobile. International expansion was impossible without a platform overhaul.",
    solution:
      "We architected a headless commerce platform with a unified product catalog, multi-currency/multi-language support, and a redesigned mobile checkout flow informed by 6,000+ session recordings. An AI recommendation engine personalizes the experience by region, browsing behavior, and purchase history.",
    result:
      "Cart abandonment dropped by 29 percentage points on mobile. Revenue from new international markets exceeded projections by 2.1× in the first quarter. The unified platform reduced the engineering maintenance burden by 65%, freeing the internal team to focus on marketing rather than patching three codebases.",
    kpis: [
      { label: "Mobile Conversion Rate", value: "+29pts", delta: "From 12% → 41%" },
      { label: "International Revenue", value: "2.1×", delta: "vs Q1 projection" },
      { label: "Monthly Active Shoppers", value: "2.4M", delta: "↑ 180% YoY" },
      { label: "Engineering Overhead", value: "65%", delta: "↓ reduction" },
    ],
    tags: ["Next.js", "Node.js", "Stripe", "Algolia", "E-Commerce"],
    gradient: "from-violet-600 to-purple-700",
    accent: "#6366f1",
  },
  {
    id: "healthfirst",
    title: "Bringing AI Diagnostics to 180,000 Patients",
    client: "HealthFirst Network",
    industry: "Healthcare Technology",
    challenge:
      "HealthFirst's 340 clinicians were overwhelmed with administrative work—scheduling, documentation, and prior authorization taking up to 35% of their working day. Patient wait times for specialist referrals averaged 23 days, and no-show rates were running at 27%.",
    solution:
      "We built a HIPAA-compliant telemedicine platform integrating AI symptom triage, automated EHR note generation, and an intelligent scheduling engine. The AI documentation assistant drafts clinical notes during consultations, which clinicians review and sign in under 90 seconds. Smart reminder sequences cut no-shows by targeting high-risk appointment patterns.",
    result:
      "Clinical admin time dropped by 31%, giving each physician back an average of 1.5 hours per day. Specialist referral wait times fell from 23 days to 6. The no-show rate decreased from 27% to 11%, improving revenue per physician by 18% without increasing headcount.",
    kpis: [
      { label: "Clinical Admin Time", value: "31%", delta: "↓ reduction" },
      { label: "Referral Wait Time", value: "6 days", delta: "↓ from 23 days" },
      { label: "No-Show Rate", value: "11%", delta: "↓ from 27%" },
      { label: "Revenue per Physician", value: "+18%", delta: "Without new hires" },
    ],
    tags: ["React Native", "Firebase", "AI/ML", "HIPAA", "HealthTech"],
    gradient: "from-emerald-500 to-teal-600",
    accent: "#10b981",
  },
];

// ─── Testimonials ─────────────────────────────────────────────

export const testimonials: Testimonial[] = [
  {
    id: "t1",
    name: "Alexandra Chen",
    title: "Chief Technology Officer",
    company: "Meridian Capital",
    quote:
      "NovaTech didn't just deliver a product—they completely changed how our risk team operates. The AI risk scoring runs on time, every day, without fail. I've worked with five agencies over 12 years. These are the only ones who actually pushed back when we were wrong.",
    rating: 5,
    initials: "AC",
    avatarGradient: "from-blue-500 to-indigo-600",
  },
  {
    id: "t2",
    name: "Marcus Williams",
    title: "VP of Digital Commerce",
    company: "Luxe Brands Group",
    quote:
      "We were skeptical about a full platform rebuild—the risk felt enormous. Three months later, we're processing 2.4 million monthly shoppers with zero downtime and mobile conversion rates we couldn't have imagined on the old system.",
    rating: 5,
    initials: "MW",
    avatarGradient: "from-violet-500 to-purple-600",
  },
  {
    id: "t3",
    name: "Dr. Priya Sharma",
    title: "Chief Medical Officer",
    company: "HealthFirst Network",
    quote:
      "Getting 1.5 hours back per day doesn't sound dramatic until you understand what a physician's time is worth. NovaTech understood healthcare workflows deeply—they didn't make us explain HIPAA. They came in already knowing it.",
    rating: 5,
    initials: "PS",
    avatarGradient: "from-emerald-500 to-teal-600",
  },
  {
    id: "t4",
    name: "James Okafor",
    title: "Founder & CEO",
    company: "EduSpark Academy",
    quote:
      "We went from 12,000 to 85,000 students in 14 months on the platform they built. It never went down during our growth phase—not once. The AI adaptive learning feature has become our single biggest selling point.",
    rating: 5,
    initials: "JO",
    avatarGradient: "from-pink-500 to-rose-600",
  },
  {
    id: "t5",
    name: "Sophie Laurent",
    title: "Director of Engineering",
    company: "GlobalFreight Co.",
    quote:
      "The thing I respect most is that they told us when our requirements were wrong before they built them. That kind of honesty is rare. The supply chain platform has handled 10× our original traffic projections without a single architecture incident.",
    rating: 5,
    initials: "SL",
    avatarGradient: "from-amber-500 to-orange-600",
  },
  {
    id: "t6",
    name: "Daniel Torres",
    title: "Head of Product",
    company: "Urbanest Realty",
    quote:
      "PropVision has fundamentally changed how our analysts work. The ML price prediction model is accurate enough that three of our biggest investors now use it to inform their acquisition decisions. That's the kind of business impact we were hoping for.",
    rating: 5,
    initials: "DT",
    avatarGradient: "from-sky-500 to-cyan-600",
  },
];

// ─── Pricing ─────────────────────────────────────────────────

export const pricingPlans: PricingPlan[] = [
  {
    id: "starter",
    name: "Starter",
    price: "$4,999",
    period: "/ project",
    description:
      "Perfect for startups and small businesses launching their first digital product.",
    features: [
      "1 core feature set",
      "Up to 3 months delivery",
      "Next.js + TypeScript stack",
      "Mobile-responsive design",
      "Basic CI/CD pipeline",
      "30-day post-launch support",
      "Weekly progress updates",
    ],
    notIncluded: [
      "AI/ML features",
      "Custom integrations",
      "Dedicated project manager",
    ],
    cta: "Start a Project",
    highlighted: false,
  },
  {
    id: "business",
    name: "Business",
    price: "$14,999",
    period: "/ project",
    description:
      "For growth-stage companies that need a full-service partner to execute complex products.",
    features: [
      "Full feature scope",
      "Up to 6 months delivery",
      "AI/ML integration",
      "Custom API development",
      "Multi-environment deployment",
      "Dedicated project manager",
      "90-day post-launch support",
      "Analytics & monitoring setup",
      "Design system creation",
      "Weekly live demos",
    ],
    notIncluded: [],
    cta: "Get a Proposal",
    highlighted: true,
    badge: "Most Popular",
    savings: "Best value",
  },
  {
    id: "enterprise",
    name: "Enterprise",
    price: "Custom",
    period: "pricing",
    description:
      "For large organizations with complex requirements, compliance needs, or multi-product roadmaps.",
    features: [
      "Unlimited scope & revisions",
      "Dedicated senior team",
      "SOC 2 & HIPAA compliance",
      "SLA with uptime guarantees",
      "On-site workshop sessions",
      "Multi-region infrastructure",
      "12-month support retainer",
      "Executive steering committee",
      "White-glove onboarding",
      "Priority 24/7 escalation",
    ],
    notIncluded: [],
    cta: "Contact Sales",
    highlighted: false,
  },
];

// ─── FAQ ──────────────────────────────────────────────────────

export const faqItems: FAQItem[] = [
  {
    question: "How long does a typical project take?",
    answer:
      "Most projects fall between 8–16 weeks depending on scope and complexity. We scope every project individually during discovery and provide a detailed milestone plan before we start writing a line of code. Rush timelines are possible for scoped projects—let's discuss.",
  },
  {
    question: "Do you work with early-stage startups?",
    answer:
      "Yes. We enjoy working with early-stage teams and have experience building MVPs that raised follow-on funding. We'll challenge you on scope to make sure you're building the right thing first, not just the biggest version.",
  },
  {
    question: "What does your development process look like day-to-day?",
    answer:
      "We run two-week agile sprints with daily async standups and a live demo at the end of each sprint. You'll have access to a staging environment throughout the project and a dedicated Slack channel for direct communication with your team.",
  },
  {
    question: "Who owns the code and IP when the project is complete?",
    answer:
      "You do. Full stop. All source code, assets, and intellectual property transfer to you upon final payment. We retain no licensing rights, and we'll help you onboard your internal team to own the codebase going forward.",
  },
  {
    question: "Can you work with our existing technology stack?",
    answer:
      "Yes. While we have preferred tools (Next.js, TypeScript, AWS), we regularly extend existing systems and integrate with legacy infrastructure. Our technical discovery phase is specifically designed to assess your current setup before we recommend any changes.",
  },
  {
    question: "Do you offer ongoing support and maintenance after launch?",
    answer:
      "All plans include post-launch support. Starter includes 30 days, Business includes 90 days, and Enterprise includes a 12-month support retainer. We also offer ongoing maintenance contracts for teams that need a long-term technical partner.",
  },
  {
    question: "How do you handle projects that require AI or machine learning?",
    answer:
      "Our AI team includes ML engineers with backgrounds in both research and production systems. We build AI features that are explainable, monitored, and measurable—not just demos. We're experienced with OpenAI, fine-tuned models, RAG architectures, and computer vision systems.",
  },
  {
    question: "What makes NovaTech different from a typical development agency?",
    answer:
      "Most agencies build what you ask for. We push back when we think you're wrong, bring product thinking to technical problems, and measure our success by your business outcomes—not lines of code. Our 98% client satisfaction rate isn't because we agree with everyone. It's because we're honest early.",
  },
];

// ─── Why Choose Us Features ──────────────────────────────────

export const features = [
  {
    icon: "ShieldCheck",
    title: "Security-First",
    description:
      "SOC 2 practices, OWASP standards, and security reviews baked into every project—not added as an afterthought.",
    gradient: "from-blue-500 to-indigo-600",
  },
  {
    icon: "Gauge",
    title: "Performance Obsessed",
    description:
      "95+ Lighthouse scores on every product we ship. Speed is a feature, and we treat it that way.",
    gradient: "from-emerald-500 to-teal-600",
  },
  {
    icon: "Users",
    title: "Senior-Only Teams",
    description:
      "No juniors on your project without oversight. Every engagement is led by engineers with 5+ years of production experience.",
    gradient: "from-violet-500 to-purple-600",
  },
  {
    icon: "LineChart",
    title: "Outcome Focused",
    description:
      "We define success metrics before we start and measure against them at every sprint. Business results, not feature lists.",
    gradient: "from-amber-500 to-orange-600",
  },
  {
    icon: "Clock",
    title: "Deadline-Driven",
    description:
      "We've shipped on time for 94% of projects across 12 years. Milestone plans are commitments, not suggestions.",
    gradient: "from-pink-500 to-rose-600",
  },
  {
    icon: "Headphones",
    title: "Always Reachable",
    description:
      "A dedicated Slack channel, weekly video calls, and a project manager who actually responds. No ticketing systems to get lost in.",
    gradient: "from-sky-500 to-cyan-600",
  },
];
