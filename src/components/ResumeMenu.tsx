import { useState } from "react";

type ResumeMenuProps = {
    label: string;
    href: string;
};

export function ResumeMenu({ label, href }: ResumeMenuProps) {
    const [isOpen, setIsOpen] = useState(false);

    return (
        <div className="relative">
            <button
                type="button"
                onClick={() => setIsOpen((current) => !current)}
                className="inline-flex items-center gap-2 rounded-md bg-cyan-300 px-4 py-2 text-sm font-semibold text-slate-950 transition hover:bg-cyan-200"
            >
                {label}

                <span
                    className={`transition-transform duration-300 ${
                        isOpen ? "rotate-180" : "rotate-0"
                    }`}
                >
                    ▾
                </span>
            </button>

            <div
                className={`absolute right-0 top-full mt-3 w-44 overflow-hidden rounded-xl border border-white/10 bg-[#0b0f14]/95 shadow-2xl shadow-cyan-950/20 backdrop-blur-xl transition-all duration-300 ${
                    isOpen
                        ? "visible translate-y-0 opacity-100"
                        : "invisible -translate-y-2 opacity-0"
                }`}
            >
                <a
                    href={href}
                    target="_blank"
                    rel="noreferrer"
                    onClick={() => setIsOpen(false)}
                    className="block px-4 py-3 font-mono text-sm text-slate-300 transition hover:bg-cyan-300/10 hover:text-cyan-300"
                >
                    Visualizar
                </a>

                <a
                    href={href}
                    download
                    onClick={() => setIsOpen(false)}
                    className="block px-4 py-3 font-mono text-sm text-slate-300 transition hover:bg-cyan-300/10 hover:text-cyan-300"
                >
                    Baixar
                </a>
            </div>
        </div>
    );
}