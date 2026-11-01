export const profile = {
  name: "Higor Giovane",
  role: "Engenheiro de Software",
  site: "https://portfolio-ahage.vercel.app", // ponytail: troque pelo domínio próprio quando tiver
  location: "Anápolis, GO",
  summary:
    "Engenheiro de software na Revi. Respondo pelos produtos de catálogo e cashback e pelas integrações que levam a loja do cliente até o WhatsApp.",
  linkedin: "https://www.linkedin.com/in/higor-giovane-mt/",
  github: "https://github.com/higorxi",
  email: "contatohigordev@gmail.com",
  cv: "/pdf/Curriculo_Higor_Giovane.pdf",
  cvEn: "/pdf/Resume_Higor_Giovane.pdf",
};

// Fluxo ilustrativo e genérico: não representa dados nem regras reais.
export const logs = [
  { t: "14:02:11.204", level: "INFO", svc: "webhook", msg: "pedido.pago recebido", meta: "id=ord_8f21" },
  { t: "14:02:11.231", level: "INFO", svc: "fila", msg: "job enfileirado", meta: "sync-pedido" },
  { t: "14:02:11.870", level: "INFO", svc: "sync", msg: "pedido sincronizado", meta: "12 itens" },
  { t: "14:02:12.015", level: "WARN", svc: "polling", msg: "webhook ausente, reconciliando", meta: "janela=15min" },
  { t: "14:02:12.340", level: "INFO", svc: "credito", msg: "crédito aplicado", meta: "carteira atualizada" },
  { t: "14:02:12.402", level: "INFO", svc: "resgate", msg: "débito registrado", meta: "saldo ok" },
  { t: "14:02:13.118", level: "INFO", svc: "mensagem", msg: "template enviado", meta: "canal=whatsapp" },
  { t: "14:02:13.560", level: "INFO", svc: "fila", msg: "3 jobs processados", meta: "0 falhas" },
];

export const stats = [
  { value: "+30", label: "integrações com plataformas e serviços sob minha gestão" },
  { value: "Milhões", label: "em receita gerada para os clientes da plataforma" },
  { value: "Dezenas de milhões", label: "em créditos gerenciados" },
  { value: "Milhares", label: "de transações por mês" },
];

export type Job = {
  company: string;
  when: string;
  summary?: string;
  roles: { title: string; period: string }[];
  bullets: string[];
  tags: string[];
};

export const jobs: Job[] = [
  {
    company: "Revi",
    when: "2025 até hoje",
    summary: "CRM e marketing conversacional para e-commerce. Remoto.",
    roles: [{ title: "Desenvolvedor Full Stack Pleno", period: "jan 2025 até hoje" }],
    bullets: [
      "Responsável pelos produtos de catálogo e cashback: milhões em receita gerada, dezenas de milhões em créditos gerenciados e milhares de transações por mês.",
      "Entrei como a 10ª contratação e hoje a empresa tem mais de 60 pessoas. Participo de decisões de produto e respondo por escalabilidade e ajustes na ferramenta.",
      "Mais de 30 integrações com plataformas e serviços, em arquitetura orientada a eventos com filas, webhooks e polling.",
    ],
    tags: ["NestJS", "Prisma", "PostgreSQL", "BullMQ", "RabbitMQ", "Pub/Sub", "BigQuery", "Grafana", "AWS ECS", "React"],
  },
  {
    company: "UCash",
    when: "2024",
    summary: "Aplicativo de conversão de crédito, com pagamento integrado. Remoto.",
    roles: [
      { title: "Desenvolvedor Full Stack Pleno", period: "jul 2024 a jan 2025" },
      { title: "Desenvolvedor Full Stack Júnior", period: "jan a jul 2024" },
    ],
    bullets: [
      "Promovido a pleno em seis meses. Liderei a recriação do app mobile na web, com Next.js e TypeScript.",
      "Dashboards de conversão e operação, e refatoração com foco em segurança e integridade de dados.",
    ],
    tags: ["Next.js", "TypeScript", "React Native", "Node.js", "Redis", "Azure", "Docker"],
  },
  {
    company: "Fábrica de Tecnologias Turing",
    when: "2023",
    summary: "Fábrica de software da UniEVANGÉLICA.",
    roles: [{ title: "Interno Front-end Júnior", period: "set 2023 a jan 2024" }],
    bullets: [
      "Sistema de agendamento da clínica de Psicologia da faculdade, em React, e migração de um sistema em Next.js usado no campus.",
    ],
    tags: ["React", "Next.js"],
  },
  {
    company: "Freelancer",
    when: "2023",
    summary: "Projetos pela 99Freelas e por indicação.",
    roles: [{ title: "Desenvolvedor Freelancer", period: "mai 2023 a jan 2024" }],
    bullets: [
      "Extensões de Chrome para WhatsApp, alterações em temas Liquid da Shopify e landing pages.",
    ],
    tags: ["JavaScript", "Shopify Liquid", "HTML e CSS"],
  },
];

