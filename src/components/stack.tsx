import { Cloud } from "lucide-react";
import type { IconType } from "react-icons";
import {
  SiApachekafka, SiDocker, SiGooglebigquery, SiGooglecloud, SiGrafana, SiNestjs, SiNextdotjs, SiNodedotjs, SiPostgresql, SiPrisma,
  SiRabbitmq, SiReact, SiRedis, SiTerraform, SiTypescript,
} from "react-icons/si";

const items: { name: string; Icon?: IconType }[] = [
  { name: "Node.js", Icon: SiNodedotjs }, { name: "TypeScript", Icon: SiTypescript },
  { name: "NestJS", Icon: SiNestjs }, { name: "PostgreSQL", Icon: SiPostgresql },
  { name: "Redis", Icon: SiRedis }, { name: "Prisma", Icon: SiPrisma },
  { name: "RabbitMQ", Icon: SiRabbitmq }, { name: "Kafka", Icon: SiApachekafka },
  { name: "React", Icon: SiReact }, { name: "Next.js", Icon: SiNextdotjs },
  { name: "Docker", Icon: SiDocker }, { name: "Terraform", Icon: SiTerraform },
  { name: "Grafana", Icon: SiGrafana }, { name: "BigQuery", Icon: SiGooglebigquery },
  { name: "Pub/Sub", Icon: SiGooglecloud }, { name: "AWS ECS" }, { name: "Azure" },
];

export function Stack() {
  return (
    <section id="stack" className="wrap pb-24 md:pb-32">
      <h2 className="display text-4xl md:text-5xl">Com o que eu trabalho</h2>
      <ul className="mt-10 grid grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-8">
        {items.map(({ name, Icon }) => (
          <li key={name} className="flex items-center gap-3 rounded-lg border border-rule bg-white px-4 py-3 text-sm font-medium">
            {Icon ? <Icon size={20} className="text-cobalt" aria-hidden /> : <Cloud size={20} className="text-cobalt" aria-hidden />}
            {name}
          </li>
        ))}
      </ul>
    </section>
  );
}
