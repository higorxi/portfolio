export const profile = {
  name: "Higor Giovane",
  role: "Engenheiro de Software Full Stack",
  site: "https://higorgiovane.dev", // ponytail: ajuste para o domínio real
  location: "Anápolis, GO — Brasil",
  summary:
    "Engenheiro de software full stack focado em produtos web e mobile com TypeScript, Node.js e Next.js. Hoje lidero a reconstrução da plataforma de conversão de crédito da UCash, com foco em segurança, dados e experiência do usuário.",
  linkedin: "https://www.linkedin.com/in/higor-giovane-mt/",
  github: "https://github.com/higorxi",
  email: "contatohigordev@gmail.com",
  cv: "/pdf/Curriculo_Higor_Giovane_2024.pdf",
};

export const highlights = [
  { label: "Stack principal", value: "TypeScript · Node · Next.js" },
  { label: "Cloud & infra", value: "Azure · Docker · Redis" },
  { label: "Atuação", value: "Back-end, front-end e mobile" },
];

export type Job = {
  company: string;
  period: string;
  roles: { title: string; period: string }[];
  bullets: string[];
  stack: string[];
};

export const jobs: Job[] = [
  {
    company: "UCash",
    period: "01/2024 — Presente",
    roles: [
      { title: "Desenvolvedor Full Stack Pleno", period: "07/2024 — Presente" },
      { title: "Desenvolvedor Full Stack Júnior", period: "01/2024 — 07/2024" },
    ],
    bullets: [
      "Promovido a pleno após seis meses; passei a liderar a recriação, para a web, do sistema mobile de conversão de crédito (Next.js + TypeScript).",
      "Construí dashboards que centralizam dados de usuários, conversões e métricas operacionais, integrados ao Google Analytics e a serviços Azure.",
      "Refatorei a base com foco em segurança e integridade de dados, adotando comunicação segura entre serviços (Webhooks e recursos Azure).",
      "Participei do app mobile de conversão de crédito com pagamento e segurança integrados (Node.js, Express, TypeORM, Redis, Azure, Docker).",
      "Criei o back-office em React + TypeScript para o suporte localizar e resolver problemas da Central de Ajuda, e o site institucional com SEO.",
    ],
    stack: ["TypeScript", "Next.js", "Node.js", "TypeORM", "Redis", "Azure", "Docker"],
  },
  {
    company: "FTT — Fábrica de Tecnologias Turing",
    period: "06/2023 — 01/2024",
    roles: [{ title: "Desenvolvedor Front-end", period: "06/2023 — 01/2024" }],
    bullets: [
      "Participei da criação, em React, do sistema de gerenciamento de consultas da clínica de Psicologia da faculdade.",
      "Migrei e finalizei um sistema em Next.js usado no campus para segurança, com a primeira entrega e melhorias seguintes.",
    ],
    stack: ["React", "Next.js"],
  },
  {
    company: "Freelancer — 99Freelas & Workana",
    period: "02/2023 — 01/2024",
    roles: [{ title: "Desenvolvedor Web", period: "02/2023 — 01/2024" }],
    bullets: [
      "Landing pages com HTML, CSS e JS e automações de processos no navegador para clientes.",
    ],
    stack: ["HTML", "CSS", "JavaScript"],
  },
];

export type Project = {
  title: string;
  kicker: string;
  description: string;
  stack: string[];
  media?: string; // nome base em /assets/media (mp4 + jpg)
  image?: string;
  url?: string;
  repo?: string;
};

export const featured: Project[] = [
  {
    title: "UCash",
    kicker: "Fintech · Mobile + Web",
    description:
      "App de conversão de crédito com pagamento e segurança integrados. Atuei no mobile, na API e na recriação da experiência na web.",
    stack: ["React Native", "Expo", "Node.js", "Express", "Azure", "Docker"],
    media: "UCash",
    url: "https://useucash.com.br/",
  },
  {
    title: "Encontre Já",
    kicker: "Marketplace de serviços",
    description:
      "Plataforma que lista prestadores de serviço informais e aproxima quem precisa de quem oferece, com front em Next.js e back-end em Java.",
    stack: ["Next.js", "TypeScript", "Java", "Azure", "Docker"],
    media: "EncontreJa",
    url: "https://useencontreja.com.br/",
  },
  {
    title: "Portal Consulta Brasil",
    kicker: "Plataforma de dados",
    description:
      "Sistema de consulta e integração com a base de dados do Consulta Brasil, com API em Nest.js, pagamentos e webhooks.",
    stack: ["Nest.js", "PostgreSQL", "Azure", "Webhooks"],
    media: "ConsultaBrasil",
    url: "https://www.portalconsultabrasil.com/",
  },
  {
    title: "Dashboard Ambev — Hackathon",
    kicker: "Dados · Indústria",
    description:
      "Dashboard para visualizar perdas, lotes e SKUs e ajudar a maximizar a produção da Ambev Anápolis, desenvolvida em hackathon.",
    stack: ["Next.js", "TypeScript", "Node.js", "PostgreSQL"],
    image: "/assets/projects/hackaton.png",
    url: "https://dashboard-hackaton.vercel.app/",
  },
  {
    title: "Cidade Alta",
    kicker: "API + Web",
    description: "API em Nest.js e interface web em React para o projeto Cidade Alta.",
    stack: ["React", "TypeScript", "Nest.js", "PostgreSQL", "Azure"],
    media: "CidadeAlta",
    url: "https://cidadealta.vercel.app/login",
  },
];

export const others = [
  { title: "Clube 2 de Junho", note: "Landing page + reserva e pagamento", url: "https://higorxi.github.io/clube2dejunho-LP/" },
  { title: "E-paper", note: "Desafio técnico: gestão de documentos", url: "https://front-end-rlv.vercel.app/" },
  { title: "ToDo List", note: "Desafio técnico em React", url: "https://legaplan.vercel.app/" },
];

export const stack = [
  { group: "Linguagens", items: ["TypeScript", "JavaScript", "Java", "SQL"] },
  { group: "Back-end", items: ["Node.js", "Nest.js", "Express", "TypeORM", "PostgreSQL", "Redis"] },
  { group: "Front-end & mobile", items: ["React", "Next.js", "React Native", "Expo", "Tailwind"] },
  { group: "Cloud & DevOps", items: ["Azure", "Docker", "Git", "Vercel", "Webhooks"] },
];
