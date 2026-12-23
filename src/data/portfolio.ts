export const personalInfo = {
  name: "Ahmed Sabzwari",
  title: "AI/ML & Software Engineer",
  headline:
    "M.S. Computer Engineering @ SJSU | 2× Cisco SWE Intern",
  location: "San Francisco Bay Area, California",
  availability: "Seeking Summer 2027 Internship Opportunities",
  graduation: "May 2028",
  github: "https://github.com/AhmedSabz",
  linkedin: "https://www.linkedin.com/in/ahmedsabzwari/",
  resume: "/documents/resume.pdf",
  profileImage: "/images/profile.jpg",

  about:
    "I am a Master's student in Computer Engineering at San José State University with two previous software engineering internships at Cisco. My interests include artificial intelligence, machine learning, agentic AI, GPU computing, ML infrastructure, and software engineering. I enjoy building intelligent systems, optimizing computational performance, and solving complex engineering problems.",
};

export const experience = [
    {
  company: "San José State University",
  role: "Graduate Teaching Associate",
  location: "San Jose, California",
  period: "September 2026 - December 2026",
  description: [
    "Teach CMPE 125 – Digital Design, covering combinational and sequential logic, finite state machines, and digital circuit design.",
    "Guide students through laboratory exercises, hardware implementation, and circuit debugging.",
    "Evaluate laboratory assignments and provide technical feedback to strengthen students' understanding of digital systems.",
  ],
  technologies: [
    "Digital Design",
    "Digital Logic",
    "Computer Engineering",
    "Hardware Design",
    "Technical Instruction",
  ],
},
  {
    company: "Cisco",
    role: "Software Engineer Intern",
    location: "San Jose, CA",
    period: "June 2026 – August 2026",
    description: [
      "Diagnosed a failing PoE chip on a Cisco IoT platform, restoring reliable power delivery to connected devices.",
      "Developed Linux device trees using Codex AI for IoT platform bring-up.",
      "Integrated TPM support into firmware, enabling secure firmware authentication.",
    ],
    technologies: [
      "Linux",
      "Embedded Systems",
      "TPM",
      "Device Trees",
      "IoT",
      "Codex",
    ],
  },
  {
    company: "Cisco",
    role: "Software Engineer Intern",
    location: "San Jose, CA",
    period: "June 2025 – December 2025",
    description: [
      "Developed a Jenkins regression test bed and automated nightly builds, achieving an 8× speedup.",
      "Built and deployed embedded software using Docker and Yocto.",
      "Automated Ethernet device regression testing using Python.",
      "Developed automated power sequencing scripts for hardware validation and debugging.",
    ],
    technologies: [
      "Python",
      "Jenkins",
      "Docker",
      "Yocto",
      "Linux",
      "CI/CD",
    ],
  },
];

export const education = [
  {
    university: "San José State University",
    degree: "Master of Science in Computer Engineering",
    period: "August 2025 – May 2028",
    location: "San Jose, CA",
    coursework: [
      "GPU Architecture",
      "Machine Learning",
      "Deep Learning",
      "Recommender Systems",
      "Embedded Software",
    ],
  },
  {
    university: "San José State University",
    degree: "Bachelor of Science in Computer Engineering",
    period: "August 2021 – May 2025",
    location: "San Jose, CA",
    coursework: [
      "Data Structures and Algorithms",
      "Full-Stack Development",
      "Database Design",
      "Computer Architecture",
    ],
  },
];

