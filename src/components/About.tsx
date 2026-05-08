import { Info } from "./Info";
import { SectionTitle } from "./SectionTitle";

type AboutProps = {
  about: {
    sectionTitle: string;
    nameLabel: string;
    ageLabel: string;
    locationLabel: string;
    name: string;
    age: string;
    location: string;
    paragraph1: string;
    paragraph2: string;
  };
};

export function About({ about }: AboutProps) {
  return (
    <section id="sobre" className="scroll-mt-24 mx-auto max-w-6xl px-6 py-24">
      <SectionTitle number="01" title={about.sectionTitle} />

      <div className="grid gap-8 rounded-2xl border border-white/10 bg-white/[0.03] p-8 backdrop-blur-xl md:grid-cols-3">
        <div>
          <Info label={about.nameLabel} value={about.name} />
          <Info label={about.ageLabel} value={about.age} />
          <Info label={about.locationLabel} value={about.location} />
        </div>

        <div className="md:col-span-2">
          <p className="mb-4 text-lg leading-8 text-slate-300">
            {about.paragraph1}
          </p>

          <p className="text-lg leading-8 text-slate-300">
            {about.paragraph2}
          </p>
        </div>
      </div>
    </section>
  );
}