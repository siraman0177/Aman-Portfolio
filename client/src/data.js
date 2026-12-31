// PROFILE
export const profile = {
  name: "Aman Singh Patel",
  role: "AI / ML ENGINEERING STUDENT",
  headline: "Building useful AI systems,\nfrom retrieval to agents.",
  intro: "I work across machine learning, generative AI and backend engineering. My interests include LLM-powered applications, retrieval-augmented generation and multi-agent workflows.",
  email: "amann.singh.patel@gmail.com",
  github: "https://github.com/siraman0177",
  linkedin: "https://www.linkedin.com/in/aman-singh-patel-0b3a2127b/",
};

// PROJECTS
export const projects = [
  {
    number: "01",
    title: "AdaptIQ — AI-Powered Adaptive Learning Engine",
    date: "2026",
    links: [
      {
        label: "Live Demo",
        url: "https://adaptive-learning-frontend-4jvncl16q.vercel.app/"
      },
      {
        label: "Project Showcase",
        url: "https://github.com/siraman0177/AdaptIQ-AI-Adaptive-Learning-Engine"
      },
      {
        label: "Frontend Source",
        url: "https://github.com/siraman0177/adaptive-learning-frontend"
      },
      {
        label: "Backend Source",
        url: "https://github.com/siraman0177/Adaptive-Learning-backend"
      },
      {
        label: "API Documentation",
        url: "https://adaptive-learning-backend-repr.onrender.com/docs"
      }
    ],
    stack: [
      "React", "Vite", "Python", "FastAPI",
      "PostgreSQL", "LLMs", "RAG", "Pinecone", "Ollama"
    ],
    description: [
      "Built an AI-powered exam preparation platform that helps learners organize study materials and plan preparation around their exam and syllabus.",
      "Includes AI study strategy generation, contextual study chat, document management, mock test generation and performance-aware planning.",
      "Designed a backend API with FastAPI and PostgreSQL, with LLM/RAG components for grounded study support.",
      "Deployed the frontend on Vercel and backend on Render."
    ]
  },
  {
    number: "02",
    title: "RAGify India — Legal AI Document Q&A System",
    date: "2025",
    stack: [
      "Python", "LangChain", "Mistral-7B",
      "LLaMA", "FAISS", "Semantic Search", "RAG"
    ],
    description: [
      "Developed a Retrieval-Augmented Generation (RAG) system using Mistral-7B, LLaMA, LangChain, FAISS, and semantic search for legal question answering across 50+ Indian legal acts.",
      "Designed a scalable document-ingestion pipeline involving preprocessing, chunking, embedding generation, FAISS indexing, retrieval optimization, and end-to-end AI pipeline development.",
      "Constructed a benchmark dataset of 500+ legal queries for retrieval benchmarking, model evaluation, experimentation, and generation quality analysis."
    ]
  },
  {
    number: "03",
    title: "AI Trip Planner",
    date: "November 2025 · Team Project",
    stack: ["Python", "LangChain", "Multi-Agent LLMs", "OOP"],
    description: [
      "Developed a multi-agent AI trip-planning system with Research, Optimization and Recommendation agents.",
      "Designed a weighted optimization algorithm combining cost, travel time, ratings and user preferences to generate personalized, constraint-aware itineraries.",
      "Added context-aware personalization using travel season, regional preferences and destination metadata."
    ]
  }
];

// RESEARCH
export const research = [
  {
    number: "01",
    title: "LegalGPT — Chunking Strategies in Retrieval-Augmented Generation for Legal Assistance",
    date: "Research Paper · 2026",
    stack: [
      "RAG",
      "LLM Evaluation",
      "Llama 3",
      "Llama 3.1",
      "Gemma 3",
      "Mistral 7B",
      "Semantic Chunking",
      "Recursive Chunking",
      "ROUGE"
    ],
    description: [
      "Extended the legal RAG system into an experimental research study investigating how document chunking strategies influence retrieval effectiveness and generated-answer quality.",
      "Compared four language models: Llama 3 8B, Llama 3.1 8B, Gemma 3 12B, and Mistral 7B.",
      "Evaluated three chunking strategies: Fixed-Size, Semantic, and Recursive Chunking.",
      "Assessed performance on a 500-query evaluation subset using Precision, Semantic Similarity, ROUGE-1, and ROUGE-L, including mean and standard deviation analysis.",
      "Found that chunking performance is model-dependent. Fixed-size chunking demonstrated greater overall stability, while semantic and recursive strategies showed different strengths across models."
    ]
  }
];

// TECHNOLOGIES
export const technologies = [
  ["Python", "python"],
  ["C / C++", "code"],
  ["SQL", "database"],
  ["PyTorch", "pytorch"],
  ["Scikit-learn", "brain"],
  ["NumPy", "numpy"],
  ["Pandas", "pandas"],
  ["LangChain", "chain"],
  ["LangGraph", "workflow"],
  ["Hugging Face", "huggingface"],
  ["FastAPI", "fastapi"],
  ["PostgreSQL", "postgres"],
  ["MySQL", "database"],
  ["Pinecone", "database"],
  ["FAISS", "search"],
  ["Ollama", "cpu"],
  ["MCP", "network"],
  ["Git", "git"],
  ["GitHub", "github"],
  ["Jupyter Notebook", "notebook"],
  ["Google Colab", "colab"],
  ["VS Code", "code"],
  ["Pydantic", "shield"],
  ["REST APIs", "api"],
  ["JWT / OAuth2", "lock"]
];
