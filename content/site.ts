// Contenido del portafolio en inglés y español. Única fuente de verdad del texto.
// Regla de Ray (30-nov-2026): los proyectos de clientes van anónimos (sin nombres, logos ni enlaces).

export type Locale = "en" | "es";

export const links = {
  email: "ray.lor.vil@gmail.com",
  linkedin: "https://www.linkedin.com/in/rayloria",
  upwork: "https://www.upwork.com/freelancers/~0161bb331f320fc608",
  github: "https://github.com/RayLoria",
  pura: "https://www.puratechnologies.com",
};

type Service = { tag: string; title: string; body: string; points: string[] };
type Project = {
  kind: "own" | "client";
  name: string;
  label: string;
  summary: string;
  points: string[];
  stack: string[];
  link?: { href: string; text: string };
  image?: string;
};

export type SiteContent = {
  meta: { title: string; description: string };
  nav: { services: string; work: string; stack: string; about: string; contact: string; switchTo: string };
  hero: {
    eyebrow: string;
    title: string;
    titleAccent: string;
    lead: string;
    ctaPrimary: string;
    ctaSecondary: string;
    status: string;
  };
  proof: { value: string; label: string }[];
  services: { kicker: string; title: string; items: Service[] };
  work: { kicker: string; title: string; note: string; ownBadge: string; clientBadge: string; items: Project[] };
  process: { kicker: string; title: string; steps: { title: string; body: string }[] };
  stack: { kicker: string; title: string; groups: { name: string; items: string[] }[] };
  about: { kicker: string; title: string; paragraphs: string[]; facts: { label: string; value: string }[] };
  contact: { kicker: string; title: string; body: string; emailLabel: string; copy: string; copied: string };
  footer: { rights: string; built: string };
};

