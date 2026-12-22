/**
 * Professional experience. Add roles here; the timeline reads this list.
 */

export const experience = [
  {
    id: "ozibook",
    role: "AI Engineer Intern",
    company: "Ozibook Tech Solutions",
    duration: "April 2026 – September 2026",
    project: "Biomedical Research Assistant – RAG System",
    description:
      "Worked on developing an AI-powered biomedical research assistant that enables users to retrieve relevant information from biomedical research papers and generate context-grounded answers.",
    responsibilities: [
      "Developed PDF ingestion pipelines using PyMuPDF.",
      "Implemented semantic document chunking.",
      "Generated semantic embeddings using Sentence Transformers.",
      "Integrated ChromaDB for persistent vector storage.",
      "Implemented BM25 keyword-based retrieval.",
      "Developed hybrid retrieval using Reciprocal Rank Fusion (RRF).",
      "Integrated Groq LLM using LangChain.",
      "Used Model Context Protocol (MCP) to expose retrieval functionality as tools.",
      "Worked on grounding validation and query-scope guardrails.",
      "Developed a Streamlit interface for interacting with the research assistant.",
    ],
  },
];
