
export const profile = {
 name: "Aman Singh Patel",
 role: "AI / ML ENGINEERING STUDENT",
 headline: "Building useful AI systems,\nfrom retrieval to agents.",
 intro: "I work across machine learning, generative AI and backend engineering. My interests include LLM-powered applications, retrieval-augmented generation and multi-agent workflows.",
 email: "amann.singh.patel@gmail.com",
 github: "https://github.com/siraman0177",
 linkedin: "https://www.linkedin.com/in/aman-singh-patel-0b3a2127b/",
};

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
   "Deployed the frontend on Vercel and backend on Render; source code and API documentation are linked above."
  ]
 },
 {
  number: "02",
  title: "RAGify India — Legal AI Research System",
  date: "Research Project · 2025",
  stack: [
   "Python", "LangChain", "Mistral-7B",
   "LLaMA", "FAISS", "Hugging Face"
  ],
  description: [
   "Researched and developed a RAG-based legal question-answering system focused on Indian legal information.",
   "Explored retrieval and chunking strategies, embeddings and semantic search across Indian legal acts.",
   "Worked with multiple LLMs including Mistral-7B and LLaMA, integrating retrieval-grounded answer generation.",
   "Built document preprocessing, chunking, embedding generation and FAISS indexing; benchmarked retrieval and response quality."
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

export const technologies = [
 ["Python","python"],
 ["C / C++","code"],
 ["SQL","database"],
 ["PyTorch","pytorch"],
 ["Scikit-learn","brain"],
 ["NumPy","numpy"],
 ["Pandas","pandas"],
 ["LangChain","chain"],
 ["LangGraph","workflow"],
 ["Hugging Face","huggingface"],
 ["FastAPI","fastapi"],
 ["PostgreSQL","postgres"],
 ["MySQL","database"],
 ["Pinecone","database"],
 ["FAISS","search"],
 ["Ollama","cpu"],
 ["MCP","network"],
 ["Git","git"],
 ["GitHub","github"],
 ["Jupyter Notebook","notebook"],
 ["Google Colab","colab"],
 ["VS Code","code"],
 ["Pydantic","shield"],
 ["REST APIs","api"],
 ["JWT / OAuth2","lock"]
];
