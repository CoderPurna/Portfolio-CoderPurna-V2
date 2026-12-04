import type { TechStack } from "../types/tech-stack";

type StackEntry = [key: string, title: string, href: string, icon?: string];

const categories: Record<string, StackEntry[]> = {
  "Languages": [
    ["typescript", "TypeScript", "https://www.typescriptlang.org"],
    ["javascript", "JavaScript", "https://developer.mozilla.org/en-US/docs/Web/JavaScript"],
    ["openjdk", "Java", "https://www.java.com"],
    ["html5", "HTML", "https://developer.mozilla.org/en-US/docs/Web/HTML"],
    ["css", "CSS", "https://developer.mozilla.org/en-US/docs/Web/CSS"],
  ],
  "Frontend": [
    ["react", "React.js", "https://react.dev"],
    ["reactrouter", "React Router", "https://reactrouter.com"],
    ["vite", "Vite", "https://vite.dev"],
    ["nextdotjs", "Next.js", "https://nextjs.org"],
    ["tailwindcss", "Tailwind CSS", "https://tailwindcss.com"],
    ["shadcnui", "shadcn/ui", "https://ui.shadcn.com"],
    ["mui", "Material UI", "https://mui.com"],
    ["motion", "Motion", "https://motion.dev"],
    ["react-native", "React Native", "https://reactnative.dev", "react"],
    ["redux", "Redux", "https://redux.js.org"],
    ["zustand", "Zustand", "https://zustand-demo.pmnd.rs", ""],
    ["reactquery", "React Query", "https://tanstack.com/query"],
  ],
  "Backend": [
    ["nodedotjs", "Node.js", "https://nodejs.org"],
    ["express", "Express.js", "https://expressjs.com"],
    ["drizzle", "Drizzle ORM", "https://orm.drizzle.team"],
    ["prisma", "Prisma", "https://www.prisma.io"],
    ["firebase", "Firebase", "https://firebase.google.com"],
    ["amazons3", "AWS S3", "https://aws.amazon.com/s3/"],
  ],
  "Cloud & DevOps": [
    ["aws", "AWS", "https://aws.amazon.com", ""],
    ["docker", "Docker", "https://www.docker.com"],
    ["cloudinary", "Cloudinary", "https://cloudinary.com"],
  ],
  "Databases": [
    ["mongodb", "MongoDB", "https://www.mongodb.com"],
    ["redis", "Redis", "https://redis.io"],
    ["postgresql", "PostgreSQL", "https://www.postgresql.org"],
  ],
  "Tools & More": [
    ["git", "Git", "https://git-scm.com"],
    ["vscode", "VS Code", "https://code.visualstudio.com", ""],
    ["postman", "Postman", "https://www.postman.com"],
    ["requestly", "Requestly", "https://requestly.com"],
    ["pnpm", "pnpm", "https://pnpm.io"],
    ["bun", "Bun", "https://bun.sh"],
  ],
};

export const TECH_STACK: TechStack[] = Object.entries(categories).flatMap(
  ([category, entries]) =>
    entries.map(([key, title, href, icon = key]) => ({
      key,
      title,
      href,
      categories: [category],
      icon,
    }))
);
