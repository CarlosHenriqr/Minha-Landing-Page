type SectionTitleProps = {
    number: string;
    title: string;
  };
  
  export function SectionTitle({ number, title }: SectionTitleProps) {
    return (
      <div className="mb-10 flex items-center gap-4">
        <span className="font-mono text-sm text-cyan-300">{number} //</span>
        <h2 className="text-3xl font-semibold text-white">{title}</h2>
        <div className="h-px flex-1 bg-gradient-to-r from-white/10 to-transparent" />
      </div>
    );
  }