import { FaDiscord, FaGithub } from "react-icons/fa";
import { SiExpress } from "react-icons/si";
import { LuCloudSun, LuCode } from "react-icons/lu";
import type { IconType } from "react-icons";

export type Project = {
    key: string;
    icon: IconType;
    repoIcon: IconType;
    repo: string;
    type: string;
    stack: string[];
    image?: string;
};

export const projects: Project[] = [
    {
        key: "freelasapi",
        icon: SiExpress,
        repoIcon: FaGithub,
        repo: "https://github.com/CarlosHenriqr/FreelasAPI",
        type: "API REST",
        stack: ["Node.js", "TypeScript", "Express", "PostgreSQL", "Prisma"],
        image: "/projects/freelasapi.png",                                              
    },
    {
        key: "botDiscord",
        icon: FaDiscord,
        repoIcon: FaGithub,
        repo: "https://github.com/CarlosHenriqr/bot-discord",
        type: "Bot Discord",
        stack: ["TypeScript", "Discord.js", "Prisma"],
        image: "/projects/promobot.png",
    },
    {
        key: "auraWeather",
        icon: LuCloudSun,
        repoIcon: FaGithub,
        repo: "https://github.com/CarlosHenriqr/Aura-Weather",
        type: "API REST",
        stack: ["Node.js", "Express", "PostgreSQL", "Prisma", "JWT"],
        image: "/projects/aura-weather.png",
    },
    {
        key: "generalProjects",
        icon: LuCode,
        repoIcon: FaGithub,
        repo: "https://github.com/CarlosHenriqr",
        type: "Projetos gerais",
        stack: ["React", "TypeScript", "Tailwind", "Git", "JavaScript"],
    },
];
