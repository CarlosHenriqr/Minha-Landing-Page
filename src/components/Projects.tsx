import { projects } from "../data/projects";
import { SectionTitle } from "./SectionTitle";

type ProjectsProps = {
    title: string;
    projectsText: {
        name: string;
        description: string;
        button: string;
    }[];
};

export function Projects({ title, projectsText }: ProjectsProps) {
    return (
        <section
            id="projetos"
            className="scroll-mt-24 mx-auto max-w-6xl px-6 py-24"
        >
            <SectionTitle number="03" title={title} />

            <div className="space-y-20 md:space-y-28">
                {projects.map((project, index) => {
                    const translatedProject = projectsText[index];
                    const Icon = project.icon;
                    const RepoIcon = project.repoIcon;

                    if (!translatedProject) {
                        return null;
                    }

                    const isReversed = index % 2 !== 0;

                    return (
                        <article
                            key={project.key}
                            className={`group flex flex-col gap-8 md:gap-12 md:items-center ${
                                isReversed ? "md:flex-row-reverse" : "md:flex-row"
                            }`}
                        >
                            <div className="md:w-1/2">
                                <div className="relative aspect-video overflow-hidden rounded-2xl border border-white/10 bg-white/[0.03] shadow-[0_10px_40px_-10px_rgba(0,0,0,0.5)] transition duration-300 group-hover:border-cyan-300/40 group-hover:shadow-[0_0_40px_rgba(103,232,249,0.12)]">
                                    {project.image ? (
                                        <img
                                            src={project.image}
                                            alt={translatedProject.name}
                                            loading="lazy"
                                            decoding="async"
                                            className="h-full w-full object-cover object-top transition duration-500 group-hover:scale-[1.02]"
                                        />
                                    ) : (
                                        <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-cyan-300/15 via-cyan-300/5 to-transparent">
                                            <Icon className="text-7xl text-cyan-300/70 transition duration-500 group-hover:scale-110" />
                                        </div>
                                    )}
                                </div>
                            </div>

                            <div className="md:w-1/2">
                                <span className="mb-3 inline-flex rounded-md border border-cyan-300/20 bg-cyan-300/10 px-3 py-1 font-mono text-xs text-cyan-300">
                                    {project.type}
                                </span>

                                <h3 className="mb-3 text-2xl font-semibold text-white md:text-3xl">
                                    {translatedProject.name}
                                </h3>

                                <p className="mb-6 leading-7 text-slate-400">
                                    {translatedProject.description}
                                </p>

                                <div className="mb-6 flex flex-wrap gap-2">
                                    {project.stack.map((tech) => (
                                        <span
                                            key={tech}
                                            className="rounded border border-white/10 px-2 py-1 font-mono text-[11px] text-cyan-300"
                                        >
                                            {tech}
                                        </span>
                                    ))}
                                </div>

                                <a
                                    href={project.repo}
                                    target="_blank"
                                    rel="noreferrer"
                                    className="inline-flex w-fit items-center justify-center gap-2 rounded-md border border-cyan-300/50 px-4 py-2.5 text-sm font-semibold text-cyan-300 transition hover:bg-cyan-300/10"
                                >
                                    <RepoIcon className="text-base" />
                                    {translatedProject.button}
                                </a>
                            </div>
                        </article>
                    );
                })}
            </div>
        </section>
    );
}
