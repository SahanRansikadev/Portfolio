import { ArrowUp, Facebook, Github, Instagram, Linkedin } from "lucide-react";

export function Footer() {
  return (
    <footer className="border-t border-white/10 bg-space-950 px-4 py-9">
      <div className="section-container flex flex-col items-center justify-between gap-6 text-center md:flex-row md:text-left">
        <p className="text-sm text-slate-500">© {new Date().getFullYear()} SRK. All rights reserved.</p>
        <div>
          <p className="mb-3 text-sm font-semibold text-slate-300">Connect With Me</p>
          <div className="flex justify-center gap-3">
            <a aria-label="LinkedIn" className="social-link" href="https://www.linkedin.com/in/sahan-ransika-66bbab310/" target="_blank" rel="noreferrer"><Linkedin size={18} /></a>
            <a aria-label="GitHub" className="social-link" href="https://github.com/" target="_blank" rel="noreferrer"><Github size={18} /></a>
            <a aria-label="Facebook" className="social-link" href="https://www.facebook.com/share/1AnYQCvtUF/" target="_blank" rel="noreferrer"><Facebook size={18} /></a>
            <a aria-label="Instagram" className="social-link" href="#" target="_blank" rel="noreferrer"><Instagram size={18} /></a>
          </div>
        </div>
        <a href="#hero" aria-label="Back to top" className="rounded-full border border-white/10 p-3 text-blue-200 transition hover:border-blue-400 hover:text-blue-300"><ArrowUp size={19} /></a>
      </div>
    </footer>
  );
}
