window.portfolioData = {
  profile: {
    name: "Tarandeep Kaur",
    email: "ktarandeep19@gmail.com",
    github: "https://github.com/Tarandeepkaur88",
    linkedin: "https://linkedin.com/in/tarandeep-kaur-13a077318",
    leetcode: "https://leetcode.com/u/J2dpI4O7KB",
    portfolio: "https://taran88.vercel.app"
  },
  projects: [
    {
      number: "01",
      category: "Generative AI · Developer tools",
      title: "CodebaseIQ",
      subtitle: "Repository Q&A, bug checks, and documentation with code citations.",
      description: "CodebaseIQ indexes a repository so its agents can answer questions, flag bugs, and draft documentation with references back to the code.",
      details: [
        "Three LangGraph agents handle code questions, bug detection, and documentation through a FastAPI service and React client.",
        "Tree-sitter parses the code into symbol-level chunks, which are embedded and stored in ChromaDB.",
        "Search combines dense retrieval and BM25, then uses RRF, query rewriting, and reranking. Answers include file and line references.",
        "Git diffs and chunk hashes limit re-indexing to changed code; Celery and Redis handle background ingestion."
      ],
      stack: ["Python", "FastAPI", "React", "LangGraph", "ChromaDB", "PostgreSQL", "Supabase", "Redis", "Celery", "Docker"],
      repo: "https://github.com/Vanshgupta3/codebaseiq",
      repoLabel: "View GitHub repository",
      image: "assets/codebaseiq-screen.png",
      imageAlt: "CodebaseIQ interface answering a question about the frontend and backend stack in the indexed Insight-CXR repository."
    },
    {
      number: "02",
      category: "Multimodal AI · Model evaluation",
      title: "Insight-CXR",
      subtitle: "Fine-tuning a vision-language model for chest X-rays.",
      description: "Insight-CXR uses a fine-tuned vision-language model to answer questions about chest X-rays and localize relevant regions.",
      details: [
        "Fine-tuned Qwen2.5-VL-3B with QLoRA, 4-bit quantization, and LoRA/PEFT.",
        "Built training, inference, multi-box prediction, visualization, and checkpoint evaluation workflows for 10,102 test samples.",
        "Compared generated regions with ground-truth boxes and evaluated responses with BLEU, ROUGE-L, BERTScore, and CheXbert."
      ],
      outcomes: [{ value: "0.700", label: "Mean IoU" }, { value: "77.38%", label: "IoU at 0.50" }, { value: "98.71%", label: "Box generation" }],
      testSampleCount: 10102,
      stack: ["Python", "PyTorch", "Qwen2.5-VL-3B", "Transformers", "Hugging Face", "QLoRA", "4-bit quantization", "LoRA / PEFT"],
      repo: "https://github.com/Tarandeepkaur88/Insight-CXR",
      repoLabel: "View repository",
      image: "assets/insight-cxr-sample.png",
      imageAlt: "Chest X-ray sample comparing its ground-truth bounding box in green with the predicted box in red."
    },
    {
      number: "03",
      category: "Backend systems · Real-time",
      title: "Real-Time Seat Booking",
      subtitle: "Temporary seat holds and live booking updates.",
      description: "A seat booking app that holds seats while customers confirm, then shares availability changes with connected clients.",
      details: [
        "Redis TTL holds and PostgreSQL row-level locks protect seats during concurrent booking requests.",
        "WebSockets keep seat availability in sync; Redis also handles request rate limiting.",
        "Booking events go to Kafka for a separate notification consumer.",
        "Docker Compose runs the React, FastAPI, PostgreSQL, Redis, Kafka, and consumer services together."
      ],
      stack: ["Python", "FastAPI", "React", "PostgreSQL", "Redis", "Apache Kafka", "WebSockets", "Docker Compose"],
      repo: "https://github.com/Tarandeepkaur88/seat-booking-system",
      repoLabel: "View repository",
      image: "assets/seat-booking-screen.png",
      imageAlt: "Seat booking interface showing seat A5 held for two minutes before confirmation."
    }
  ],
  skills: [
    { number: "01", title: "Programming languages", items: ["Python", "C++", "JavaScript", "SQL"], featured: ["Python", "C++"] },
    { number: "02", title: "Frontend development", items: ["React", "HTML", "CSS"], featured: ["React"] },
    { number: "03", title: "Backend & realtime", items: ["FastAPI", "Flask", "Node.js", "Express.js", "REST APIs", "WebSockets", "SSE", "Celery"], featured: ["FastAPI", "WebSockets"] },
    { number: "04", title: "AI & machine learning", items: ["PyTorch", "TensorFlow", "Keras", "scikit-learn", "Fine-tuning", "Model evaluation", "Pandas", "NumPy"], featured: ["PyTorch", "Model fine-tuning"] },
    { number: "05", title: "NLP & generative AI", items: ["Transformers", "BERT", "Hugging Face", "Sentence Transformers", "RAG", "Embeddings", "BM25 + RRF", "Reranking", "LangGraph", "Groq / Llama 3.3", "Qwen2.5-VL"], featured: ["RAG", "LangGraph"] },
    { number: "06", title: "Databases & storage", items: ["PostgreSQL", "MySQL", "Redis", "ChromaDB", "Row-level security", "Vector search"], featured: ["PostgreSQL", "Redis"] },
    { number: "07", title: "DevOps & tools", items: ["Git", "GitHub", "GitHub Actions", "Docker", "Docker Compose", "Nginx", "Testing & debugging"], featured: ["Docker", "GitHub Actions"] },
    { number: "08", title: "Computer science", items: ["DSA", "OOP", "DBMS", "Operating systems", "Computer networks", "System design fundamentals"], featured: ["DSA", "System design"] }
  ],
  leetcode: {
    snapshot: "25 December 2026",
    totalSolved: 606,
    submissionsPastYear: 1545,
    activeDays: 206,
    maximumStreak: 70,
    totalSubmissions: 2171,
    acceptanceRate: 79.4,
    beats: 99.5,
    difficulties: [
      { name: "Easy", count: 159, color: "#4c9a7c" },
      { name: "Medium", count: 340, color: "#c88843" },
      { name: "Hard", count: 107, color: "#bd6251" }
    ],
    metrics: [
      { key: "totalSubmissions", label: "Total submissions", note: "All-time" },
      { key: "acceptanceRate", format: "percent", label: "Acceptance rate", note: "All-time" },
      { key: "submissionsPastYear", label: "Submissions", note: "Past year" },
      { key: "activeDays", label: "Active days", note: "All-time" },
      { key: "maximumStreak", format: "days", label: "Maximum streak", note: "All-time" },
      { key: "beats", format: "percent", label: "Beats", note: "As shown on profile" }
    ]
  }
};
