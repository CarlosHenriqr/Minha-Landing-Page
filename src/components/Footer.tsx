type FooterProps = {
    text: string;
  };
  
  export function Footer({ text }: FooterProps) {
    return (
      <footer className="border-t border-white/10 px-6 py-8 text-center text-sm text-slate-500">
        {text}
      </footer>
    );
  }