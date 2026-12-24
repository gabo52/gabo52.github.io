import { LINKS, PENDING } from "@/lib/site";
import type { Content } from "./types";

export const en: Content = {
  locale: "en",
  meta: {
    title: "Gabriel Durán · Machine Learning Engineer",
    description:
      "Junior Machine Learning Engineer based in Lima, Peru. Deep learning for healthcare (lung ultrasound) and automation, from the PyTorch model to the production app.",
    ogAlt: "Gabriel Durán, Machine Learning Engineer: applied AI for healthcare and automation.",
  },
  ui: {
    skip: "Skip to content",
    nav: {
      research: "Research",
      projects: "Projects",
      experience: "Experience",
      skills: "Skills",
      contact: "Contact",
    },
    langSwitch: { label: "Leer en español", target: "ES" },
    themeToggle: "Toggle light and dark mode",
    problem: "Problem",
    approach: "Approach",
    models: "Models",
    metrics: "Metrics",
    impact: "Impact",
    solution: "Solution",
    stack: "Stack",
    role: "My role",
    result: "Outcome",
    education: "Education",
    details: "See details",
    projectGroups: { ai: "AI & machine learning", software: "Software engineering" },
    pendingTitle: "Missing data, to be completed",
    footer: "Built with Next.js and hosted on GitHub Pages.",
  },
  hero: {
    eyebrow: "Machine Learning Engineer · Junior AI Engineer",
    role: "Machine Learning Engineer",
    value:
      "Applied AI for healthcare and automation: I train deep learning models and take them all the way to an application other people can use.",
    facts: ["Lima, Peru", "B.S. Computer Engineering, PUCP · top 20%", "Spanish (native) · English B2"],
    proof: [
      { value: "97.9%", label: "F1 · ultrasound thesis", href: "#lus-classification-t" },
      { value: "4.6/5", label: "clinical score · RAG", href: "#medical-flashcards-rag-t" },
      { value: "40+", label: "people trained in AI", href: "#experience" },
    ],
    ctaPrimary: "See research",
    ctaCv: "Download CV",
    figureCaption: "fig. 01 — lung ultrasound sector scan (illustration)",
  },
  about: {
    title: "About me",
    paragraphs: [
      "I hold a B.S. in Computer Engineering from PUCP. I train deep learning models for healthcare, like my thesis on lung ultrasound for rural areas, and take them all the way to an API and an interface people can use.",
      "At PwC I automated processes with bots, web scraping and SAP, and delivered AI training. I'm a teaching assistant for Machine Learning, Deep Learning and NLP at PUCP, looking for my first ML / AI Engineer role.",
    ],
  },
  research: {
    title: "Research",
    intro:
      "Two lines of work on lung ultrasound at PUCP's Digital Signal Processing and Artificial Intelligence labs.",
    items: [
      {
        id: "lus-classification",
        tag: "Thesis",
        title: "Lung ultrasound classification for rural areas",
        period: "2024 – 2026",
        lab: "Digital Signal Processing Lab & Artificial Intelligence Lab, PUCP",
        summary: "I trained and compared 27 pretrained PyTorch models to tell healthy from diseased lungs in ultrasound from rural Peru. I picked MobileNetV3 Small for its interpretable Grad-CAM and small size, and deployed it in an offline app (React + Flask).",
        problem:
          "Lung ultrasound is portable and low-cost, but reading it takes expertise that is scarce in rural areas. The question: can a model help tell healthy from diseased lungs?",
        approach:
          "I built the dataset by combining COVIDx-US (open source) with lung ultrasound videos acquired with the VSI protocol in rural Peru. With OpenCV I cropped the videos, masked out logos and kept the frames showing A- or B-lines. I then fine-tuned 27 pretrained PyTorch models across 4 experiments, splitting train and test by patient to avoid leakage between near-identical frames. I picked the model using F1, ROC curves and Grad-CAM, and deployed it in an offline web app (React + Flask) that runs on a laptop.",
        models: [
          "27 models · transfer learning",
          "VGG",
          "ResNet",
          "DenseNet",
          "GoogleNet / Inception",
          "EfficientNet",
          "MobileNetV3 Small (selected)",
        ],
        metrics: [
          { label: "Accuracy", value: "97.9%" },
          { label: "F1-score", value: "97.9%" },
          { label: "Sensitivity", value: "100%" },
          { label: "Specificity", value: "95.7%" },
        ],
        metricsNote:
          "MobileNetV3 Small. Evaluated on the rural test set: 326 frames from 4 patients never seen in training.",
        impact:
          "I chose MobileNetV3 Small, not the model with the highest F1, because its Grad-CAM focuses on A-lines (healthy lung) and B-lines (diseased lung), so health staff can see what the prediction is based on. It is also the lightest of the 27 (1.1M parameters, 5.6 MB), which matters on low-resource hardware. This is research work, not a validated clinical device.",
        stack: ["PyTorch", "torchvision", "OpenCV", "Grad-CAM", "Flask", "React"],
        links: [{ label: "Thesis", href: null }],
      },
      {
        id: "lus-segmentation",
        tag: "Research",
        title: "Artifact segmentation in lung ultrasound",
        period: "2025",
        lab: "Digital Signal Processing Lab, PUCP",
        summary: "I trained and compared three multi-class segmentation architectures with PyTorch Lightning to locate artifacts such as the pleural line and A- and B-lines in lung ultrasound videos.",
        problem:
          "In lung ultrasound, diagnosis relies on artifacts in the video such as the pleural line, A-lines and B-lines. Locating them automatically makes a model's output easier to interpret.",
        approach:
          "I analyzed lung ultrasound videos to identify and characterize those artifacts, then trained and compared three multi-class segmentation architectures with PyTorch Lightning, tracking metrics with torchmetrics.",
        models: ["U-Net", "Attention U-Net", "Multi Attention U-Net"],
        metrics: [],
        impact:
          "A mask shows where the evidence is in the image, not just a label. That makes it easier for health staff to review what the model found.",
        stack: ["PyTorch Lightning", "PyTorch", "segmentation_models_pytorch", "torchmetrics"],
        links: [],
      },
    ],
  },
  projects: {
    title: "Featured projects",
    intro: "Full stack tools and systems: from the interface to the service that runs the model or algorithm.",
    items: [
      {
        id: "ferreteria-chatbot",
        group: "ai",
        kind: "LLM agent · Function calling",
        title: "Messenger sales assistant for hardware stores",
        summary: "Chatbot that answers questions, checks real stock and takes orders on Messenger, using OpenAI function calling, semantic search in Qdrant and MySQL.",
        highlight: "Technical assessment · 28/28 correct conversations · 213 unit and 47 integration tests",
        problem: "A hardware store needs to serve customers on Messenger without the bot making up prices, offering out-of-stock items or placing orders the customer never confirmed.",
        solution:
          "The model decides what it needs through 4 tools (FAQ search in Qdrant, product lookup, prepare and place the order) and the code validates everything with zod. Prices, totals and stock come from MySQL; an order is placed only when the customer confirms the exact summary, and stock is decremented in a transaction. It connects to Messenger through a signed webhook and the Send API.",
        stack: ["Node.js", "Express", "OpenAI", "Qdrant", "MySQL", "Messenger API", "zod"],
        role:
          "Solo project, built as a technical assessment for an AI Developer role: architecture, back end, prompts, Messenger integration and tests.",
        result: "28 of 28 conversations evaluated with the real model were correct. The webhook answers Meta in 1 to 12 ms and processes in the background.",
        links: [
          { label: "Repository", href: "https://github.com/gabo52/ferreteria-chatbot" },
          { label: "Video demo", href: "https://drive.google.com/file/d/13NaPT7I4mlVcrnAAPxzxhSZ_nFPxX9Mt/view?usp=sharing" },
        ],
      },
      {
        id: "safago",
        group: "ai",
        kind: "LLM · Web app",
        title: "SAFAGO: AI travel recommender",
        summary: "Web platform that recommends travel destinations through natural conversation and searches flights in real time.",
        highlight: "Live demo · top contributor (10 commits)",
        problem: "Planning a trip means jumping between destination search engines and flight search engines.",
        solution:
          "Next.js chat where an OpenAI LLM interprets what the user wants, recommends destinations and searches flights with SerpAPI (Google Flights), showing layovers, booking links and TripAdvisor links. Destination images come from a curated database to avoid URLs made up by the model.",
        stack: ["Next.js", "TypeScript", "OpenAI", "SerpAPI", "Zustand", "Vitest", "Vercel"],
        role:
          "Team of 2. I replaced the N8N pipeline with a native Next.js implementation on OpenAI, added flight segments and layovers, booking and TripAdvisor links, and 67 unit tests for the AI pipeline.",
        result: "Deployed on Vercel and available online.",
        links: [
          { label: "Demo", href: "https://safago-lilac.vercel.app" },
          { label: "Repository", href: "https://github.com/nazarethcr11/SAFAGO" },
        ],
      },
      {
        id: "medical-flashcards-rag",
        group: "ai",
        kind: "LLM · RAG",
        title: "Medical flashcard generator with RAG",
        summary: "Chat app that generates medical flashcards with RAG over the MedQA textbooks, comparing biomedical embeddings and local LLMs.",
        highlight: "4.6/5 in a clinical evaluation (Llama 2 + S-BioMed-RoBERTa)",
        problem:
          "Turning medical textbooks into study cards takes time, and an LLM without sources can make answers up.",
        solution:
          "Chat web app (Next.js + Flask) that takes a disease and generates 5 Q&A flashcards: pathophysiology, etiology, clinical presentation, diagnosis and treatment. It uses RAG with LangChain over the English medical textbooks from MedQA: it retrieves the 5 most similar passages from a vector store, and a local LLM through Ollama, with low temperature to limit hallucinations, writes the cards. We compared two biomedical embeddings (BioBERT and S-BioMed-RoBERTa) and two LLMs (Llama 2 and Phi-3.5).",
        stack: ["Python", "LangChain", "Ollama", "Llama 2", "Phi-3.5", "BioBERT", "S-BioMed-RoBERTa", "Next.js"],
        role:
          "Team of 5 and first author of the report. I chunked the MedQA textbooks and built the vector store with embeddings, organized the experiment and MedQuAD preprocessing notebooks, and documented the README.",
        result:
          "Deployed and working locally. In a 1-to-5 clinical evaluation over 5 diseases, Llama 2 + S-BioMed-RoBERTa had the best average (4.6/5) and Phi-3.5 scored 3.4–3.6. Llama 2 was also faster (19.4 s per topic vs. 22.8–24.0 s). The evaluation found an incorrect gastritis treatment, and that Llama 2 + BioBERT tended to follow U.S. clinical guidelines.",
        links: [{ label: "Repository", href: "https://github.com/gabo52/PLN_Medical_Flashcard" }],
      },
      {
        id: "video-frame-classifier",
        group: "ai",
        kind: "Data tooling · ML",
        title: "Video Frame Classifier",
        summary: "Web tool to label video frames with keyboard shortcuts and export the labels to CSV to build datasets.",
        problem:
          "Building a dataset from videos means reviewing and labeling frames one by one, which is slow and error-prone.",
        solution:
          "Web app that extracts frames from a video with OpenCV (one in three), shows them in a Next.js interface and lets you label them as normal, abnormal or discarded with keyboard shortcuts (← → N A I). Labels are exported to CSV with pandas.",
        stack: ["Next.js", "TypeScript", "Tailwind", "Flask", "OpenCV", "pandas"],
        role: "Sole developer, front end and back end.",
        result: "[PENDIENTE: real usage, e.g. how many frames were labeled and for which dataset]",
        links: [
          { label: "Repository", href: "https://github.com/gabo52/Video-Frame-Classifier" },
          { label: "Demo", href: null },
        ],
      },
      {
        id: "pap-smear-analyzer",
        group: "ai",
        kind: "Computer vision · Prototype",
        title: "Pap Smear Analyzer",
        summary: "Web prototype that runs YOLOv8 object detection on cytology images and returns the annotated image with per-class counts.",
        highlight: "End-to-end prototype: UI, API and detector integration",
        problem: "Reviewing Pap smear cytology images means locating and counting cells by hand.",
        solution:
          "Web prototype: upload and crop an image, a Flask service runs a YOLOv8 detector (Ultralytics + OpenCV) and returns the annotated image with per-class counts and average confidence. Analyses are kept in a history.",
        stack: ["Next.js", "TypeScript", "shadcn/ui", "Flask", "YOLOv8", "OpenCV"],
        role: "Sole developer: UI, API and model integration.",
        result:
          "Working end-to-end prototype. The detector still uses the base YOLOv8n weights. [PENDIENTE: model trained on cytology data and its metrics]",
        links: [
          { label: "Repository", href: "https://github.com/gabo52/pap-smear-analyzer" },
          { label: "Demo", href: null },
        ],
      },
      {
        id: "sentiment-cms",
        group: "ai",
        kind: "Full stack · NLP",
        title: "Villaizan CMS with sentiment analysis",
        summary: "Full stack CMS with a sentiment analysis service (multilingual BERT) deployed on AWS and an opinion dashboard.",
        highlight: "Scrum Master with Jira · top contributor (121 commits)",
        problem:
          "Managing an ice cream shop's content and automatically understanding the tone of its customers' comments.",
        solution:
          "Turborepo monorepo: CMS and landing page in Next.js, a NestJS API with Prisma, and a Flask service that labels each comment as positive, neutral or negative with a multilingual BERT model (Hugging Face Transformers), deployed on AWS. It includes a sentiment dashboard with trends over time, distribution, a word cloud and filters by date and product.",
        stack: ["Next.js", "NestJS", "Prisma", "Flask", "Transformers", "TypeScript", "AWS", "Jira"],
        role:
          "Team Scrum Master: I organized the team's work with Jira. I was also the repository's top contributor (121 commits). I built the sentiment service, the sentiment and survey dashboard, and the Villaparadas module.",
        result: "Delivered in the 2024-2 term. [PENDIENTE: demo or screenshots]",
        links: [
          { label: "Repository", href: "https://github.com/JuanAngelo1/DP2-Villaizan-CMS" },
          { label: "Demo", href: null },
        ],
      },
      {
        id: "project-management-platform",
        group: "software",
        kind: "Full stack · Back end & database",
        title: "Software project management platform",
        summary: "Web app to manage software projects: project charter, WBS, schedule, backlog, budget and risks.",
        highlight: "Back-end & database lead · team of 9 · 125 commits",
        problem:
          "A software team needs its project management artifacts in one place: project charter, WBS, schedule, backlog, budget and risks.",
        solution:
          "Web app to create projects and manage their project charter, WBS, schedule, product backlog with user stories, team, budget, communication matrix, risk catalog, meeting minutes and team self-assessment. Next.js front end with Tailwind, and a REST API in Express with JWT authentication on MySQL.",
        stack: ["Next.js", "React", "Tailwind", "Node.js", "Express", "MySQL", "JWT"],
        role:
          "Team of 9. I was the back-end and database lead and the top contributor (125 commits). I owned the MySQL schema and stored procedures, and built API routes (projects, users, user stories with states and priorities, WBS and tools) and middlewares.",
        result: "Delivered in the 2023-2 term of the Software Engineering course.",
        links: [{ label: "GitHub", href: LINKS.github }],
      },
      {
        id: "ecommerce-sales-system",
        group: "software",
        kind: "Full stack · Java & C#",
        title: "E-commerce sales management system",
        summary: "Sales system with cart, tracked orders, reviews and reports: Java back end with web services and a C# desktop client.",
        highlight: "Project lead · full stack · team of 5 · 175 commits",
        problem: "An online store needs to manage customers, sellers, products and orders end to end.",
        solution:
          "Layered Java back end (models, controllers and MySQL access) exposed through JAX-WS web services, consumed by a C# desktop client (Windows Forms). It includes a shopping cart, orders with status tracking, 1-to-5 reviews, filtered search, promotions and JasperSoft reports.",
        stack: ["Java", "JAX-WS", "MySQL", "C#", "Windows Forms", "JasperSoft"],
        role:
          "Team of 5. I led the project as a full stack developer and was the top contributor (175 commits). I built the shopping cart, order registration and listing, reviews, and the products-per-seller report.",
        result: "Delivered in the 2023-1 term of the Programming Languages 2 course.",
        links: [{ label: "GitHub", href: LINKS.github }],
      },
      {
        id: "ant-colony-routing",
        group: "software",
        kind: "Optimization · Back end",
        title: "Air cargo package routing",
        summary: "Ant colony algorithm in Java that assigns shipments to flights while respecting deadlines, capacity and time zones.",
        highlight: "Implemented the ACO · team of 5 · top contributor (78 commits)",
        problem: "Deciding which flights each package should take when there are many possible combinations between airports.",
        solution:
          "Ant colony optimization (ACO) in Java that assigns each shipment to a sequence of flights, respecting dispatch time, delivery deadline, flight and warehouse capacity, and time zones. It runs in a Spring Boot back end with SQL, and a React front end with Leaflet shows shipments on a map.",
        stack: ["Java", "Spring Boot", "SQL", "React", "Leaflet", "Material UI"],
        role:
          "Team of 5 and top contributor (78 commits). I implemented the ACO (40 ants, 40 iterations, pheromone evaporation) and the back-end APIs.",
        result: PENDING,
        links: [{ label: "Repository", href: null }],
      },
    ],
  },
  experience: {
    title: "Experience",
    jobs: [
      {
        org: "PwC Peru",
        role: "Technology & Innovation Intern",
        period: "Dec 2025 – Aug 2026",
        place: "Lima, Peru",
        bullets: [
          "Built bots that extract unstructured information from PDF documents to automate accounting processes.",
          "Built web scraping applications and automated data extraction from SAP for accounting clients.",
          "Delivered AI training sessions to more than 40 technical and non-technical colleagues.",
        ],
        note: "Client work under confidentiality: no code or data is published.",
      },
      {
        org: "Pontifical Catholic University of Peru (PUCP)",
        role: "Teaching Assistant (Jefe de práctica)",
        period: "Mar 2025 – present",
        place: "Lima, Peru",
        bullets: [
          "Support six undergraduate courses, including Machine Learning, Deep Learning, Natural Language Processing and Artificial Intelligence.",
          "Lead lab sessions and grade exams, presentations and projects.",
        ],
      },
      {
        org: "Finnerve",
        role: "Software Development & QA Intern",
        period: "Feb 2024 – Aug 2024",
        place: "Remote",
        bullets: [
          "Designed and ran automated and manual tests for a financial management platform.",
          "Provided technical support by diagnosing and reporting bugs.",
        ],
      },
    ],
    education: {
      school: "Pontifical Catholic University of Peru (PUCP)",
      degree: "B.S. in Computer Engineering",
      period: "2020 – 2026",
      details: [
        "Top 20% of the class (quinto superior).",
        "Thesis: a deep learning model to detect healthy and diseased lungs in rural areas using ultrasound images.",
      ],
    },
  },
  skills: {
    title: "Skills",
    groups: [
      {
        name: "ML & deep learning",
        items: ["PyTorch", "PyTorch Lightning", "TensorFlow", "scikit-learn", "NumPy", "pandas", "OpenCV"],
      },
      {
        name: "LLMs & NLP",
        items: ["RAG", "OpenAI (function calling)", "Qdrant", "LangChain", "Ollama", "Hugging Face Transformers"],
      },
      { name: "Languages", items: ["Python", "TypeScript", "JavaScript", "Java", "C", "C++", "C#"] },
      {
        name: "Development & deployment",
        items: ["Flask", "React", "Next.js", "NestJS", "Node.js", "Spring Boot", "AWS", "SQL", "Git", "Claude Code"],
      },
      { name: "Spoken languages", items: ["Spanish (native)", "English B2 · work experience in the US"] },
    ],
  },
  credentials: {
    title: "Certifications & activities",
    certsTitle: "Certifications",
    certs: [
      { name: "AWS Certified AI Practitioner (AIF-C01)", issuer: "Amazon Web Services · 2026 · 811/1000", href: LINKS.awsBadge },
      { name: "Scrum Fundamentals Certified (SFC)", issuer: "SCRUMstudy · 2025", href: LINKS.scrumCert },
      { name: "Alteryx Foundation", issuer: "Alteryx", href: null },
    ],
    activitiesTitle: "Activities",
    activities: [
      { role: "Speaker", name: "Winter Camp on Artificial Intelligence, PUCP", year: "2026" },
      { role: "Attendee", name: "Machine Learning Summer School, UCSP", year: "2025" },
      { role: "Attendee", name: "IEEE UFFC Latin American Ultrasonics Workshop, PUCP", year: "2026" },
    ],
  },
  contact: {
    title: "Contact",
    text: "Hiring for an ML or AI Engineer role, or working on a project where a model has to reach production? Let's talk.",
    email: "Send an email",
    cv: "Download CV (PDF)",
    cvOther: { label: "CV in Spanish (PDF)", href: LINKS.cvEs },
  },
};
