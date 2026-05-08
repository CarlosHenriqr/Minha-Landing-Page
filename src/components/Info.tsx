type InfoProps = {
    label: string;
    value: string;
  };
  
  export function Info({ label, value }: InfoProps) {
    return (
      <div className="mb-6">
        <div className="mb-2 font-mono text-xs uppercase tracking-[0.2em] text-slate-500">
          {label}
        </div>
        <div className="text-slate-200">{value}</div>
      </div>
    );
  }