/**
 * Featured projects.
 *
 * github — repository URL, or null when it is not public yet.
 * demo   — live URL, or null. A demo link is shown only when this is set.
 */

export const projects = [
  {
    id: "biomedical-research-assistant",
    title: "Biomedical Research Assistant",
    subtitle: "RAG system",
    description:
      "An AI-powered biomedical research assistant that retrieves relevant information from research papers and generates grounded answers using a Retrieval-Augmented Generation pipeline.",
    problem:
      "Reading a stack of biomedical papers to answer one question is slow, and a language model answering from memory can cite the wrong source. The assistant has to retrieve the relevant passages first and keep the answer tied to those passages.",
    implementation: [
      "Built PDF ingestion with PyMuPDF and split documents with semantic chunking so retrieval sees coherent passages instead of arbitrary page cuts.",
      "Embedded those chunks with Sentence Transformers and stored them in ChromaDB, alongside a BM25 keyword index.",
      "Combined the two rankings with Reciprocal Rank Fusion, then applied Maximal Marginal Relevance so the selected passages stay relevant without repeating one another.",
      "Exposed retrieval through Model Context Protocol tools and generated the final answer with Groq through LangChain, with grounding checks and query-scope guardrails.",
      "Shipped a Streamlit interface for asking questions against the indexed papers.",
    ],
    features: [
      "PDF document ingestion.",
      "Semantic chunking.",
      "Sentence Transformer embeddings.",
      "ChromaDB vector database.",
      "BM25 keyword retrieval.",
      "Hybrid retrieval using Reciprocal Rank Fusion.",
      "Maximal Marginal Relevance.",
      "MCP-based tool integration.",
      "LLM-powered grounded responses.",
    ],
    architecture: [
      "PDF Research Papers",
      "Text Extraction",
      "Semantic Chunking",
      "Sentence Transformer Embeddings",
      "ChromaDB + BM25",
      "Hybrid Retrieval using RRF",
      "MMR",
      "LLM Answer Generation",
      "Grounding Verification",
    ],
    technologies: [
      "Python",
      "PyMuPDF",
      "Streamlit",
      "ChromaDB",
      "BM25",
      "LangChain",
      "Groq",
      "MCP",
      "Sentence Transformers",
    ],
    github: null,
    demo: null,
    accent: "#7aa2ff",
  },
  {
    id: "ai-quiz-generator",
    title: "AI Quiz Generator and Tutor",
    subtitle: "Learning platform",
    description:
      "An AI-powered learning platform that generates quizzes and provides personalized tutoring experiences.",
    problem:
      "Practice material is only useful when it matches the topic and the difficulty a learner actually needs, and when they can see how they did afterward.",
    implementation: [
      "Generated quizzes by topic and difficulty and provided an AI tutor for follow-up explanation.",
      "Built the API with FastAPI and SQLAlchemy, including user authentication, quiz history, and performance tracking.",
      "Used the OpenAI API for generation and tutoring, with a Streamlit frontend.",
      "Containerized the app with Docker Compose so Streamlit, FastAPI, and PostgreSQL run together.",
    ],
    features: [
      "Quiz generation by topic and difficulty.",
      "AI tutor functionality.",
      "User authentication.",
      "Quiz history and performance tracking.",
      "FastAPI backend and Streamlit frontend.",
    ],
    architecture: null,
    technologies: ["Python", "FastAPI", "Streamlit", "SQLAlchemy", "PostgreSQL", "OpenAI API", "Docker"],
    github: "https://github.com/SPranav24/ai-quiz-generator",
    demo: null,
    accent: "#b7a6ff",
  },
  {
    id: "smart-parking",
    title: "Smart Parking Management System",
    subtitle: "Operations software",
    description:
      "A Python-based parking management application that handles parking floors, parking slots, vehicle allocation, and ticket management.",
    problem:
      "A lot with more than one floor needs a clear record of which slot a vehicle occupies, when it entered, and when it left.",
    implementation: [
      "Modeled floors, slots, vehicles, and tickets with an object-oriented design and persisted them in SQLite.",
      "Allocated a slot on entry and released it on exit, with authentication around the management actions.",
      "Exposed the flows through a Flask REST API and tested them with Postman and pytest.",
    ],
    features: [
      "Object-oriented architecture.",
      "Parking slot allocation.",
      "Vehicle entry and exit management.",
      "Database integration.",
      "Authentication and REST API testing.",
    ],
    architecture: null,
    technologies: ["Python", "Flask", "SQLite", "OOP", "pytest", "Postman"],
    github: "https://github.com/SPranav24/Parking-Lot-Management-System",
    demo: null,
    accent: "#7ef0dc",
  },
  {
    id: "cool-couture",
    title: "Cool Couture",
    subtitle: "E-commerce application",
    description: "A full-stack e-commerce web application for browsing products and placing orders.",
    problem:
      "A shop needs a storefront for browsing and a backend that can keep users, carts, and orders consistent.",
    implementation: [
      "Built the shopping interface in React for product browsing, cart management, and order placement.",
      "Implemented REST APIs in Node.js and Express with an MVC structure, backed by MongoDB.",
      "Added user authentication, including JWT-based access and role-based control, plus inventory updates when orders are placed.",
    ],
    features: [
      "Product browsing.",
      "Shopping cart and order placement.",
      "User authentication.",
      "Backend APIs and database integration.",
    ],
    architecture: null,
    technologies: ["React.js", "Node.js", "Express.js", "MongoDB"],
    github: "https://github.com/SPranav24/Cool-Couture",
    demo: null,
    accent: "#8eb6ff",
  },
];
