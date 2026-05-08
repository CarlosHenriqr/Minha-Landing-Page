import { SectionTitle } from "./SectionTitle";

type ContactProps = {
    contact: {
        sectionTitle: string;
        title: string;
        description: string;
        github: string;
        linkedin: string;
        email: string;
    };
};

export function Contact({ contact }: ContactProps) {
    return (
        <section id="contato" className="scroll-mt-24 mx-auto max-w-6xl px-6 py-24">
            <SectionTitle number="05" title={contact.sectionTitle} />

            <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-8 text-center backdrop-blur-xl">
                <h2 className="mb-4 text-3xl font-bold text-white">
                    {contact.title}
                </h2>

                <p className="mx-auto mb-8 max-w-2xl leading-8 text-slate-300">
                    {contact.description}
                </p>

                <div className="flex flex-wrap justify-center gap-4">
                    <a
                        href="https://github.com/CarlosHenriqr"
                        target="_blank"
                        rel="noreferrer"
                        className="rounded-md border border-white/10 px-5 py-3 text-sm text-slate-300 transition hover:border-cyan-300/50 hover:text-cyan-300"
                    >
                        {contact.github}
                    </a>

                    <a
                        href="https://www.linkedin.com/in/carlos-henrique-ramos-671333310/"
                        className="rounded-md border border-white/10 px-5 py-3 text-sm text-slate-300 transition hover:border-cyan-300/50 hover:text-cyan-300"
                    >
                        {contact.linkedin}
                    </a>

                    <a
                        href="mailto:carloshenriqueramos41@email.com"
                        className="rounded-md border border-white/10 px-5 py-3 text-sm text-slate-300 transition hover:border-cyan-300/50 hover:text-cyan-300"
                    >
                        {contact.email}
                    </a>
                </div>
            </div>
        </section>
    );
}