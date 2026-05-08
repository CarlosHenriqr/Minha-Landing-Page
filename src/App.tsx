import { useEffect, useRef, useState } from "react";
import Lenis from "lenis";

import { Header } from "./components/Header";
import { Hero } from "./components/Hero";
import { About } from "./components/About";
import { Skills } from "./components/Skills";
import { Projects } from "./components/Projects";
import { Experience } from "./components/Experience";
import { Contact } from "./components/Contact";
import { Footer } from "./components/Footer";

import { content, type Language } from "./i18n/contente";

function App() {
    const [language, setLanguage] = useState<Language>("pt");
    const t = content[language];

    const lenisRef = useRef<Lenis | null>(null);

    useEffect(() => {
        const lenis = new Lenis({
            duration: 1.4,
            smoothWheel: true,
            wheelMultiplier: 0.9,
        });

        lenisRef.current = lenis;

        let animationFrameId: number;

        function raf(time: number) {
            lenis.raf(time);
            animationFrameId = requestAnimationFrame(raf);
        }

        animationFrameId = requestAnimationFrame(raf);

        return () => {
            cancelAnimationFrame(animationFrameId);
            lenis.destroy();
            lenisRef.current = null;
        };
    }, []);

    function scrollToSection(id: string) {
        const section = document.getElementById(id);

        if (!section) return;

        lenisRef.current?.scrollTo(section, {
            offset: -80,
            duration: 1.4,
        });
    }

    return (
        <main className="min-h-screen bg-[#0b0f14] text-slate-100">
            <Header
                nav={t.nav}
                resumeHref={t.resumeHref}
                language={language}
                setLanguage={setLanguage}
                scrollToSection={scrollToSection}
            />

            <Hero hero={t.hero} scrollToSection={scrollToSection} />

            <About about={t.about} />

            <Skills title={t.sections.technologies} />

            <Projects title={t.sections.projects} projectsText={t.projects} />

            <Experience experience={t.experience} />

            <Contact contact={t.contact} />

            <Footer text={t.footer} />
        </main>
    );
}

export default App;