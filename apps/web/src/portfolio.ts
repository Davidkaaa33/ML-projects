export type FeaturedProject = {
  id: string;
  title: string;
  description: string;
  approach: string;
  metrics: Array<{ label: string; value: string }>;
  technologies: string[];
  sourceUrl?: string;
  liveUrl?: string;
};

export const profile = {
  firstName: "David",
  surname: "Danielian",
  role: "Machine Learning Engineer",
  summary:
    "I work on object detection for floor plans and appointment forecasting for a dental clinic.",
  github: "https://github.com/Davidkaaa33",
  linkedin: "",
  email: "d.danielian@innopolis.university",
  telegram: "https://t.me/Dava_Djan",
  education:
    "Innopolis University, BSc in Data Analysis and Artificial Intelligence, 2025–2029",
  location: "Innopolis, Russia",
  currentStatus:
    "Full-tuition scholarship. All courses taught in English."
};

export const profileName = [profile.firstName, profile.surname]
  .filter(Boolean)
  .join(" ");

export const featuredProjects: FeaturedProject[] = [
  {
    id: "avito",
    title: "Avito Data Science Bootcamp 2026",
    description:
      "For each of 2,452 service queries, I selected 50 listings. The platform scored the submission at 0.831562 Recall@50.",
    approach:
      "I combined BM25 and BGE-M3 rankings with weighted reciprocal rank fusion. For repeat queries I also looked for listings similar to previous matches.",
    metrics: [{ label: "Recall@50", value: "0.831562" }],
    technologies: ["BGE-M3", "BM25", "RRF", "Retrieval", "NLP"],
    sourceUrl: "https://github.com/Davidkaaa33/avito-ds-bootcamp-2026-solution"
  },
  {
    id: "postcode",
    title: "PostCode Challenge 2026 (PochtaTech)",
    description:
      "Our team built a tool that routes support tickets and suggests three categories to the operator.",
    approach:
      "We combined MiniLM embeddings, TF-IDF and ticket metadata in a LinearSVC classifier. Operators could review similar tickets before choosing a category.",
    metrics: [{ label: "Place", value: "11th" }],
    technologies: [
      "MiniLM",
      "TF-IDF",
      "LinearSVC",
      "Semantic Retrieval",
      "Qwen3-Embedding-4B",
      "LoRA",
      "FastAPI",
      "React"
    ]
  },
  {
    id: "systems-lab",
    title: "ML Systems Lab",
    description:
      "Try correcting a typo, classifying a text message, scoring a transaction or loan, or searching three sample documents.",
    approach:
      "The document search found a relevant passage on the first try for 9 of 11 answerable questions. You can inspect the scores for all 14 questions in the lab.",
    metrics: [
      { label: "Fraud ROC-AUC", value: "0.8713" },
      { label: "T9 Top-1", value: "97.75%" },
      { label: "RAG Hit@1", value: "81.82%" }
    ],
    technologies: ["FastAPI", "React", "Docker", "CI"],
    sourceUrl: "https://github.com/Davidkaaa33/ML-projects",
    liveUrl: "#lab"
  },
  {
    id: "store-order",
    title: "Store Order Management System",
    description:
      "I led a team of five students building an order and inventory system for an external client.",
    approach:
      "I planned 15 sprints and reviewed changes with the client. We resolved the final ten requests and handed over version 3 with 51 automated tests.",
    metrics: [
      { label: "Role", value: "Team Lead" },
      { label: "Release", value: "MVP v3" }
    ],
    technologies: ["Backend", "Frontend", "API", "CI", "Code Review"]
  }
];

export const capabilities = [
  {
    title: "Programming",
    items: ["Python", "SQL", "C++"]
  },
  {
    title: "ML / Data",
    items: ["NumPy", "pandas", "scikit-learn", "CatBoost", "PyTorch"]
  },
  {
    title: "NLP / Retrieval",
    items: [
      "Transformers",
      "SentenceTransformers",
      "BGE-M3",
      "BM25",
      "MiniLM",
      "RRF"
    ]
  },
  {
    title: "Engineering",
    items: ["FastAPI", "Docker", "PostgreSQL", "Git", "GitHub Actions"]
  },
  {
    title: "Methods",
    items: [
      "cross-validation",
      "feature engineering",
      "imbalanced learning",
      "threshold tuning",
      "error analysis"
    ]
  }
] as const;

export const additionalLearning = [
  "DeepLearning.AI: Machine Learning Specialization; Mathematics for Machine Learning and Data Science; Machine Learning in Production",
  "Caltech / ods.ai: Machine Learning; ML System Design Course"
] as const;

export const additionalPractice = [
  "LeetCode problems in Python",
  "Deep-ML exercises in optimization, classification and model evaluation"
] as const;