export const before = "Também fui aprendiz na Ambev.";

export const education = {
  course: "Engenharia de Software",
  school: "UniEVANGÉLICA, Anápolis",
  period: "2023 a 2026",
};

export type Project = {
  title: string;
  text: string;
  stack: string;
  media?: string; // base do arquivo em /assets/media (mp4 + jpg)
  image?: string;
  url?: string; // sem url = sem link público
  offline?: boolean;
};

export const projects: Project[] = [
  {
    title: "UP Connection",
    text: "Freela: clube de negócios com landing page e sistema próprio, com pontos, lojas parceiras, eventos e assinatura recorrente pelo Stripe.",
    stack: "NestJS, Prisma, PostgreSQL, Stripe, Next.js, AWS",
    image: "/assets/projects/up.jpg",
    url: "https://www.upconnection.app/",
  },
  {
    title: "Quadra Connect",
    text: "Plataforma de locação de quadras esportivas: API que autentica locadores e clientes e processa tarefas assíncronas, e painel de gestão para os locadores.",
    stack: "NestJS, Prisma, PostgreSQL, React, Vite",
    image: "/assets/projects/quadra.jpg",
    url: "https://quadra-connect-admin.vercel.app",
  },
  {
    title: "Dono Rico",
    text: "Freela: integrações com WhatsApp e emissão de nota fiscal.",
    stack: "Integrações, WhatsApp, nota fiscal",
    image: "/assets/projects/donorico.jpg",
    url: "https://itotembr.com/",
  },
  {
    title: "UCash",
    text: "App de conversão de crédito com pagamento. Mobile, API e versão web.",
    stack: "React Native, Expo, Node.js, Express, Azure, Docker",
    media: "UCash",
    offline: true,
  },
  {
    title: "Encontre Já",
    text: "Marketplace de prestadores de serviço informais.",
    stack: "Next.js, TypeScript, Java, Azure, Docker",
    media: "EncontreJa",
    offline: true,
  },
  {
    title: "Portal Consulta Brasil",
    text: "Consulta e integração de dados, com pagamentos e webhooks.",
    stack: "Nest.js, PostgreSQL, Azure",
    media: "ConsultaBrasil",
    offline: true,
  },
];

export const others = [
  { title: "Dashboard Ambev", note: "Perdas e lotes, em hackathon", url: "https://dashboard-hackaton.vercel.app/" },
  { title: "Cidade Alta", note: "API em Nest.js e web em React", url: "https://cidadealta.vercel.app/login" },
  { title: "Clube 2 de Junho", note: "Landing page com reserva e pagamento", url: "https://higorxi.github.io/clube2dejunho-LP/" },
  { title: "E-paper", note: "Desafio técnico de gestão de documentos", url: "https://front-end-rlv.vercel.app/" },
  { title: "ToDo List", note: "Desafio técnico em React", url: "https://legaplan.vercel.app/" },
];

export const tools = [
  { icon: "docs", name: "APIs de terceiros", text: "Leitura de documentação de plataformas e serviços para construir integrações." },
  { icon: "observability", name: "Grafana", text: "Observabilidade com dashboards e alertas, usada para acompanhar a saúde dos serviços." },
  { icon: "data", name: "BigQuery", text: "Análise de grandes volumes de dados de eventos." },
  { icon: "pubsub", name: "Pub/Sub", text: "Mensageria para desacoplar quem produz o evento de quem o processa, também com BullMQ e RabbitMQ." },
  { icon: "containers", name: "AWS ECS", text: "Serviços em contêineres com deploy automatizado, Docker e CI/CD." },
  { icon: "safe", name: "Mudanças seguras", text: "Mudanças planejadas para não quebrar quem já usa o sistema: testes, compatibilidade com o que está no ar e monitoramento depois do deploy." },
];

export const stack = [
  { group: "Back-end", items: "Node.js, TypeScript, NestJS, Prisma, TypeORM, PostgreSQL, Redis" },
  { group: "Mensageria", items: "BullMQ, RabbitMQ, Kafka, webhooks" },
  { group: "Front-end e mobile", items: "React, Next.js, React Native, Expo, Tailwind" },
  { group: "Infra", items: "AWS, Azure, Docker, CI/CD, Terraform" },
];
