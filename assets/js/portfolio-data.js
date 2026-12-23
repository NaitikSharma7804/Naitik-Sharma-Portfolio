/**
 * =========================================================================
 * NAITIK SHARMA — PORTFOLIO CONFIGURATION & DATA
 * =========================================================================
 * Centralized data source for easy maintenance and recruiter readiness.
 * Edit this file to update project links, contact info, or skill entries.
 */

const PORTFOLIO_CONFIG = {
  personal: {
    name: "Naitik Sharma",
    shortName: "NS.",
    headline: "AI Engineer in the Making",
    positioning: "Computer Science Engineering Student | AI & Machine Learning | LLM Applications | Full-Stack Engineering",
    location: "Pune, Maharashtra, India",
    email: "naitik1726@gmail.com",
    contactFormEndpoint: "https://formsubmit.co/ajax/naitik1726@gmail.com",
    phone: "+91 8114473426",
    github: "https://github.com/NaitikSharma7804",
    // Configurable LinkedIn profile URL (editable placeholder)
    linkedin: "https://www.linkedin.com/in/naitik-sharma-ai",
    leetcode: null, // Add your LeetCode profile URL when ready
    resumePdf: "assets/Naitik_Sharma_Resume.pdf",
    availability: "Open to AI/ML Internships & Engineering Opportunities",
    education: {
      degree: "B.Tech in Computer Science and Engineering",
      institution: "MIT World Peace University",
      shortInstitution: "MIT-WPU, Pune",
      cgpa: "9.1 / 10",
      period: "August 2024 – July 2028",
      status: "Expected Graduation: July 2028"
    },
    stats: {
      projects: "10+",
      hackathons: "8+",
      technologies: "40+",
      eventsOrganized: "15+",
      certificates: "10+"
    }
  },

  projects: [
    {
      id: "01",
      title: "EcoRevive — Sustainable Thrift E-commerce Platform",
      category: "SUSTAINABILITY TECH · FULL-STACK ENGINEERING",
      description: "A scalable full-stack thrift e-commerce platform combining a modular marketplace with LCA-based environmental impact tracking.",
      technologies: ["React.js", "TypeScript", "Node.js", "MongoDB", "REST APIs", "LCA Analytics"],
      aiFocus: "Full-stack architecture, LCA-based estimation models, async computation pipelines, and real-time time-series visualisation.",
      keyContributions: [
        "Built a scalable full-stack thrift e-commerce platform implementing REST APIs, payment integration, credit system, and modular marketplace architecture.",
        "Engineered an impact tracking system leveraging LCA-based estimation models, async computation pipelines, and data aggregation techniques to quantify environmental savings.",
        "Implemented efficient handling of time-series metrics and real-time visualisation."
      ],
      liveUrl: null, // Add live demo URL when available
      githubUrl: "https://github.com/NaitikSharma7804/EcoRevive",
      badge: "Sustainable Commerce",
      imageType: "branding"
    },
    {
      id: "02",
      title: "ReasonLens — Explainable AI Reasoning Engine",
      category: "EXPLAINABLE AI · LANGGRAPH · RAG · FULL-STACK",
      description: "A full-stack Explainable AI platform with a 15-node LangGraph workflow that scores and selects candidate reasoning approaches, visualised as an interactive reasoning tree with real-time streaming.",
      technologies: ["Python", "FastAPI", "LangGraph", "React.js", "FAISS", "Gemini API"],
      aiFocus: "Multi-node LangGraph orchestration, RAG with Gemini Embeddings and FAISS, LLM tool calling, and human-in-the-loop clarification.",
      keyContributions: [
        "Built a full-stack Explainable AI platform with a 15-node LangGraph workflow that scores and selects candidate reasoning approaches.",
        "Visualised execution as an interactive reasoning tree with real-time streaming.",
        "Implemented RAG-based document Q&A using Gemini Embeddings and FAISS, along with LLM tool calling, human-in-the-loop clarification, and feedback-driven response personalisation."
      ],
      liveUrl: null, // Add live demo URL when available
      githubUrl: "https://github.com/NaitikSharma7804", // Update with exact ReasonLens repo URL
      badge: "Explainable AI",
      imageType: "architecture"
    },
    {
      id: "03",
      title: "Smart EV Charging Station Management System",
      category: "SMART MOBILITY · AI INTEGRATION · FULL-STACK",
      description: "A full-stack EV platform for station discovery, slot booking, payments, and booking management with AI-powered recommendations.",
      technologies: ["React.js", "Node.js", "Express.js", "MySQL", "REST APIs", "Maps API", "AI"],
      aiFocus: "API integration, relational databases, Maps API geospatial discovery, and AI-powered recommendations.",
      keyContributions: [
        "Built a full-stack EV platform for station discovery, slot booking, payments, and booking management.",
        "Integrated Maps API and AI-powered recommendations for intelligent station selection.",
        "Developed an admin dashboard for managing users, stations, chargers, and bookings."
      ],
      liveUrl: null, // Add live demo URL when available
      githubUrl: "https://github.com/NaitikSharma7804/SMART-EV-CHARGING-MANAGEMENT-SYSTEM",
      badge: "Smart Mobility",
      imageType: "screenshot",
      imageSrc: "assets/img/project-ev-charging.png"
    }
  ],

  experience: [
    {
      role: "Artificial Intelligence Virtual Intern",
      organization: "Cisco Networking Academy — Cisco AICTE Virtual Internship Program 2026",
      period: "June 2026 – August 2026",
      type: "Virtual Internship",
      description: [
        "Built NetSage AI, a network troubleshooting prototype combining AI diagnosis with a Python rule engine across 40 Cisco lab scenarios (FastAPI, Streamlit, SQLite).",
        "Designed a human-in-the-loop workflow to accept, edit, or reject diagnoses, with fix verification, audit logging, and analytics for Cisco Packet Tracer labs."
      ],
      skills: ["Python", "FastAPI", "Streamlit", "SQLite", "Rule Engine", "Human-in-the-Loop AI", "Cisco Packet Tracer"]
    },
    {
      role: "Research Intern — Pharmacovigilance & ADR Reporting",
      organization: "MIT World Peace University (Under faculty guidance)",
      period: "August 2025 – October 2025",
      type: "Academic Research",
      description: [
        "Translated pharmacovigilance and ADR case collection, assessment, and reporting requirements into software specifications.",
        "Explored AI-assisted data extraction, REST APIs, and database design for a digital ADR reporting platform."
      ],
      skills: ["Applied AI", "AI Data Extraction", "REST APIs", "Database Design", "Pharmacovigilance", "Software Specifications"]
    }
  ],

  leadership: [
    {
      title: "Overall Coordinator — Industry–Academia Relations",
      organization: "MIT World Peace University",
      highlight: "Led a team of 200+ students",
      points: [
        "Coordinated end-to-end event planning and execution, managed industry expert interactions, and oversaw event operations.",
        "Led a team of 200+ students in planning and executing major academic and industry events, including CxO Meets and technical conferences."
      ]
    },
    {
      title: "President & Founding Member",
      organization: "Funkaar Creative Community",
      highlight: "2-Year Leadership Tenure",
      points: [
        "Founded and led a multidisciplinary creative community, fostering collaboration among artists across various domains.",
        "Organised projects, events, creative productions, and cultural exchanges."
      ]
    }
  ],

  achievements: [
    {
      title: "Qualified for Round 2 — Smart India Hackathon (SIH)",
      issuer: "National Hackathon",
      description: "Advanced to Round 2 of Smart India Hackathon (SIH) through collaborative problem solving and rapid prototyping."
    },
    {
      title: "Runner-Up — Coder's Arena",
      issuer: "Intra-College Hackathon",
      description: "Secured runner-up position in Coder's Arena, an intra-college hackathon."
    },
    {
      title: "Full-Stack Certification",
      issuer: "Coursera",
      description: "Earned a Full-Stack Certification from Coursera, demonstrating proficiency in MERN stack technologies."
    },
    {
      title: "Award of Recognition",
      issuer: "Funkaar Community",
      description: "Received an Award of Recognition for a successful two-year tenure at Funkaar."
    }
  ]
};

// Expose globally
if (typeof window !== "undefined") {
  window.PORTFOLIO_CONFIG = PORTFOLIO_CONFIG;
}
