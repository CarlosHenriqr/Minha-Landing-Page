import { LanguageSelector } from "./LanguageSelector";
import type { Language } from "../i18n/contente";
import { ResumeMenu } from "./ResumeMenu";

type HeaderProps = {
    nav: {
        about: string;
        technologies: string;
        projects: string;
        experience: string;
        contact: string;
        resume: string;
    };
    resumeHref: string;
    language: Language;
    setLanguage: (language: Language) => void;
    scrollToSection: (id: string) => void;
};

export function Header({
    nav,
    resumeHref,
    language,
    setLanguage,
    scrollToSection,
}: HeaderProps) {
    return (
        <header className="fixed left-0 top-0 z-50 w-full border-b border-white/10 bg-[#0b0f14]/80 backdrop-blur-xl">
            <nav className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
                <button
                    type="button"
                    onClick={() => scrollToSection("topo")}
                    className="font-mono text-sm font-semibold tracking-[0.25em] text-cyan-300"
                >
                    CARLOS HENRIQUE RAMOS
                </button>

                <div className="hidden items-center gap-8 md:flex">
                    <button
                        type="button"
                        onClick={() => scrollToSection("sobre")}
                        className="text-sm text-slate-300 transition hover:text-cyan-300"
                    >
                        {nav.about}
                    </button>

                    <button
                        type="button"
                        onClick={() => scrollToSection("tecnologias")}
                        className="text-sm text-slate-300 transition hover:text-cyan-300"
                    >
                        {nav.technologies}
                    </button>

                    <button
                        type="button"
                        onClick={() => scrollToSection("projetos")}
                        className="text-sm text-slate-300 transition hover:text-cyan-300"
                    >
                        {nav.projects}
                    </button>

                    <button
                        type="button"
                        onClick={() => scrollToSection("experiencia")}
                        className="text-sm text-slate-300 transition hover:text-cyan-300"
                    >
                        {nav.experience}
                    </button>

                    <button
                        type="button"
                        onClick={() => scrollToSection("contato")}
                        className="text-sm text-slate-300 transition hover:text-cyan-300"
                    >
                        {nav.contact}
                    </button>
                </div>

                <div className="hidden items-center gap-3 md:flex">
                    <LanguageSelector language={language} setLanguage={setLanguage} />
                    
                    <ResumeMenu label={nav.resume} href={resumeHref} />
                </div>
            </nav>
        </header>
    );
}