const en: SiteContent = {
  meta: {
    title: "Ray Loria — Full Stack & AI Developer",
    description:
      "Full stack & AI developer in Costa Rica. AI agents for WhatsApp, n8n automations and custom websites for small and mid-sized businesses.",
  },
  nav: { services: "Services", work: "Work", stack: "Stack", about: "About", contact: "Contact", switchTo: "ES" },
  hero: {
    eyebrow: "Full Stack & AI Developer · Costa Rica",
    title: "AI agents, automations and websites",
    titleAccent: "running in production.",
    lead:
      "I'm Ray Loria, founder of Pura Technologies. I help small and mid-sized businesses sell more and do less manual work: WhatsApp agents that answer and book calls, n8n workflows that remove repetitive tasks, and fast websites that turn visits into clients.",
    ctaPrimary: "Email me",
    ctaSecondary: "See my work",
    status: "Available for new projects",
  },
  proof: [
    { value: "24/7", label: "AI sales agent on WhatsApp, live" },
    { value: "7+", label: "years building for the web" },
    { value: "CR · US", label: "clients in Costa Rica and the United States" },
    { value: "1 day", label: "to reply to new inquiries" },
  ],
  services: {
    kicker: "Services",
    title: "What I can build for you",
    items: [
      {
        tag: "01",
        title: "AI agents for WhatsApp",
        body: "An assistant that answers your customers in seconds, any time of day, using only the information you approve.",
        points: ["Qualifies leads and books calls in Google Calendar", "Hands the chat to a human when needed", "Built-in CRM and alerts if something fails"],
      },
      {
        tag: "02",
        title: "Automation with n8n",
        body: "Workflows that connect your forms, spreadsheets, email, WhatsApp and CRM so repetitive work happens on its own.",
        points: ["Follow-ups and reminders on schedule", "Daily limits, logs and safe retries", "Built on accounts you own — no lock-in"],
      },
      {
        tag: "03",
        title: "Custom websites",
        body: "Fast, bilingual websites in Next.js and React, designed to turn visits into messages and bookings.",
        points: ["Mobile-first and tested on slow networks", "Booking, forms and analytics integrated", "Cinematic or 3D when it helps the story"],
      },
      {
        tag: "04",
        title: "Operational diagnosis",
        body: "I review how your business works day to day, find where time or money leaks, and rank what to automate first.",
        points: ["Process map and quick wins", "Estimated savings vs. build cost", "A clear, prioritized roadmap"],
      },
    ],
  },
  work: {
    kicker: "Selected work",
    title: "Real projects, shipped and in use",
    note: "Client projects are shown without names to protect their privacy. Details available on request.",
    ownBadge: "Own product",
    clientBadge: "Client project",
    items: [
      {
        kind: "own",
        name: "Aura",
        label: "AI sales agent on WhatsApp",
        summary:
          "Pura Technologies' sales assistant. It answers leads on WhatsApp, explains services and prices from approved rules, and books calls with me.",
        points: [
          "Structured LLM outputs + business rules — it never invents prices",
          "Admin panel with a built-in CRM, stages and outbound sequences with daily caps",
          "Google Calendar booking (Meet or phone) and human-takeover mode",
          "Watchdog that alerts me on WhatsApp if anything fails",
        ],
        stack: ["Next.js", "TypeScript", "SQLite", "Claude (OpenRouter)", "Google Calendar", "Docker"],
      },
      {
        kind: "own",
        name: "Pura Technologies",
        label: "Immersive 3D company website",
        summary: "The website of my company: an immersive 3D experience with a contact form that routes to WhatsApp and email.",
        points: ["Three.js scene optimized for mobile", "Preview site for every pull request", "Automatic deploys with GitHub Actions"],
        stack: ["Three.js", "GSAP", "Vite", "GitHub Actions", "Firebase Hosting"],
        link: { href: links.pura, text: "puratechnologies.com" },
      },
      {
        kind: "own",
        name: "Prospecting pipeline",
        label: "Outbound automation with n8n",
        summary:
          "An end-to-end prospecting system: leads in a shared sheet, email sequences, WhatsApp first messages through Aura, and reply tracking.",
        points: ["20 emails and 10 WhatsApp messages per day, with human approval per batch", "Replies and unsubscribes logged automatically", "Calls booked straight into the calendar"],
        stack: ["n8n", "Google Sheets", "Gmail", "REST APIs", "Webhooks"],
      },
      {
        kind: "client",
        name: "Psychology clinic",
        image: "/work/clinica-psicologia.webp",
        label: "Website redesign + appointments dashboard",
        summary:
          "Redesign of a psychology clinic's website with online booking, analytics and cookie consent, plus a private dashboard built on their booking system's API.",
        points: ["Online booking integrated with their scheduling platform", "Dashboard with daily appointment totals and login", "GA4 and consent banner"],
        stack: ["HTML/CSS/JS", "Node.js", "REST API", "Docker", "Firebase Hosting"],
      },
      {
        kind: "client",
        name: "Tours & transport company",
        image: "/work/tours-transporte.webp",
        label: "Cinematic bilingual website",
        summary:
          "A cinematic, bilingual website for a transport, car rental and tours company, with AI-assisted video scenes and calendar booking.",
        points: ["Chained AI video scenes for the hero", "Animated scroll that also works on phones", "Booking through Google Calendar"],
        stack: ["JavaScript", "AI video", "Google Calendar", "Firebase Hosting"],
      },
      {
        kind: "client",
        name: "Cleaning company (US & CR)",
        image: "/work/limpieza.webp",
        label: "Bilingual website + sales material",
        summary: "A bilingual website for a cleaning company operating in Miami and Costa Rica, plus brochures and a sales presentation.",
        points: ["EN/ES site on their own domain", "Print brochures and pitch deck", "Mobile-first and fast on slow networks"],
        stack: ["HTML/CSS/JS", "Docker", "Firebase Hosting"],
      },
      {
        kind: "client",
        name: "Medical aesthetics clinic",
        image: "/work/clinica-estetica.webp",
        label: "Website + business audit",
        summary: "Website design options and a business audit for a medical aesthetics clinic; the chosen version is live.",
        points: ["Several design directions to choose from", "Audit with concrete improvement points", "Live on Firebase Hosting with its own domain"],
        stack: ["HTML/CSS/JS", "Firebase Hosting", "Design"],
      },
    ],
  },
  process: {
    kicker: "How I work",
    title: "Simple, transparent, measurable",
    steps: [
      { title: "Discovery call", body: "We talk about your goals and where the work piles up. No cost, no commitment." },
      { title: "Clear proposal", body: "Fixed scope, timeline and price — and what I will not build." },
      { title: "Build with previews", body: "You see progress on a staging link. Nothing goes live without your OK." },
      { title: "Launch & handover", body: "Documentation, monitoring and a short walkthrough so your team can run it." },
    ],
  },
  stack: {
    kicker: "Stack",
    title: "Tools I use every day",
    groups: [
      { name: "Frontend", items: ["Next.js", "React", "TypeScript", "JavaScript", "Tailwind CSS", "Three.js", "WordPress"] },
      { name: "Backend & data", items: ["Node.js", "PostgreSQL", "SQLite", "Firebase", "REST APIs", "Webhooks"] },
      { name: "AI & automation", items: ["Claude API", "OpenAI API", "Structured outputs", "n8n", "WhatsApp agents"] },
      { name: "Delivery", items: ["Git & GitHub", "GitHub Actions", "Docker", "EasyPanel", "Firebase Hosting"] },
    ],
  },
  about: {
    kicker: "About",
    title: "Developer and founder",
    paragraphs: [
      "I started building websites in 2019 and founded Pura Technologies in 2021. Today I design, build and run the systems my clients depend on — from the first call to monitoring in production.",
      "I trained as a full stack developer at MIT xPRO (MERN) and come from an industrial engineering background, so I think in processes: where the time goes, what can be automated, and how to measure the result.",
    ],
    facts: [
      { label: "Based in", value: "San José, Costa Rica (UTC−6)" },
      { label: "Languages", value: "Spanish (native) · English" },
      { label: "Education", value: "MIT xPRO — Full-Stack Development (MERN)" },
      { label: "Company", value: "Founder, Pura Technologies" },
    ],
  },
  contact: {
    kicker: "Contact",
    title: "Have a process that repeats every day?",
    body: "Tell me what takes up your team's time. I'll reply within one business day with ideas and next steps.",
    emailLabel: "Email",
    copy: "Copy",
    copied: "Copied",
  },
  footer: { rights: "All rights reserved.", built: "Built with Next.js · Hosted on GitHub Pages" },
};

