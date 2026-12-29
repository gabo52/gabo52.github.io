import { LINKS, PENDING } from "@/lib/site";
import type { Content } from "./types";

export const en: Content = {
  locale: "en",
  meta: {
    title: "Gabriel Durán · AI & Machine Learning Engineer",
    description:
      "Junior AI Engineer based in Lima, Peru. LLM agents and applications (function calling, RAG) and deep learning for healthcare, from the model to the app.",
    ogAlt: "Gabriel Durán, AI & Machine Learning Engineer: LLM agents and applications, and deep learning for healthcare.",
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
    projectGroups: { ai: "More AI projects", software: "Software engineering" },
    pendingTitle: "Missing data, to be completed",
    footer: "Built with Next.js and hosted on GitHub Pages.",
  },
  hero: {
    eyebrow: "Open to junior AI / ML Engineer roles",
    role: "AI & Machine Learning Engineer",
    value:
      "I build LLM agents and applications, and train deep learning models for healthcare. I take the idea all the way to a working app.",
    facts: ["Lima, Peru", "B.S. Computer Engineering, PUCP · top 20%", "Spanish (native) · English B2 (IELTS 6.5)"],
    proof: [
      { value: "28/28", label: "test scenarios · LLM agent", href: "#ferreteria-chatbot-t" },
      { value: "4.6/5", label: "medical review, 5 topics · RAG", href: "#medical-flashcards-rag-t" },
      { value: "97.9%", label: "F1 · thesis, 4 patients", href: "#lus-classification-t" },
    ],
    ctaPrimary: "See projects",
    ctaCv: "Download CV",
    trace: {
      title: "Sales assistant · Messenger",
      steps: [
        { kind: "user", text: "I want 2 bags of cement and an LED bulb" },
        { kind: "tool", tool: "consultar_productos", text: "price and stock from MySQL" },
        { kind: "bot", text: "2 bags of Portland cement: S/ 57.00\n1 LED bulb 12W: S/ 7.90\nTotal: S/ 64.90" },
        { kind: "tool", tool: "preparar_pedido", text: "delivery details and final summary" },
        { kind: "user", text: "Yes, I confirm" },
        { kind: "tool", tool: "registrar_pedido", text: "saves the order and updates stock" },
        { kind: "bot", text: "Thanks, Ana! Your order was registered as number 1." },
      ],
      caption: "fig. 01 — test conversation logged by the assistant, shortened and translated from Spanish, with the tool involved at each step",
    },
  },
  about: {
    title: "About me",
    paragraphs: [
      "I hold a B.S. in Computer Engineering from PUCP. I build LLM applications, such as function-calling agents and RAG systems, and train deep learning models for healthcare, like my thesis on lung ultrasound for rural areas.",
      "At PwC I automated processes with bots, web scraping and SAP, and delivered AI training. I'm a teaching assistant for Machine Learning, Deep Learning and NLP at PUCP, looking for my first AI / ML Engineer role.",
    ],
  },
  research: {
    title: "Research",
    figureCaption: "fig. 02 — lung ultrasound sweep (illustration)",
    intro:
      "Two lines of work on lung ultrasound at PUCP's Digital Signal Processing and Artificial Intelligence labs.",
    items: [
      {
        id: "lus-classification",
        tag: "Thesis",
        title: "Lung ultrasound classification for rural areas",
        period: "2024 – 2026",
        lab: "Digital Signal Processing Lab & Artificial Intelligence Lab, PUCP",
        summary:
          "I trained and compared 27 pretrained PyTorch models to tell healthy from diseased lungs in ultrasound from rural Peru. I picked MobileNetV3 Small because its Grad-CAM relies better on A- and B-lines, and integrated it into an app that works without internet (React + Flask).",
        problem:
          "Lung ultrasound is portable and low-cost, but reading it takes expertise that is scarce in rural areas. The question: can a model help tell healthy from diseased lungs?",
        approach:
          "I built the dataset by combining COVIDx-US (open source) with lung ultrasound videos from rural Peru acquired in a prior study (Marini et al., 2023). With OpenCV I cropped the videos and masked out logos; using that study's segmentations I kept the frames showing A- or B-lines. I then trained the classifier of 27 pretrained PyTorch models (transfer learning, convolutional layers frozen except in VGG16), splitting train and test by patient or video to avoid leakage between near-identical frames. I picked the model using F1, ROC curves and Grad-CAM, and integrated it into a local web app (React + Flask) that runs on a laptop.",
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
          "MobileNetV3 Small on the rural set: 326 frames from 4 patients never seen in training (3 healthy, 1 diseased). The same set was used to pick the model, so this is a preliminary result.",
        impact:
          "I chose MobileNetV3 Small, not the model with the highest F1, because in the images analyzed its Grad-CAM covers A-lines (healthy lung) and B-lines (diseased lung) better. It is also the lightest of the 27 (1.1M parameters, 5.6 MB), an advantage on low-resource hardware. The app does not show that heatmap yet. This is research work, not a validated clinical device.",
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
    title: "Projects",
    intro: "Agents, RAG and AI applications: from the interface to the service that runs the model.",
    toolsFigure: {
      title: "The model decides, the code validates",
      rows: [
        { tool: "buscar_informacion", to: "Qdrant · FAQ search" },
        { tool: "consultar_productos", to: "MySQL · price and stock" },
        { tool: "preparar_pedido", to: "MySQL · draft with total" },
        { tool: "registrar_pedido", to: "MySQL · transaction" },
      ],
      note: "The agent's 4 tools. None accepts prices or totals from the model: the code computes them.",
    },
    items: [
      {
        id: "ferreteria-chatbot",
        group: "ai",
        featured: true,
        kind: "LLM agent · Function calling",
        title: "Messenger sales assistant for hardware stores",
        summary:
          "Chatbot that answers questions, checks price and stock in MySQL and takes orders on Messenger, using OpenAI function calling and semantic search in Qdrant.",
        highlight:
          "Technical assessment · 28/28 self-written scenarios passed · 213 unit and 47 integration tests",
        problem: "A hardware store needs to serve customers on Messenger without the bot making up prices, offering out-of-stock items or placing orders the customer never confirmed.",
        solution:
          "The model decides what it needs through 4 tools (FAQ search in Qdrant, product lookup, prepare and place the order) and the code validates everything with zod. Prices, totals and stock come from MySQL; an order is placed only when the customer confirms the exact summary, and stock is decremented in a transaction. It connects to Messenger through a signed webhook and the Send API.",
        stack: ["OpenAI", "Qdrant", "MySQL", "Node.js", "Messenger API", "Express", "zod"],
        role:
          "Solo project, built as a technical assessment for an AI Developer role: architecture, back end, prompts, Messenger integration and tests. I coded it with the help of Claude Code.",
        result:
          "28 of 28 self-written conversation scenarios passed, evaluated with the real model and automatic checks. In local tests, the webhook answers Meta in 1 to 12 ms and processes in the background.",
        links: [
          { label: "Repository", href: "https://github.com/gabo52/ferreteria-chatbot" },
          { label: "Watch the video demo", primary: true, href: "https://drive.google.com/file/d/13NaPT7I4mlVcrnAAPxzxhSZ_nFPxX9Mt/view?usp=sharing" },
        ],
      },
      {
        id: "safago",
        group: "ai",
        featured: true,
        image: { src: "/projects/safago.webp", width: 650, height: 520, alt: "SAFAGO chat recommending Cancún and Punta Cana with estimated price, rating and tags.", caption: "Screenshot of the demo (Spanish UI), Dec 2026. Prices and ratings are model estimates." },
        kind: "LLM · Web app",
        title: "SAFAGO: AI travel recommender",
        summary: "Web platform that recommends travel destinations through natural conversation and searches flights in real time.",
        highlight:
          "Live demo · team of 2 · most commits on the team",
        problem: "Planning a trip means jumping between destination search engines and flight search engines.",
        solution:
          "Next.js chat where an OpenAI LLM interprets what the user wants, recommends destinations and searches flights with SerpAPI (Google Flights), showing layovers, booking links and TripAdvisor links. Destination images come from a curated database to avoid URLs made up by the model.",
        stack: ["OpenAI", "Next.js", "TypeScript", "SerpAPI", "Vercel", "Zustand", "Vitest"],
        role:
          "Team of 2. I replaced the N8N pipeline with a native Next.js implementation on OpenAI, added flight segments and layovers, booking and TripAdvisor links, and 67 unit tests for the AI pipeline. I worked with the help of Claude Code.",
        result: "Deployed on Vercel and available online.",
        links: [
          { label: "Try the demo", href: "https://safago-lilac.vercel.app", primary: true },
          { label: "Repository", href: "https://github.com/nazarethcr11/SAFAGO" },
        ],
      },
      {
        id: "medical-flashcards-rag",
        group: "ai",
        featured: true,
        image: { src: "/projects/flashcards.webp", width: 900, height: 720, alt: "Flashcard app showing five generated questions about diabetes.", caption: "Screenshot from the project report, 2025" },
        kind: "LLM · RAG",
        title: "Medical flashcard generator with RAG",
        summary: "Chat app that generates medical flashcards with RAG over the MedQA textbooks, comparing biomedical embeddings and local LLMs.",
        highlight:
          "Coursework · 4.6/5 in a medical review of 5 topics (best setup)",
        problem:
          "Turning medical textbooks into study cards takes time, and an LLM without sources can make answers up.",
        solution:
          "Chat web app (Next.js + Flask) that takes a disease and generates 5 Q&A flashcards: pathophysiology, etiology, clinical presentation, diagnosis and treatment. It uses RAG with LangChain over the English medical textbooks from MedQA: it retrieves the 5 most similar passages from a vector store, and a local LLM through Ollama, with low temperature to limit hallucinations, writes the cards. We compared two biomedical embeddings (BioBERT and S-BioMed-RoBERTa) and two LLMs (Llama 2 and Phi-3.5).",
        stack: ["LangChain", "Ollama", "Llama 2", "BioBERT", "Python", "Phi-3.5", "S-BioMed-RoBERTa", "Next.js", "Flask"],
        role:
          "Team of 5 and first author of the report. I chunked the MedQA textbooks and built the vector store with embeddings, organized the experiment and MedQuAD preprocessing notebooks, and documented the README.",
        result:
          "Deployed and working locally. In a 1-to-5 medical review over 5 diseases, Llama 2 + S-BioMed-RoBERTa had the best average (4.6/5) and Phi-3.5 scored 3.4–3.6. The app uses Llama 2 with BioBERT; 4.6 is from the best setup tested. Llama 2 was also faster (19.4 s per topic vs. 22.8–24.0 s). The review found an incorrect gastritis treatment, and that Llama 2 + BioBERT tended to follow U.S. clinical guidelines.",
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
        stack: ["OpenCV", "Flask", "pandas", "Next.js", "TypeScript", "Tailwind"],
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
        highlight:
          "Prototype: the detector is not trained on cytology yet",
        problem: "Reviewing Pap smear cytology images means locating and counting cells by hand.",
        solution:
          "Web prototype: upload and crop an image, a Flask service runs a YOLOv8 detector (Ultralytics + OpenCV) and returns the annotated image with per-class counts and average confidence. Analyses are kept in a history.",
        stack: ["YOLOv8", "OpenCV", "Flask", "Next.js", "TypeScript", "shadcn/ui"],
        role:
          "UI, API and model integration, starting from a Firebase Studio template.",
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
        highlight:
          "Coursework · Scrum Master with Jira · sentiment service",
        problem:
          "Managing an ice cream shop's content and automatically understanding the tone of its customers' comments.",
        solution:
          "Turborepo monorepo: CMS and landing page in Next.js, a NestJS API with Prisma, and a Flask service that labels each comment as positive, neutral or negative with a multilingual BERT model (Hugging Face Transformers), deployed on AWS. It includes a sentiment dashboard with trends over time, distribution, a word cloud and filters by date and product.",
        stack: ["Transformers", "AWS", "Next.js", "NestJS", "Flask", "Prisma", "TypeScript", "Jira"],
        role:
          "Team Scrum Master: I organized the team's work with Jira. I built the sentiment service, part of the dashboard (comments, surveys and word cloud) and the Villaparadas module.",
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
        highlight:
          "Coursework · back-end & database lead · team of 9",
        problem:
          "A software team needs its project management artifacts in one place: project charter, WBS, schedule, backlog, budget and risks.",
        solution:
          "Web app to create projects and manage their project charter, WBS, schedule, product backlog with user stories, team, budget, communication matrix, risk catalog, meeting minutes and team self-assessment. Next.js front end with Tailwind, and a REST API in Express with JWT authentication on MySQL.",
        stack: ["Next.js", "React", "Tailwind", "Node.js", "Express", "MySQL", "JWT"],
        role:
          "Team of 9. I was the back-end and database lead. I owned the MySQL schema and stored procedures, and built API routes (projects, users, user stories with states and priorities, WBS and tools) and middlewares.",
        result: "Delivered in the 2023-2 term of the Software Engineering course.",
        links: [{ label: "GitHub", href: LINKS.github }],
      },
      {
        id: "ecommerce-sales-system",
        group: "software",
        kind: "Full stack · Java & C#",
        title: "E-commerce sales management system",
        summary: "Sales system with cart, tracked orders, reviews and reports: Java back end with web services and a C# desktop client.",
        highlight:
          "Coursework · project lead · full stack · team of 5",
        problem: "An online store needs to manage customers, sellers, products and orders end to end.",
        solution:
          "Layered Java back end (models, controllers and MySQL access) exposed through JAX-WS web services, consumed by a C# desktop client (Windows Forms). It includes a shopping cart, orders with status tracking, 1-to-5 reviews, filtered search, promotions and JasperSoft reports.",
        stack: ["Java", "JAX-WS", "MySQL", "C#", "Windows Forms", "JasperSoft"],
        role:
          "Team of 5. I led the project as a full stack developer and had the most commits on the team. I built the shopping cart, order registration and listing, reviews, and the products-per-seller report.",
        result: "Delivered in the 2023-1 term of the Programming Languages 2 course.",
        links: [{ label: "GitHub", href: LINKS.github }],
      },
      {
        id: "ant-colony-routing",
        group: "software",
        kind: "Optimization · Back end",
        title: "Air cargo package routing",
        image: { src: "/projects/rutas-aereas.webp", width: 900, height: 600, alt: "Simulation map with dozens of planes between the Americas, Europe and Asia, colored green, yellow or red by occupancy.", caption: "Simulation with 240 test shipments. Color shows occupancy. Map © OpenStreetMap contributors." },
        summary: "Finds the earliest-arriving route for each shipment across 30 airports and simulates the operation on a map until it collapses.",
        highlight: "Exact-search planner, built on my own in 2026 · extends a course project by a team of 5",
        problem: "Deciding which flights each package should take when there are many possible combinations between airports.",
        solution: "An exact search scans flights by departure time and finds the earliest-arriving route for each shipment, direct or with connections. It respects the delivery deadline, flight and warehouse capacity, and time zones, and avoids connections that save 30 minutes or less. It optimizes each shipment separately, not the whole set. The ant colony (ACO) from the first version is still available as an alternative. The back end is Spring Boot, and the React and Leaflet front end shows the simulation, tracks shipments and summarizes the operation in a dashboard.",
        stack: ["Java", "Spring Boot", "SQLite", "React", "Leaflet", "Material UI"],
        role: "In 2024, in a team of 5, I implemented the ant colony and part of the back-end APIs. In December 2026 I picked the project up again on my own, with the help of Claude Code: I switched the planner to the exact search, added automated tests and fixed bugs.",
        result: PENDING,
        links: [{ label: "Repository", href: "https://github.com/gabo52/flight-package-routing" }],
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
      { name: "Spoken languages", items: ["Spanish (native)", "English B2 (IELTS 6.5) · Work and Travel in the US (2022–2023)"] },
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
      { role: "Staff and poster presenter", name: "WAIMLAP", year: "2026" },
      { role: "Attendee", name: "Machine Learning Summer School, UCSP", year: "2025" },
      { role: "Attendee", name: "IEEE UFFC Latin American Ultrasonics Workshop, PUCP", year: "2026" },
    ],
  },
  contact: {
    title: "Contact",
    text: "Hiring for an AI or ML Engineer role, or working on a project where a model has to reach production? Let's talk.",
    email: "Send an email",
    cv: "Download CV (PDF)",
    cvOther: { label: "CV in Spanish (PDF)", href: LINKS.cvEs },
  },
};
