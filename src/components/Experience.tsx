import { experienceItems } from "../data/experience";
import { SectionTitle } from "./SectionTitle";

type ExperienceProps = {
    experience: {
        sectionTitle: string;
        items: {
            year: string;
            role: string;
            place: string;
            description: string;
        }[];
    };
};

export function Experience({ experience }: ExperienceProps) {
    return (
        <section
            id="experiencia"
            className="scroll-mt-24 mx-auto max-w-6xl px-6 py-24"
        >
            <SectionTitle number="04" title={experience.sectionTitle} />

            <div className="relative border-l border-white/10 pl-8">
                {experienceItems.map((item, index) => {
                    const translatedItem = experience.items[index];

                    if (!translatedItem) {
                        return null;
                    }

                    return (
                        <article key={item.key} className="relative pb-12 last:pb-0">
                            <div className="absolute -left-[41px] top-1 flex h-5 w-5 items-center justify-center rounded-full border border-cyan-300 bg-[#0b0f14]">
                                <div className="h-2 w-2 rounded-full bg-cyan-300" />
                            </div>

                            <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-6 backdrop-blur-xl transition hover:border-cyan-300/40 hover:shadow-[0_0_40px_rgba(103,232,249,0.08)]">
                                <div className="mb-3 flex flex-wrap items-center gap-3">
                                    <span className="rounded-md border border-cyan-300/30 bg-cyan-300/10 px-3 py-1 font-mono text-xs font-semibold text-cyan-300">
                                        {translatedItem.year}
                                    </span>

                                    <span className="font-mono text-xs uppercase tracking-[0.2em] text-slate-500">
                                        {translatedItem.place}
                                    </span>
                                </div>

                                <h3 className="mb-3 text-xl font-semibold text-white">
                                    {translatedItem.role}
                                </h3>

                                <p className="leading-7 text-slate-400">
                                    {translatedItem.description}
                                </p>
                            </div>
                        </article>
                    );
                })}
            </div>
        </section>
    );
}