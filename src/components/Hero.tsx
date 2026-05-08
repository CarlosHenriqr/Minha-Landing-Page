import { LogoMark } from "./LogoMark";

type HeroProps = {
    hero: {
      label: string;
      titleFirst: string;
      titleSecond: string;
      description: string;
      projectsButton: string;
      contactButton: string;
    };
    scrollToSection: (id: string) => void;
  };
  
  export function Hero({ hero, scrollToSection }: HeroProps) {
    return (
      <section
        id="topo"
        className="mx-auto flex min-h-screen max-w-6xl items-center px-6 pt-24"
      >
        <div className="grid w-full items-center gap-12 md:grid-cols-2">
          <div>
            <p className="mb-4 font-mono text-sm tracking-[0.3em] text-cyan-300">
              {hero.label}
            </p>
  
            <h1 className="mb-6 text-5xl font-bold leading-tight tracking-tight text-white md:text-7xl">
              {hero.titleFirst}
              <br />
              {hero.titleSecond}
            </h1>
  
            <p className="mb-8 max-w-xl text-lg leading-8 text-slate-300">
              {hero.description}
            </p>
  
            <div className="flex flex-wrap gap-4">
              <button
                type="button"
                onClick={() => scrollToSection("projetos")}
                className="rounded-md bg-cyan-300 px-6 py-3 text-sm font-semibold text-slate-950 transition hover:bg-cyan-200"
              >
                {hero.projectsButton}
              </button>
  
              <button
                type="button"
                onClick={() => scrollToSection("contato")}
                className="rounded-md border border-cyan-300/50 px-6 py-3 text-sm font-semibold text-cyan-300 transition hover:bg-cyan-300/10"
              >
                {hero.contactButton}
              </button>
            </div>
          </div>
  
          <div className="relative hidden justify-center md:flex">
            <div className="absolute h-72 w-72 rounded-full bg-cyan-300/20 blur-3xl" />

            <div className="relative flex h-96 w-96 items-center justify-center overflow-hidden rounded-full border border-white/10 bg-white/[0.03] shadow-2xl backdrop-blur-xl">
              <LogoMark className="h-[22rem] w-[22rem] text-cyan-300/85 drop-shadow-[0_0_25px_rgba(103,232,249,0.45)]" />

              <div className="absolute left-12 top-16 h-2 w-2 rounded-full bg-cyan-300" />
              <div className="absolute bottom-20 right-16 h-3 w-3 rounded-full border border-cyan-300" />
              <div className="absolute right-12 top-1/2 h-px w-20 bg-gradient-to-r from-cyan-300 to-transparent" />
            </div>
          </div>
        </div>
      </section>
    );
  }