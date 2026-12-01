export type Project = {
  id: string;
  number: string;
  title: string;
  category: "AI & automation" | "Full stack";
  label: string;
  description: string;
  tags: string[];
  overview: string;
  role: string;
  details: { title: string; text: string }[];
  note?: string;
  source?: string;
};

export const projects: Project[] = [
  {
    id: "dinescore", number: "01", title: "DineScore", category: "Full stack",
    label: "FEATURED PROJECT · PLANNING STAGE",
    description: "DineScore is a community-driven food discovery and review platform designed for Sri Lanka, bringing together restaurant discovery, structured visit-based feedback, and transparent ratings.",
    tags: ["Kotlin / Jetpack Compose", "TypeScript / Fastify", "PostgreSQL", "React"],
    overview: "DineScore is a planned Neural Interactive product that aims to help people discover places to eat in Sri Lanka and make more informed dining decisions. The initial focus is Mawanella.",
    role: "Neural Interactive · Founder, product direction and development coordination",
    details: [
      { title: "Product vision", text: "Help people find local food establishments and decide where to eat using feedback tied to individual visits." },
      { title: "Discovery", text: "The plan includes browsing and searching restaurant branches, viewing establishment profiles, and opening directions in an external map app or a phone number in the device’s dialer." },
      { title: "Visit-based feedback", text: "The planned review model uses structured categories such as food, service and value, with controls for repeat visits and customer-weighted ratings." },
      { title: "Trust and moderation", text: "The product plan includes workflows for reviewing reported content, protecting customer identities and limiting administrative access by role." },
      { title: "Localization", text: "The customer app is planned to support English, Sinhala and Tamil." },
      { title: "Architecture", text: "The planned stack pairs an Android app in Kotlin and Jetpack Compose with a TypeScript and Fastify API, a PostgreSQL database and a secure React web interface for administrators." },
      { title: "My contribution", text: "I lead product direction, define requirements and coordinate development and AI-assisted engineering through Neural Interactive." },
    ],
    note: "This case study describes planned capabilities. The illustration uses fictional examples.",
  },
  {
    id: "dataverse", number: "02", title: "Dataverse", category: "AI & automation",
    label: "NATURAL LANGUAGE · DATA VISUALIZATION",
    description: "Ask a question. Explore your data. Natural-language queries become SQL and customizable charts and tables.",
    tags: ["React", "Django REST", "LLMs", "SQLite", "Cypress"],
    overview: "A university software development project that connects external databases and turns natural-language questions into SQL queries, with charts and tables to help users explore the results.",
    role: "Full-stack developer & team leader · Level 2 project",
    details: [
      { title: "An accessible query workflow", text: "Users describe what they want to know in natural language, reducing the need to write queries manually." },
      { title: "From data to understanding", text: "The application presents query results through customizable charts and tables, combining a React interface with a Django REST backend." },
      { title: "Team delivery", text: "Led development as the team leader and contributed across the full stack. The project received an A grade." },
    ], source: "https://github.com/shdkavishka/Dataverse",
  },
  {
    id: "admissions", number: "03", title: "A clearer path to university", category: "AI & automation",
    label: "AI RECOMMENDATIONS · FINAL-YEAR RESEARCH",
    description: "Personalized ICT degree recommendations and explainable admission guidance for Sri Lankan GCE A/L students.",
    tags: ["Machine learning", "Rule-based analysis", "Explainable AI"],
    overview: "A final-year research project combining machine learning and rule-based analysis to help Sri Lankan GCE A/L ICT applicants explore university options.",
    role: "Final-year research project · University of Moratuwa",
    details: [
      { title: "Hybrid reasoning", text: "Machine learning and rule-based analysis work together to produce personalized ICT degree recommendations and admission probability estimates." },
      { title: "Explainable guidance", text: "The system aims to make recommendations understandable so students can consider the reasoning behind their options." },
    ], note: "Research project. Recommendations and probability estimates are guidance, not admission decisions.",
  },
  {
    id: "commerce", number: "04", title: "Commerce, connected", category: "Full stack",
    label: "MICROSERVICES · ENTERPRISE APPLICATION",
    description: "An e-commerce application built around independent services for users, products, payments, inventory, orders, and carts.",
    tags: ["Next.js", "Spring Boot", "MongoDB", "PostgreSQL"],
    overview: "An Enterprise Application Development module project using a microservices architecture. Independent services communicate through APIs to support the core e-commerce workflow.",
    role: "University project · Enterprise Application Development",
    details: [
      { title: "Separate responsibilities", text: "User, authentication, product, payment, inventory, order, and cart services each handle a distinct part of the application." },
      { title: "A connected experience", text: "A Next.js frontend connects to Java Spring Boot services, with MongoDB and PostgreSQL in the technology stack." },
    ],
  },
];
