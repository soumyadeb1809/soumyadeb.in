export interface Project {
  title: string;
  description: string;
  tech: string[];
  url: string;
}

export const projects: Project[] = [
  {
    title: "Stride",
    description:
      "AI-powered personal running coach that builds adaptive training plans.",
    tech: ["Next.js", "Prisma", "OpenAI", "TypeScript"],
    url: "https://github.com/soumyadeb1809/stride",
  },
  {
    title: "SigNoz",
    description:
      "Open-source observability platform — an alternative to DataDog.",
    tech: ["Go", "React", "ClickHouse", "OpenTelemetry"],
    url: "https://github.com/SigNoz/signoz",
  },
  {
    title: "soumyadeb.in",
    description: "This website. Minimal, fast, statically generated.",
    tech: ["Next.js", "TypeScript", "Vercel"],
    url: "https://github.com/soumyadeb1809/soumyadeb.in",
  },
];