export const projects = [
  {
    id: "deepresearch",
    name: "DeepResearch AI",
    category: "Agentic AI & ML Engineering",
    period: "December 2026",
    featured: true,
    description:
      "An autonomous multi-agent research system combining hybrid RAG, fine-tuned transformers, iterative evidence verification, GPU-optimized inference, and an interactive research dashboard.",

    highlights: [
      "Developed autonomous research agents using LangGraph.",
      "Implemented hybrid retrieval using FAISS, BM25, Reciprocal Rank Fusion, and cross-encoder reranking.",
      "Fine-tuned MiniLM using PyTorch and CUDA on 4,175 training pairs.",
      "Optimized batched transformer inference using FP16.",
      "Built a Streamlit dashboard for research, evidence exploration, and ML benchmarks.",
    ],

    metrics: [
      { value: "83.28%", label: "Recall@10" },
      { value: "+7.33%", label: "MRR Improvement" },
      { value: "4.09×", label: "GPU FP16 Speedup" },
      { value: "47.27%", label: "GPU Memory Reduction" },
      { value: "2,077", label: "Inference Pairs/sec" },
    ],

    technologies: [
      "Python",
      "PyTorch",
      "CUDA",
      "LangGraph",
      "FAISS",
      "Hugging Face",
      "Streamlit",
      "Ollama",
    ],

    github: "https://github.com/AhmedSabz/DeepResearchAI",
    image: "/images/deepresearch.png",
    document: null,
  },

  {
    id: "fair-unlearning",
    name: "Fair Machine Unlearning",
    category: "Machine Learning Research",
    period: "October 2026 – November 2026",
    featured: true,

    description:
      "A reproduction and evaluation of fairness-aware machine unlearning using Newton-based data removal and fairness-aware logistic regression.",

    highlights: [
      "Implemented Newton-based machine unlearning.",
      "Evaluated fairness-aware models across Adult, COMPAS, and HSLS datasets.",
      "Validated experimental results against the official implementation.",
      "Benchmarked efficient data removal against model retraining.",
    ],

    metrics: [
      { value: "48/48", label: "Validation Checks" },
      { value: "3–20×", label: "Speedup vs. Retraining" },
      { value: "3", label: "Evaluation Datasets" },
    ],

    technologies: [
      "Python",
      "PyTorch",
      "Machine Learning",
      "Machine Unlearning",
      "AI Fairness",
      "Optimization",
    ],

    github: "https://github.com/AhmedSabz/fair-unlearning",
    image: "/images/fair-unlearning.png",
    document: null,
  },

  {
    id: "casus",
    name: "CASUS",
    category: "AI & Full-Stack Engineering",
    period: "August 2024 – May 2025",
    featured: true,

    description:
      "Cultural and Societal Understanding System — a full-stack mobile application for cultural exploration, landmark recognition, location-based services, and real-time social interaction.",

    highlights: [
      "Developed a cross-platform mobile application using Flutter and Dart.",
      "Integrated AI-powered landmark recognition and OCR.",
      "Built backend services using FastAPI and PostgreSQL.",
      "Integrated Firebase authentication and messaging.",
      "Implemented location-based discovery using Google Maps.",
      "Evaluated machine learning models for content moderation as part of the project team.",
    ],

    metrics: [
      { value: "0.89", label: "Random Forest F1-score" },
      { value: "2.3s", label: "App Startup" },
      { value: "1.8s", label: "Map Loading" },
      { value: "3.5s", label: "Image Processing" },
    ],

    technologies: [
      "Flutter",
      "Dart",
      "FastAPI",
      "PostgreSQL",
      "Firebase",
      "Gemini Vision",
      "OCR",
      "Google Maps",
    ],

    github: null,
    image: null,
    document: "/documents/casus-poster.pdf",
  },
];

export const skills = [
  {
    category: "Programming Languages",
    items: [
      "Python",
      "C++",
      "C",
      "CUDA",
      "Go",
      "Rust",
      "Java",
      "JavaScript",
      "SQL",
      "Dart",
      "Shell Scripting",
    ],
  },
  {
    category: "AI & Machine Learning",
    items: [
      "PyTorch",
      "TensorFlow",
      "Keras",
      "Hugging Face",
      "LangGraph",
      "LLMs",
      "RAG",
      "CNNs",
      "DNNs",
      "FAISS",
      "NumPy",
      "Pandas",
      "Scikit-learn",
    ],
  },
  {
    category: "Systems & Embedded Engineering",
    items: [
      "Linux",
      "FreeRTOS",
      "Qt",
      "NVMe",
      "CAN",
      "MDIO",
      "I2C",
      "SPI",
      "ARM",
      "RISC-V",
      "MIPS",
      "x86",
    ],
  },
  {
    category: "Cloud & ML Infrastructure",
    items: [
      "AWS",
      "Docker",
      "Kubernetes",
      "Jenkins",
      "Git",
      "CI/CD",
      "GPU Computing",
      "Firebase",
    ],
  },
  {
    category: "Full-Stack Development",
    items: [
      "React",
      "Flutter",
      "FastAPI",
      "REST APIs",
      "PostgreSQL",
      "Streamlit",
      "Figma",
    ],
  },
];

export const navigation = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Experience", href: "#experience" },
  { label: "Education", href: "#education" },
  { label: "Projects", href: "#projects" },
  { label: "Skills", href: "#skills" },
  { label: "Contact", href: "#contact" },
];