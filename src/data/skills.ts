import {
    SiJavascript,
    SiTypescript,
    SiNodedotjs,
    SiExpress,
    SiPhp,
    SiPostgresql,
    SiPrisma,
    SiSupabase,
    SiGit,
    SiHtml5,
    SiCss,
  } from "react-icons/si";
  import { FaJava } from "react-icons/fa";
  import type { IconType } from "react-icons";

  export type Skill = {
    name: string;
    icon: IconType;
  };

  export const skills: Skill[] = [
    {
      name: "Java",
      icon: FaJava,
    },
    {
      name: "JavaScript",
      icon: SiJavascript,
    },
    {
      name: "TypeScript",
      icon: SiTypescript,
    },
    {
      name: "Node.js",
      icon: SiNodedotjs,
    },
    {
      name: "Express",
      icon: SiExpress,
    },
    {
      name: "PHP",
      icon: SiPhp,
    },
    {
      name: "PostgreSQL",
      icon: SiPostgresql,
    },
    {
      name: "Prisma",
      icon: SiPrisma,
    },
    {
      name: "Supabase",
      icon: SiSupabase,
    },
    {
      name: "Git",
      icon: SiGit,
    },
    {
      name: "HTML",
      icon: SiHtml5,
    },
    {
      name: "CSS",
      icon: SiCss,
    },
  ];