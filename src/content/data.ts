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
  { value: "+100", label: "empresas atendidas pelos produtos que mantenho" },
  { value: "+30", label: "integrações com plataformas e serviços sob minha gestão" },
  { value: "Milhões", label: "em receita gerada para essas empresas" },
  { value: "Dezenas de milhões", label: "em créditos gerenciados" },
  { value: "Milhares", label: "de transações por mês" },
];

export const owns = [
  { icon: "catalog", title: "Catálogo", text: "Responsável pelo produto, da sincronização com as lojas ao WhatsApp." },
  { icon: "wallet", title: "Cashback", text: "Responsável pelo produto, do crédito ao resgate." },
  { icon: "plug", title: "Integrações", text: "+30 plataformas e serviços conectados por webhook e fila." },
  { icon: "tag", title: "Revi Tag", text: "O script que roda nas lojas e alimenta a plataforma com dados." },
];

export type Job = {
  company: string;
  when: string;
  summary?: string;
  roles: { title: string; period: string }[];
  bullets: string[];
};

export const jobs: Job[] = [
  {
    company: "Revi",
    when: "2025 até hoje",
    summary: "CRM e marketing conversacional para e-commerce. Remoto.",
    roles: [{ title: "Desenvolvedor Full Stack Pleno", period: "jan 2025 até hoje" }],
    bullets: [
      "Responsável pelos produtos de catálogo e cashback.",
      "NestJS, Prisma, PostgreSQL, filas (BullMQ, RabbitMQ), AWS e painel em React.",
    ],
  },
  {
    company: "UCash",
    when: "2024",
    summary: "Aplicativo de conversão de crédito, com pagamento integrado.",
    roles: [
      { title: "Desenvolvedor Full Stack Pleno", period: "jul 2024 a jan 2025" },
      { title: "Desenvolvedor Full Stack Júnior", period: "jan a jul 2024" },
    ],
    bullets: [
      "Promovido a pleno em seis meses. Liderei a recriação do app mobile na web, com Next.js.",
      "Dashboards de conversão e operação, e refatoração com foco em segurança de dados.",
    ],
  },
  {
    company: "Fábrica de Tecnologias Turing",
    when: "2023",
    summary: "Fábrica de software da UniEVANGÉLICA.",
    roles: [{ title: "Interno Front-end Júnior", period: "set 2023 a jan 2024" }],
    bullets: [
      "Sistema da clínica de Psicologia da faculdade, em React.",
    ],
  },
];

export const before = "Antes: freelancer (extensões Chrome e lojas Shopify) e aprendiz na Ambev.";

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
  url: string;
};

export const projects: Project[] = [
  {
    title: "UCash",
    text: "App de conversão de crédito. Mobile, API e versão web.",
    stack: "React Native, Expo, Node.js, Express, Azure, Docker",
    media: "UCash",
    url: "https://useucash.com.br/",
  },
  {
    title: "Encontre Já",
    text: "Marketplace de prestadores de serviço informais.",
    stack: "Next.js, TypeScript, Java, Azure, Docker",
    media: "EncontreJa",
    url: "https://useencontreja.com.br/",
  },
  {
    title: "Portal Consulta Brasil",
    text: "Consulta e integração de dados, com pagamentos e webhooks.",
    stack: "Nest.js, PostgreSQL, Azure",
    media: "ConsultaBrasil",
    url: "https://www.portalconsultabrasil.com/",
  },
  {
    title: "Dashboard Ambev",
    text: "Painel de perdas e lotes da Ambev Anápolis, feito em hackathon.",
    stack: "Next.js, TypeScript, Node.js, PostgreSQL",
    image: "/assets/projects/hackaton.png",
    url: "https://dashboard-hackaton.vercel.app/",
  },
  {
    title: "Cidade Alta",
    text: "API em Nest.js e interface em React.",
    stack: "React, TypeScript, Nest.js, PostgreSQL, Azure",
    media: "CidadeAlta",
    url: "https://cidadealta.vercel.app/login",
  },
];

export const stack = [
  { group: "Back-end", items: "Node.js, TypeScript, NestJS, Prisma, TypeORM, PostgreSQL, Redis" },
  { group: "Mensageria", items: "BullMQ, RabbitMQ, Kafka, webhooks" },
  { group: "Front-end e mobile", items: "React, Next.js, React Native, Expo, Tailwind" },
  { group: "Infra", items: "AWS, Azure, Docker, CI/CD, Terraform" },
];