const es: SiteContent = {
  meta: {
    title: "Ray Loria — Desarrollador Full Stack e IA",
    description:
      "Desarrollador full stack e IA en Costa Rica. Agentes de IA para WhatsApp, automatizaciones con n8n y webs a medida para pequeñas y medianas empresas.",
  },
  nav: { services: "Servicios", work: "Proyectos", stack: "Stack", about: "Sobre mí", contact: "Contacto", switchTo: "EN" },
  hero: {
    eyebrow: "Desarrollador Full Stack e IA · Costa Rica",
    title: "Agentes de IA, automatizaciones y webs",
    titleAccent: "funcionando en producción.",
    lead:
      "Soy Ray Loria, fundador de Pura Technologies. Ayudo a pequeñas y medianas empresas a vender más y a trabajar menos a mano: agentes de WhatsApp que responden y agendan llamadas, flujos de n8n que eliminan tareas repetitivas y webs rápidas que convierten visitas en clientes.",
    ctaPrimary: "Escríbeme",
    ctaSecondary: "Ver proyectos",
    status: "Disponible para proyectos nuevos",
  },
  proof: [
    { value: "24/7", label: "agente de ventas con IA en WhatsApp, en producción" },
    { value: "7+", label: "años construyendo para la web" },
    { value: "CR · EE. UU.", label: "clientes en Costa Rica y Estados Unidos" },
    { value: "1 día", label: "para responder consultas nuevas" },
  ],
  services: {
    kicker: "Servicios",
    title: "Lo que puedo construir para ti",
    items: [
      {
        tag: "01",
        title: "Agentes de IA para WhatsApp",
        body: "Un asistente que responde a tus clientes en segundos, a cualquier hora, usando solo la información que tú apruebas.",
        points: ["Califica prospectos y agenda llamadas en Google Calendar", "Pasa el chat a una persona cuando hace falta", "CRM propio y avisos si algo falla"],
      },
      {
        tag: "02",
        title: "Automatización con n8n",
        body: "Flujos que conectan tus formularios, hojas de cálculo, correo, WhatsApp y CRM para que el trabajo repetitivo se haga solo.",
        points: ["Seguimientos y recordatorios a tiempo", "Topes diarios, registros y reintentos seguros", "En cuentas tuyas, sin dependencia"],
      },
      {
        tag: "03",
        title: "Webs a medida",
        body: "Webs rápidas y bilingües en Next.js y React, pensadas para convertir visitas en mensajes y reservas.",
        points: ["Primero el celular, probadas con red lenta", "Reservas, formularios y analítica integrados", "Cinematográficas o en 3D cuando suman"],
      },
      {
        tag: "04",
        title: "Diagnóstico operativo",
        body: "Reviso cómo trabaja tu negocio día a día, encuentro dónde se pierde tiempo o dinero y ordeno qué automatizar primero.",
        points: ["Mapa de procesos y mejoras rápidas", "Ahorro estimado frente al costo", "Una hoja de ruta clara y priorizada"],
      },
    ],
  },
  work: {
    kicker: "Proyectos",
    title: "Proyectos reales, entregados y en uso",
    note: "Los proyectos de clientes se muestran sin nombres para proteger su privacidad. Más detalles a pedido.",
    ownBadge: "Producto propio",
    clientBadge: "Proyecto de cliente",
    items: [
      {
        kind: "own",
        name: "Aura",
        label: "Agente de ventas con IA en WhatsApp",
        summary:
          "La asistente de ventas de Pura Technologies. Atiende prospectos por WhatsApp, explica servicios y precios a partir de reglas aprobadas y agenda llamadas conmigo.",
        points: [
          "Salidas estructuradas del modelo + reglas de negocio: nunca inventa precios",
          "Panel con CRM propio, etapas y secuencias de mensajes con tope diario",
          "Agenda en Google Calendar (Meet o teléfono) y modo humano",
          "Vigilante que me avisa por WhatsApp si algo falla",
        ],
        stack: ["Next.js", "TypeScript", "SQLite", "Claude (OpenRouter)", "Google Calendar", "Docker"],
      },
      {
        kind: "own",
        name: "Pura Technologies",
        label: "Web corporativa inmersiva en 3D",
        summary: "La web de mi empresa: una experiencia inmersiva en 3D con un formulario que llega a WhatsApp y al correo.",
        points: ["Escena en Three.js optimizada para celular", "Web de prueba por cada pull request", "Publicación automática con GitHub Actions"],
        stack: ["Three.js", "GSAP", "Vite", "GitHub Actions", "Firebase Hosting"],
        link: { href: links.pura, text: "puratechnologies.com" },
      },
      {
        kind: "own",
        name: "Sistema de prospección",
        label: "Prospección automatizada con n8n",
        summary:
          "Un sistema de prospección de punta a punta: prospectos en una hoja compartida, secuencias de correo, primer WhatsApp a través de Aura y registro de respuestas.",
        points: ["20 correos y 10 WhatsApp al día, con aprobación humana por lote", "Respuestas y bajas registradas solas", "Llamadas agendadas directo en el calendario"],
        stack: ["n8n", "Google Sheets", "Gmail", "APIs REST", "Webhooks"],
      },
      {
        kind: "client",
        name: "Clínica de psicología",
        image: "/work/clinica-psicologia.webp",
        label: "Rediseño web + panel de citas",
        summary:
          "Rediseño de la web de una clínica de psicología con agenda en línea, analítica y aviso de cookies, más un panel privado construido sobre la API de su sistema de citas.",
        points: ["Agenda en línea integrada con su plataforma de citas", "Panel con totales diarios de citas e inicio de sesión", "GA4 y aviso de consentimiento"],
        stack: ["HTML/CSS/JS", "Node.js", "API REST", "Docker", "Firebase Hosting"],
      },
      {
        kind: "client",
        name: "Empresa de tours y transporte",
        image: "/work/tours-transporte.webp",
        label: "Web cinematográfica bilingüe",
        summary:
          "Una web cinematográfica y bilingüe para una empresa de transporte, alquiler de vehículos y tours, con escenas de video hechas con IA y reservas por calendario.",
        points: ["Escenas de video con IA encadenadas en la portada", "Scroll animado que también funciona en celular", "Reservas con Google Calendar"],
        stack: ["JavaScript", "Video con IA", "Google Calendar", "Firebase Hosting"],
      },
      {
        kind: "client",
        name: "Empresa de limpieza (EE. UU. y CR)",
        image: "/work/limpieza.webp",
        label: "Web bilingüe + material de ventas",
        summary: "Una web bilingüe para una empresa de limpieza que opera en Miami y Costa Rica, más brochures y una presentación de ventas.",
        points: ["Web ES/EN en su propio dominio", "Brochures impresos y presentación", "Pensada primero para celular y rápida con red lenta"],
        stack: ["HTML/CSS/JS", "Docker", "Firebase Hosting"],
      },
      {
        kind: "client",
        name: "Clínica médico estética",
        image: "/work/clinica-estetica.webp",
        label: "Web + auditoría de negocio",
        summary: "Propuestas de diseño web y una auditoría de negocio para una clínica médico estética; la versión elegida está publicada.",
        points: ["Varias direcciones de diseño para elegir", "Auditoría con puntos de mejora concretos", "Publicada en Firebase Hosting con su dominio"],
        stack: ["HTML/CSS/JS", "Firebase Hosting", "Diseño"],
      },
    ],
  },
  process: {
    kicker: "Cómo trabajo",
    title: "Simple, transparente y medible",
    steps: [
      { title: "Llamada inicial", body: "Hablamos de tus metas y de dónde se acumula el trabajo. Sin costo ni compromiso." },
      { title: "Propuesta clara", body: "Alcance, plazo y precio fijos, y también lo que no voy a construir." },
      { title: "Construcción con avances", body: "Ves el progreso en un enlace de prueba. Nada se publica sin tu OK." },
      { title: "Entrega y traspaso", body: "Documentación, monitoreo y una explicación corta para que tu equipo lo maneje." },
    ],
  },
  stack: {
    kicker: "Stack",
    title: "Herramientas que uso todos los días",
    groups: [
      { name: "Frontend", items: ["Next.js", "React", "TypeScript", "JavaScript", "Tailwind CSS", "Three.js", "WordPress"] },
      { name: "Backend y datos", items: ["Node.js", "PostgreSQL", "SQLite", "Firebase", "APIs REST", "Webhooks"] },
      { name: "IA y automatización", items: ["API de Claude", "API de OpenAI", "Salidas estructuradas", "n8n", "Agentes de WhatsApp"] },
      { name: "Entrega", items: ["Git y GitHub", "GitHub Actions", "Docker", "EasyPanel", "Firebase Hosting"] },
    ],
  },
  about: {
    kicker: "Sobre mí",
    title: "Desarrollador y fundador",
    paragraphs: [
      "Empecé a construir webs en 2019 y fundé Pura Technologies en 2021. Hoy diseño, construyo y mantengo los sistemas de los que dependen mis clientes: desde la primera llamada hasta el monitoreo en producción.",
      "Me formé como desarrollador full stack en MIT xPRO (MERN) y vengo de la ingeniería industrial, así que pienso en procesos: dónde se va el tiempo, qué se puede automatizar y cómo medir el resultado.",
    ],
    facts: [
      { label: "Ubicación", value: "San José, Costa Rica (UTC−6)" },
      { label: "Idiomas", value: "Español (nativo) · Inglés" },
      { label: "Formación", value: "MIT xPRO — Full-Stack Development (MERN)" },
      { label: "Empresa", value: "Fundador, Pura Technologies" },
    ],
  },
  contact: {
    kicker: "Contacto",
    title: "¿Tienes un proceso que se repite todos los días?",
    body: "Cuéntame qué le quita tiempo a tu equipo. Te respondo en un día hábil con ideas y próximos pasos.",
    emailLabel: "Correo",
    copy: "Copiar",
    copied: "Copiado",
  },
  footer: { rights: "Todos los derechos reservados.", built: "Hecho con Next.js · Publicado en GitHub Pages" },
};

export const content: Record<Locale, SiteContent> = { en, es };
