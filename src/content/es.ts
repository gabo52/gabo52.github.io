import { LINKS, PENDING } from "@/lib/site";
import type { Content } from "./types";

export const es: Content = {
  locale: "es",
  meta: {
    title: "Gabriel Durán · Machine Learning Engineer",
    description:
      "Machine Learning Engineer Jr en Lima. Deep learning aplicado a salud (ultrasonido pulmonar) y automatización, del modelo en PyTorch a la aplicación en producción.",
    ogAlt: "Gabriel Durán, Machine Learning Engineer: IA aplicada a salud y automatización.",
  },
  ui: {
    skip: "Saltar al contenido",
    nav: {
      research: "Investigación",
      projects: "Proyectos",
      experience: "Experiencia",
      skills: "Habilidades",
      contact: "Contacto",
    },
    langSwitch: { label: "Read in English", target: "EN" },
    themeToggle: "Cambiar entre modo claro y oscuro",
    problem: "Problema",
    approach: "Enfoque",
    models: "Modelos",
    metrics: "Métricas",
    impact: "Impacto",
    solution: "Solución",
    stack: "Stack",
    role: "Mi rol",
    result: "Resultado",
    education: "Formación",
    details: "Ver detalles",
    projectGroups: { ai: "IA y machine learning", software: "Ingeniería de software" },
    pendingTitle: "Dato pendiente de completar",
    footer: "Hecho con Next.js y publicado en GitHub Pages.",
  },
  hero: {
    eyebrow: "Machine Learning Engineer · AI Engineer Jr",
    role: "Machine Learning Engineer",
    value:
      "IA aplicada a salud y automatización: entreno modelos de deep learning y los llevo hasta una aplicación que otras personas pueden usar.",
    facts: ["Lima, Perú", "Ing. Informática PUCP · quinto superior", "Español nativo · inglés B2"],
    proof: [
      { value: "97,9 %", label: "F1 · tesis de ultrasonido", href: "#lus-classification-t" },
      { value: "4,6/5", label: "evaluación clínica · RAG", href: "#medical-flashcards-rag-t" },
      { value: "40+", label: "personas capacitadas en IA", href: "#experience" },
    ],
    ctaPrimary: "Ver investigación",
    ctaCv: "Descargar CV",
    figureCaption: "fig. 01 — barrido sectorial de ultrasonido pulmonar (ilustración)",
  },
  about: {
    title: "Sobre mí",
    paragraphs: [
      "Soy bachiller en Ingeniería Informática por la PUCP. Entreno modelos de deep learning para salud, como el de mi tesis sobre ultrasonido pulmonar en zonas rurales, y los llevo hasta una API y una interfaz que se puedan usar.",
      "En PwC automaticé procesos con bots, web scraping y SAP, y dicté capacitaciones de IA. Soy jefe de práctica de Machine Learning, Deep Learning y NLP en la PUCP. Busco mi primer rol como ML / AI Engineer.",
    ],
  },
  research: {
    title: "Investigación",
    intro:
      "Dos líneas de trabajo sobre ultrasonido pulmonar en los laboratorios de Procesamiento de Señales Digitales e Inteligencia Artificial de la PUCP.",
    items: [
      {
        id: "lus-classification",
        tag: "Tesis",
        title: "Clasificación de ultrasonido pulmonar para zonas rurales",
        period: "2024 – 2026",
        lab: "Lab. de Procesamiento de Señales Digitales y Lab. de Inteligencia Artificial, PUCP",
        summary: "Entrené y comparé 27 modelos preentrenados en PyTorch para distinguir pulmones sanos y enfermos en ultrasonido de zonas rurales del Perú. Elegí MobileNetV3 Small por su Grad-CAM interpretable y su bajo peso, y lo desplegué en una app offline (React + Flask).",
        problem:
          "El ultrasonido pulmonar es portátil y de bajo costo, pero interpretarlo requiere experiencia que escasea en zonas rurales. La pregunta: ¿puede un modelo apoyar la distinción entre pulmones sanos y enfermos?",
        approach:
          "Armé el dataset uniendo COVIDx-US (open source) con videos de ultrasonido pulmonar tomados con el protocolo VSI en zonas rurales del Perú. Con OpenCV recorté los videos, apliqué máscaras para quitar logos y seleccioné los frames con líneas A o B. Luego hice fine-tuning de 27 modelos preentrenados en PyTorch, en 4 experimentos, separando entrenamiento y prueba por paciente para evitar fuga entre frames parecidos. Elegí el modelo con F1, curvas ROC y Grad-CAM, y lo desplegué en una app web offline (React + Flask) que corre en una laptop.",
        models: [
          "27 modelos · transfer learning",
          "VGG",
          "ResNet",
          "DenseNet",
          "GoogleNet / Inception",
          "EfficientNet",
          "MobileNetV3 Small (elegido)",
        ],
        metrics: [
          { label: "Accuracy", value: "97,9 %" },
          { label: "F1-score", value: "97,9 %" },
          { label: "Sensibilidad", value: "100 %" },
          { label: "Especificidad", value: "95,7 %" },
        ],
        metricsNote:
          "MobileNetV3 Small. Prueba sobre el conjunto rural: 326 frames de 4 pacientes que no se usaron en el entrenamiento.",
        impact:
          "Elegí MobileNetV3 Small, y no el de mayor F1, porque su Grad-CAM se concentra en las líneas A (pulmón sano) y en las líneas B (pulmón enfermo), así que el personal de salud puede ver en qué se basa. Además es el más liviano de los 27 (1,1 M de parámetros, 5,6 MB), lo que importa en equipos de bajos recursos. Es un trabajo de investigación, no un dispositivo clínico validado.",
        stack: ["PyTorch", "torchvision", "OpenCV", "Grad-CAM", "Flask", "React"],
        links: [{ label: "Tesis", href: null }],
      },
      {
        id: "lus-segmentation",
        tag: "Investigación",
        title: "Segmentación de artefactos en ultrasonido pulmonar",
        period: "2025",
        lab: "Lab. de Procesamiento de Señales Digitales, PUCP",
        summary: "Entrené y comparé tres arquitecturas de segmentación multiclase con PyTorch Lightning para localizar artefactos como la línea pleural y las líneas A y B en videos de ultrasonido pulmonar.",
        problem:
          "En el ultrasonido pulmonar, el diagnóstico se apoya en artefactos del video como la línea pleural, las líneas A y las líneas B. Localizarlos automáticamente hace que el resultado de un modelo sea más fácil de interpretar.",
        approach:
          "Analicé videos de ultrasonido pulmonar para identificar y caracterizar esos artefactos. Entrené y comparé tres arquitecturas de segmentación multiclase con PyTorch Lightning, midiendo con torchmetrics.",
        models: ["U-Net", "Attention U-Net", "Multi Attention U-Net"],
        metrics: [],
        impact:
          "Una máscara muestra dónde está la evidencia en la imagen, no solo una etiqueta. Eso facilita que el personal de salud revise lo que el modelo detecta.",
        stack: ["PyTorch Lightning", "PyTorch", "segmentation_models_pytorch", "torchmetrics"],
        links: [],
      },
    ],
  },
  projects: {
    title: "Proyectos destacados",
    intro: "Herramientas y sistemas full stack: de la interfaz al servicio que corre el modelo o el algoritmo.",
    items: [
      {
        id: "ferreteria-chatbot",
        group: "ai",
        kind: "Agente LLM · Function calling",
        title: "Asistente de ventas por Messenger para ferreterías",
        summary: "Chatbot que responde preguntas, consulta stock real y registra pedidos por Messenger, con function calling de OpenAI, búsqueda semántica en Qdrant y MySQL.",
        highlight: "Prueba técnica · 28/28 conversaciones correctas · 213 tests unitarios y 47 de integración",
        problem: "Una ferretería necesita atender por Messenger sin que el bot invente precios, ofrezca productos agotados o registre pedidos que el cliente no confirmó.",
        solution:
          "El modelo decide qué información necesita con 4 herramientas (preguntas frecuentes en Qdrant, consulta de productos, preparar y registrar el pedido) y el código valida todo con zod. Precios, totales y stock salen de MySQL; el pedido solo se registra si el cliente confirma el resumen exacto, y el stock se descuenta en una transacción. Se conecta a Messenger con un webhook firmado y la Send API.",
        stack: ["Node.js", "Express", "OpenAI", "Qdrant", "MySQL", "Messenger API", "zod"],
        role:
          "Proyecto individual, desarrollado como prueba técnica para un puesto de AI Developer: arquitectura, backend, prompts, integración con Messenger y pruebas.",
        result: "28 de 28 conversaciones evaluadas con el modelo real fueron correctas. El webhook responde a Meta en 1 a 12 ms y procesa en segundo plano.",
        links: [
          { label: "Repositorio", href: "https://github.com/gabo52/ferreteria-chatbot" },
          { label: "Demo en video", href: "https://drive.google.com/file/d/13NaPT7I4mlVcrnAAPxzxhSZ_nFPxX9Mt/view?usp=sharing" },
        ],
      },
      {
        id: "safago",
        group: "ai",
        kind: "LLM · App web",
        title: "SAFAGO: recomendador de viajes con IA",
        summary: "Plataforma web que recomienda destinos turísticos por conversación natural y busca vuelos en tiempo real.",
        highlight: "Demo en vivo · contribuidor con más commits (10)",
        problem: "Planificar un viaje obliga a saltar entre buscadores de destinos y de vuelos.",
        solution:
          "Chat en Next.js donde un LLM de OpenAI interpreta lo que busca el usuario, recomienda destinos y busca vuelos con SerpAPI (Google Flights), mostrando escalas, enlaces de reserva y de TripAdvisor. Las imágenes de los destinos salen de una base curada para evitar URLs inventadas por el modelo.",
        stack: ["Next.js", "TypeScript", "OpenAI", "SerpAPI", "Zustand", "Vitest", "Vercel"],
        role:
          "Equipo de 2. Reemplacé el pipeline de N8N por una implementación propia en Next.js con OpenAI, agregué los segmentos y escalas de los vuelos, los enlaces de reserva y de TripAdvisor, y 67 tests unitarios del pipeline de IA.",
        result: "Desplegado en Vercel y disponible en línea.",
        links: [
          { label: "Demo", href: "https://safago-lilac.vercel.app" },
          { label: "Repositorio", href: "https://github.com/nazarethcr11/SAFAGO" },
        ],
      },
      {
        id: "medical-flashcards-rag",
        group: "ai",
        kind: "LLM · RAG",
        title: "Generador de flashcards médicas con RAG",
        summary: "App de chat que genera flashcards médicas con RAG sobre los libros de MedQA, comparando embeddings biomédicos y LLMs locales.",
        highlight: "4,6/5 en evaluación clínica (Llama 2 + S-BioMed-RoBERTa)",
        problem:
          "Preparar tarjetas de estudio de medicina a partir de libros toma tiempo, y un LLM sin fuentes puede inventar respuestas.",
        solution:
          "Aplicación web de chat (Next.js + Flask) que, a partir de una enfermedad, genera 5 flashcards de pregunta y respuesta: fisiopatología, etiología, presentación clínica, diagnóstico y tratamiento. Usa RAG con LangChain sobre los libros de medicina en inglés de MedQA: recupera los 5 fragmentos más parecidos de una base vectorial y un LLM local vía Ollama, con temperatura baja para limitar alucinaciones, escribe las tarjetas. Comparamos dos embeddings biomédicos (BioBERT y S-BioMed-RoBERTa) y dos LLMs (Llama 2 y Phi-3.5).",
        stack: ["Python", "LangChain", "Ollama", "Llama 2", "Phi-3.5", "BioBERT", "S-BioMed-RoBERTa", "Next.js"],
        role:
          "Equipo de 5 y primer autor del informe. Dividí los libros de MedQA en fragmentos y creé la base vectorial con embeddings, organicé los notebooks de experimentos y de preprocesamiento de MedQuAD, y documenté el README.",
        result:
          "Funcionó desplegado en local. En una evaluación clínica de 1 a 5 sobre 5 enfermedades, Llama 2 + S-BioMed-RoBERTa obtuvo el mejor promedio (4,6/5) y Phi-3.5, entre 3,4 y 3,6. Llama 2 también respondió más rápido (19,4 s por tema frente a 22,8–24,0 s). La evaluación detectó un tratamiento de gastritis incorrecto, y que Llama 2 + BioBERT tendía a seguir guías clínicas de EE. UU.",
        links: [{ label: "Repositorio", href: "https://github.com/gabo52/PLN_Medical_Flashcard" }],
      },
      {
        id: "video-frame-classifier",
        group: "ai",
        kind: "Herramienta de datos · ML",
        title: "Video Frame Classifier",
        summary: "Herramienta web para etiquetar frames de video con atajos de teclado y exportar las etiquetas a CSV para armar datasets.",
        problem:
          "Armar un dataset a partir de videos implica revisar y etiquetar frames uno por uno, un trabajo lento y fácil de equivocar.",
        solution:
          "Aplicación web que extrae frames de un video con OpenCV (uno de cada tres), los muestra en una interfaz en Next.js y permite etiquetarlos como normal, anormal o descartado con atajos de teclado (← → N A I). Las etiquetas se exportan a CSV con pandas.",
        stack: ["Next.js", "TypeScript", "Tailwind", "Flask", "OpenCV", "pandas"],
        role: "Desarrollo completo, frontend y backend.",
        result: "[PENDIENTE: uso real, por ejemplo cuántos frames se etiquetaron y para qué dataset]",
        links: [
          { label: "Repositorio", href: "https://github.com/gabo52/Video-Frame-Classifier" },
          { label: "Demo", href: null },
        ],
      },
      {
        id: "pap-smear-analyzer",
        group: "ai",
        kind: "Visión por computadora · Prototipo",
        title: "Pap Smear Analyzer",
        summary: "Prototipo web que corre detección de objetos con YOLOv8 sobre imágenes de citología y devuelve la imagen anotada con conteos por clase.",
        highlight: "Prototipo de punta a punta: interfaz, API e integración del detector",
        problem:
          "Revisar imágenes de citología de Papanicolaou exige localizar y contar células a mano.",
        solution:
          "Prototipo web: subes y recortas la imagen, un servicio en Flask corre un detector YOLOv8 (Ultralytics + OpenCV) y devuelve la imagen anotada con el conteo y la confianza promedio por clase. Los análisis quedan en un historial.",
        stack: ["Next.js", "TypeScript", "shadcn/ui", "Flask", "YOLOv8", "OpenCV"],
        role: "Desarrollo completo: interfaz, API e integración del modelo.",
        result:
          "Prototipo funcional de punta a punta. El detector todavía usa los pesos base de YOLOv8n. [PENDIENTE: modelo entrenado en citología y sus métricas]",
        links: [
          { label: "Repositorio", href: "https://github.com/gabo52/pap-smear-analyzer" },
          { label: "Demo", href: null },
        ],
      },
      {
        id: "sentiment-cms",
        group: "ai",
        kind: "Full stack · NLP",
        title: "Villaizan CMS con análisis de sentimientos",
        summary: "CMS full stack con un servicio de análisis de sentimientos (BERT multilingüe) desplegado en AWS y un dashboard de opiniones.",
        highlight: "Scrum Master con Jira · contribuidor con más commits (121)",
        problem:
          "Gestionar el contenido de una heladería y entender de forma automática el tono de los comentarios de sus clientes.",
        solution:
          "Monorepo con Turborepo: CMS y landing en Next.js, API en NestJS con Prisma, y un servicio en Flask que clasifica cada comentario como positivo, neutro o negativo con un modelo BERT multilingüe (Hugging Face Transformers), desplegado en AWS. Incluye un dashboard de sentimientos con la evolución en el tiempo, la distribución, una nube de palabras y filtros por fecha y producto.",
        stack: ["Next.js", "NestJS", "Prisma", "Flask", "Transformers", "TypeScript", "AWS", "Jira"],
        role:
          "Scrum Master del equipo: organicé el trabajo del equipo con Jira. También fui el contribuidor con más commits del repositorio (121). Hice el servicio de sentimientos, el dashboard de sentimientos y encuestas, y el módulo de Villaparadas.",
        result: "Entregado en el ciclo 2024-2. [PENDIENTE: demo o capturas]",
        links: [
          { label: "Repositorio", href: "https://github.com/JuanAngelo1/DP2-Villaizan-CMS" },
          { label: "Demo", href: null },
        ],
      },
      {
        id: "project-management-platform",
        group: "software",
        kind: "Full stack · Backend y base de datos",
        title: "Plataforma de gestión de proyectos de software",
        summary: "App web para gestionar proyectos de software: acta de constitución, EDT, cronograma, backlog, presupuesto y riesgos.",
        highlight: "Responsable de backend y base de datos · equipo de 9 · 125 commits",
        problem:
          "Un equipo de software necesita tener en un solo lugar los artefactos de gestión de su proyecto: acta de constitución, EDT, cronograma, backlog, presupuesto y riesgos.",
        solution:
          "Aplicación web para crear proyectos y gestionar su acta de constitución, EDT, cronograma, product backlog con historias de usuario, equipo, presupuesto, matriz de comunicaciones, catálogo de riesgos, actas de reunión y autoevaluación del equipo. Frontend en Next.js con Tailwind, y API REST en Express con autenticación JWT sobre MySQL.",
        stack: ["Next.js", "React", "Tailwind", "Node.js", "Express", "MySQL", "JWT"],
        role:
          "Equipo de 9. Fui el responsable de backend y de base de datos, y el contribuidor con más commits (125). Me encargué del esquema MySQL y los procedimientos almacenados, y desarrollé rutas de la API (proyectos, usuarios, historias de usuario con estados y prioridades, EDT y herramientas) y middlewares.",
        result: "Entregado en el ciclo 2023-2 del curso de Ingeniería de Software.",
        links: [{ label: "GitHub", href: LINKS.github }],
      },
      {
        id: "ecommerce-sales-system",
        group: "software",
        kind: "Full stack · Java y C#",
        title: "Sistema de gestión de ventas e-commerce",
        summary: "Sistema de ventas con carrito, pedidos con seguimiento, reseñas y reportes: backend en Java con servicios web y cliente de escritorio en C#.",
        highlight: "Lideré el proyecto · full stack · equipo de 5 · 175 commits",
        problem:
          "Una tienda en línea necesita gestionar clientes, vendedores, productos y pedidos de punta a punta.",
        solution:
          "Backend en Java por capas (modelos, controladores y acceso a MySQL) expuesto con servicios web JAX-WS, y un cliente de escritorio en C# (Windows Forms) que los consume. Incluye carrito de compras, pedidos con seguimiento de estados, reseñas de 1 a 5, búsqueda con filtros, promociones y reportes con JasperSoft.",
        stack: ["Java", "JAX-WS", "MySQL", "C#", "Windows Forms", "JasperSoft"],
        role:
          "Equipo de 5. Lideré el proyecto como desarrollador full stack y fui el contribuidor con más commits (175). Desarrollé el carrito de compras, el registro y listado de pedidos, las reseñas y el reporte de productos por vendedor.",
        result: "Entregado en el ciclo 2023-1 del curso de Lenguaje de Programación 2.",
        links: [{ label: "GitHub", href: LINKS.github }],
      },
      {
        id: "ant-colony-routing",
        group: "software",
        kind: "Optimización · Backend",
        title: "Enrutamiento de paquetes para envíos aéreos",
        summary: "Algoritmo de colonia de hormigas en Java que asigna envíos a vuelos respetando plazos, capacidad y husos horarios.",
        highlight: "Implementé el ACO · equipo de 5 · 78 commits, el mayor aporte",
        problem:
          "Decidir en qué vuelos viaja cada paquete cuando hay muchas combinaciones posibles entre aeropuertos.",
        solution:
          "Algoritmo de colonia de hormigas (ACO) en Java que asigna cada envío a una secuencia de vuelos. Respeta la hora de despacho, el plazo de entrega, la capacidad de los vuelos y de los almacenes, y los husos horarios. Corre en un backend Spring Boot con SQL, y un frontend en React con Leaflet muestra los envíos en un mapa.",
        stack: ["Java", "Spring Boot", "SQL", "React", "Leaflet", "Material UI"],
        role:
          "Equipo de 5 y el contribuidor con más commits (78). Implementé el ACO (40 hormigas, 40 iteraciones, evaporación de feromonas) y las APIs del backend.",
        result: PENDING,
        links: [{ label: "Repositorio", href: null }],
      },
    ],
  },
  experience: {
    title: "Experiencia",
    jobs: [
      {
        org: "PwC Perú",
        role: "Practicante de Tecnología e Innovación",
        period: "dic. 2025 – ago. 2026",
        place: "Lima, Perú",
        bullets: [
          "Desarrollé bots que extraen información no estructurada de documentos PDF para automatizar procesos contables.",
          "Construí aplicaciones de web scraping y automaticé la extracción de información en SAP para clientes del área contable.",
          "Dicté capacitaciones de inteligencia artificial a más de 40 colaboradores, técnicos y no técnicos.",
        ],
        note: "Trabajo para clientes bajo confidencialidad: no se publica código ni datos.",
      },
      {
        org: "Pontificia Universidad Católica del Perú",
        role: "Jefe de práctica (instructor universitario)",
        period: "mar. 2025 – actualidad",
        place: "Lima, Perú",
        bullets: [
          "Apoyo seis cursos de pregrado, entre ellos Aprendizaje Automático, Deep Learning, Procesamiento de Lenguaje Natural e Inteligencia Artificial.",
          "Guío laboratorios y evalúo exámenes, exposiciones y proyectos.",
        ],
      },
      {
        org: "Finnerve",
        role: "Practicante de Desarrollo de Software y QA",
        period: "feb. 2024 – ago. 2024",
        place: "Remoto",
        bullets: [
          "Diseñé y ejecuté pruebas automatizadas y manuales de una plataforma de gestión financiera.",
          "Di soporte técnico diagnosticando y reportando errores.",
        ],
      },
    ],
    education: {
      school: "Pontificia Universidad Católica del Perú (PUCP)",
      degree: "Bachiller en Ingeniería Informática",
      period: "2020 – 2026",
      details: [
        "Quinto superior.",
        "Tesis: modelo de aprendizaje profundo para detectar pulmones sanos y enfermos en zonas rurales mediante imágenes de ultrasonido.",
      ],
    },
  },
  skills: {
    title: "Habilidades",
    groups: [
      {
        name: "ML y deep learning",
        items: ["PyTorch", "PyTorch Lightning", "TensorFlow", "scikit-learn", "NumPy", "pandas", "OpenCV"],
      },
      {
        name: "LLMs y NLP",
        items: ["RAG", "OpenAI (function calling)", "Qdrant", "LangChain", "Ollama", "Hugging Face Transformers"],
      },
      { name: "Lenguajes", items: ["Python", "TypeScript", "JavaScript", "Java", "C", "C++", "C#"] },
      {
        name: "Desarrollo y despliegue",
        items: ["Flask", "React", "Next.js", "NestJS", "Node.js", "Spring Boot", "AWS", "SQL", "Git", "Claude Code"],
      },
      { name: "Idiomas", items: ["Español (nativo)", "Inglés B2 · experiencia laboral en EE. UU."] },
    ],
  },
  credentials: {
    title: "Certificaciones y actividades",
    certsTitle: "Certificaciones",
    certs: [
      { name: "AWS Certified AI Practitioner (AIF-C01)", issuer: "Amazon Web Services · 2026 · 811/1000", href: LINKS.awsBadge },
      { name: "Scrum Fundamentals Certified (SFC)", issuer: "SCRUMstudy · 2025", href: LINKS.scrumCert },
      { name: "Alteryx Foundation", issuer: "Alteryx", href: null },
    ],
    activitiesTitle: "Actividades",
    activities: [
      { role: "Ponente", name: "Winter Camp en Inteligencia Artificial, PUCP", year: "2026" },
      { role: "Asistente", name: "Machine Learning Summer School, UCSP", year: "2025" },
      { role: "Asistente", name: "IEEE UFFC Latin American Ultrasonics Workshop, PUCP", year: "2026" },
    ],
  },
  contact: {
    title: "Contacto",
    text: "¿Tienes un rol de ML o AI Engineer, o un proyecto donde un modelo tenga que llegar a producción? Escríbeme.",
    email: "Escribir un email",
    cv: "Descargar CV (PDF, español)",
    cvOther: { label: "CV en inglés (PDF)", href: LINKS.cvEn },
  },
};
