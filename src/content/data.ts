export const profile = {
  name: "Higor Giovane",
  role: "Engenheiro de Software",
  site: "https://portfolio-ahage.vercel.app", // ponytail: troque pelo domínio próprio quando tiver
  location: "Anápolis, GO",
  summary:
    "Engenheiro de software na Revi. Construo as integrações, filas e regras que ligam a loja virtual do cliente ao WhatsApp dele, com Node.js, NestJS e PostgreSQL.",
  linkedin: "https://www.linkedin.com/in/higor-giovane-mt/",
  github: "https://github.com/higorxi",
  email: "contatohigordev@gmail.com",
  cv: "/pdf/Curriculo_Higor_Giovane_2024.pdf",
};

// Exemplo ilustrativo do fluxo que a Revi processa; não são dados reais de clientes.
export const trace = [
  { t: "14:02:11", ev: "pedido.pago", detail: "loja VTEX, pedido 48213" },
  { t: "14:02:11", ev: "fila.recebido", detail: "bullmq, fila cashback" },
  { t: "14:02:12", ev: "cashback.creditado", detail: "R$ 18,40, expira em 30 dias" },
  { t: "14:02:13", ev: "whatsapp.enviado", detail: "template pós-compra" },
];

export const work = [
  {
    title: "Integração com as lojas",
    text: "Conecto VTEX, Shopify e outras plataformas à Revi. Pedidos, clientes e catálogo chegam por webhook e fila, sem duplicar nem perder dado.",
  },
  {
    title: "Cashback",
    text: "Regras de crédito, expiração e aviso ao cliente final. Quando os números de uma carteira não fecham, eu audito até achar a causa.",
  },
  {
    title: "Revi Tag",
    text: "O script instalado nas lojas que captura formulários e identificadores de visitantes. Refatorei a linha do tempo de instalação e a normalização dos dados do scraper.",
  },
  {
    title: "Catálogo e WhatsApp",
    text: "Sincronização do catálogo de produtos com a Meta e integração com a conta do WhatsApp Business de cada cliente.",
  },
  {
    title: "Dados e produção",
    text: "Importações retroativas de histórico, relatórios em SQL e investigação de incidentes que só aparecem com dado real.",
  },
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
    summary: "Plataforma de marketing de performance pelo WhatsApp para e-commerces. Trabalho remoto.",
    roles: [{ title: "Desenvolvedor Full Stack Pleno", period: "jan 2025 até hoje" }],
    bullets: [
      "Back-end com NestJS, Prisma e PostgreSQL, e painel em React.",
      "Arquitetura orientada a eventos, com BullMQ, RabbitMQ e Redis para integrações e envios em volume.",
      "Deploy com Docker e CI/CD na AWS, com foco em observabilidade e alertas.",
      "Testes automatizados e infraestrutura como código para entregas seguras.",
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
      "Promovido a pleno em seis meses. Liderei a recriação do sistema mobile na web, com Next.js e TypeScript.",
      "Dashboards de usuários, conversões e operação, com Google Analytics e serviços Azure.",
      "Refatoração focada em segurança e integridade de dados, com Webhooks e Azure.",
      "App mobile com pagamento (Node.js, Express, TypeORM, Redis, Docker), site institucional com SEO e back-office em React para o suporte.",
    ],
  },
  {
    company: "Fábrica de Tecnologias Turing",
    when: "2023",
    summary: "Fábrica de software da UniEVANGÉLICA.",
    roles: [{ title: "Interno Front-end Júnior", period: "set 2023 a jan 2024" }],
    bullets: [
      "Sistema de agendamento da clínica de Psicologia da faculdade, em React.",
      "Migração e entrega de um sistema Next.js usado pela segurança do campus.",
    ],
  },
];

export const before = "Antes, atuei como freelancer (99Freelas, extensões Chrome e lojas Shopify) e como aprendiz administrativo na Ambev.";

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
    text: "App de conversão de crédito com pagamento e segurança integrados. Atuei no mobile, na API e na recriação para a web.",
    stack: "React Native, Expo, Node.js, Express, Azure, Docker",
    media: "UCash",
    url: "https://useucash.com.br/",
  },
  {
    title: "Encontre Já",
    text: "Plataforma que aproxima prestadores de serviço informais de quem precisa deles. Front em Next.js, back-end em Java.",
    stack: "Next.js, TypeScript, Java, Azure, Docker",
    media: "EncontreJa",
    url: "https://useencontreja.com.br/",
  },
  {
    title: "Portal Consulta Brasil",
    text: "Consulta e integração com a base do Consulta Brasil, com pagamentos e webhooks.",
    stack: "Nest.js, PostgreSQL, Azure",
    media: "ConsultaBrasil",
    url: "https://www.portalconsultabrasil.com/",
  },
  {
    title: "Dashboard Ambev",
    text: "Painel de perdas, lotes e SKUs para maximizar a produção da Ambev Anápolis. Feito em hackathon.",
    stack: "Next.js, TypeScript, Node.js, PostgreSQL",
    image: "/assets/projects/hackaton.png",
    url: "https://dashboard-hackaton.vercel.app/",
  },
  {
    title: "Cidade Alta",
    text: "API em Nest.js e interface web em React.",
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
