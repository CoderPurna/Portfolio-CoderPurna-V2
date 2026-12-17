import type { IconType } from "react-icons";
import {
  SiExpress,
  SiFastapi,
  SiMongodb,
  SiNextdotjs,
  SiPostgresql,
  SiReact,
} from "react-icons/si";

import { USER } from "@/data/user";

import { RoleUnderline } from "./role-underline";

type Tech = {
  name: string;
  href: string;
  icon: IconType;
};

const TECH = {
  react: {
    name: "React",
    href: "https://react.dev/",
    icon: SiReact,
  },
  express: {
    name: "Express",
    href: "https://expressjs.com/",
    icon: SiExpress,
  },
  fastapi: {
    name: "FastAPI",
    href: "https://fastapi.tiangolo.com/",
    icon: SiFastapi,
  },
  nextjs: {
    name: "Next.js",
    href: "https://nextjs.org/",
    icon: SiNextdotjs,
  },
  postgres: {
    name: "PostgreSQL",
    href: "https://www.postgresql.org/",
    icon: SiPostgresql,
  },
  mongodb: {
    name: "MongoDB",
    href: "https://www.mongodb.com/",
    icon: SiMongodb,
  },
} satisfies Record<string, Tech>;

function TechToken({ tech }: { tech: Tech }) {
  const Icon = tech.icon;

  return (
    <a
      href={tech.href}
      target="_blank"
      rel="noopener noreferrer"
      className="inline-flex items-center gap-1 align-middle font-semibold whitespace-nowrap text-foreground underline-offset-4 hover:underline"
    >
      <Icon className="size-4.5 shrink-0" aria-hidden />
      {tech.name}
    </a>
  );
}

function BioLink({
  href,
  children,
}: {
  href: string;
  children: React.ReactNode;
}) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="font-semibold text-foreground underline-offset-4 hover:underline"
    >
      {children}
    </a>
  );
}

export function RichBio() {
  return (
    <div className="space-y-4 text-[15px] leading-relaxed text-muted-foreground sm:text-base">
      <p>
        I&apos;m {USER.displayName}, a{" "}
        <span className="relative inline-block font-semibold whitespace-nowrap text-foreground">
          {USER.jobTitle}
          <RoleUnderline />
        </span>{" "}
        with 2+ years of experience, known for bridging creative UI with scalable backends and taking ownership from concept to deployment.
      </p>

      <p>
        I enjoy turning ideas into web products and exploring system design,
        scalable architecture, and open-source development. I previously
        worked as an Associate Software Engineer Intern at{" "}
        <a className="font-semibold text-foreground underline-offset-4 hover:underline" href="#experience-srabu-consultancy-services">
          Srabu Consultancy Services
        </a>.
      </p>

      <p>
        I created <BioLink href="https://coderarena.tech">CoderArena</BioLink>{" "}
        to help developers practice coding, prepare for technical interviews,
        and track their progress.
      </p>

      <p className="leading-loose">
        I use <TechToken tech={TECH.react} /> to build frontends,{" "}
        <TechToken tech={TECH.express} /> and <TechToken tech={TECH.fastapi} />{" "}
        for backends, <TechToken tech={TECH.nextjs} /> to create complete
        full-stack web apps, and by using modern databases like{" "}
        <TechToken tech={TECH.postgres} /> and <TechToken tech={TECH.mongodb} />
        .
      </p>
    </div>
  );
}
